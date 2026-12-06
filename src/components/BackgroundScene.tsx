import { useEffect, useRef, useState, useCallback } from 'react'
import gsap from 'gsap'
import {
  FRAME_COUNT,
  getFramePath,
  announcePercent,
  clampParallax,
  initialBatch,
  nearestLoadedIndex,
  needsAnimation,
  selectFrameSet,
  stepFrame,
} from '@/lib/frames'
import { loadFrameImage } from '@/lib/frameLoader'
import { useReducedMotion } from '@/lib/useReducedMotion'

// ─── Config ──────────────────────────────────────────────
const BACKGROUND_CONCURRENCY = 6
const FRAME_VERSION = 'video-upscaled-1440-v2'
const ZOOM_FACTOR  = 1.18      // mild zoom — hides any letterboxing
const PARALLAX_X   = 22
const PARALLAX_Y   = 14
const CANVAS_SCALE = 1.04
const MAX_DT       = 0.1       // seconds; caps the step after a tab stall

/**
 * Site-wide cinematic background.
 *
 * - Fixed full-screen <canvas> behind every section.
 * - Frame index is driven by the **whole document's scroll position**
 *   (scrollY / (docHeight − vh)) so the entire page acts as the
 *   timeline for the 240-frame plane sequence.
 * - High-DPI rendering (canvas backing store = innerSize × dpr)
 *   for razor-sharp frames at any monitor density.
 * - GSAP mouse-parallax + scale buffer for 3-D depth.
 * - Frame set chosen by viewport (<=768px -> plane-sm). Loading is progressive:
 *   a sparse first batch unblocks the site, the rest streams in the background,
 *   and a not-yet-loaded frame is drawn as the nearest loaded earlier one.
 * - prefers-reduced-motion: a single static frame (frame 0) is loaded and drawn;
 *   no scroll scrubbing, no rAF loop, no mouse parallax.
 */
export default function BackgroundScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const imagesRef = useRef<HTMLImageElement[]>([])
  const targetFrameRef = useRef(0)
  const currentFrameRef = useRef(0)
  const frameRef  = useRef(-1)
  const rafRef    = useRef<number | null>(null)
  const loadedSetRef = useRef<Set<number>>(new Set())
  const reduced = useReducedMotion()

  const [loadProgress, setLoadProgress] = useState(0)
  const [loaded, setLoaded] = useState(false)

  // ── draw a single frame, object-fit:cover + zoom, DPR-aware ──
  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const resolved = nearestLoadedIndex(loadedSetRef.current, index)
    if (resolved < 0) return
    const img = imagesRef.current[resolved]
    if (!img?.naturalWidth) return

    // canvas.width / height already include DPR scaling
    const cw = canvas.width
    const ch = canvas.height
    const imgAR = img.naturalWidth / img.naturalHeight
    const cAR   = cw / ch

    let drawW: number, drawH: number
    if (cAR > imgAR) {
      drawW = cw * ZOOM_FACTOR
      drawH = drawW / imgAR
    } else {
      drawH = ch * ZOOM_FACTOR
      drawW = drawH * imgAR
    }

    const dx = (cw - drawW) / 2
    const dy = (ch - drawH) / 2

    ctx.imageSmoothingEnabled = true
    ctx.imageSmoothingQuality = 'high'
    ctx.fillStyle = '#000'
    ctx.fillRect(0, 0, cw, ch)
    ctx.drawImage(img, dx, dy, drawW, drawH)
  }, [])

  // ── canvas resize → match viewport × DPR ──
  const resize = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5) // cap for perf
    canvas.width  = Math.floor(window.innerWidth  * dpr)
    canvas.height = Math.floor(window.innerHeight * dpr)
    canvas.style.width  = `${window.innerWidth}px`
    canvas.style.height = `${window.innerHeight}px`
    if (frameRef.current >= 0) drawFrame(frameRef.current)
  }, [drawFrame])

  // ── progressive preload: first batch blocks the overlay, the rest streams ──
  useEffect(() => {
    const set = selectFrameSet(window.innerWidth)
    const images: HTMLImageElement[] = new Array(FRAME_COUNT)
    const loadedSet = new Set<number>()
    imagesRef.current = images
    loadedSetRef.current = loadedSet
    setLoaded(false)
    setLoadProgress(0)
    const ac = new AbortController()

    // Failed frames resolve null: never added to loadedSet, never drawn.
    const load = async (i: number) => {
      const img = await loadFrameImage(getFramePath(set, i, FRAME_VERSION), { signal: ac.signal })
      if (img && !ac.signal.aborted) {
        images[i] = img
        loadedSet.add(i)
      }
    }

    const batch = initialBatch(FRAME_COUNT, reduced)
    // Deferred one microtask: StrictMode's throwaway first mount is aborted
    // synchronously, so it never issues a request.
    queueMicrotask(async () => {
      if (ac.signal.aborted) return
      let done = 0
      await Promise.all(
        batch.map((i) =>
          load(i).then(() => {
            done++ // failed frames count as settled so the loader always finishes
            if (!ac.signal.aborted) setLoadProgress(Math.round((done / batch.length) * 100))
          }),
        ),
      )
      if (ac.signal.aborted) return
      setLoaded(true)
      if (reduced) return
      const inBatch = new Set(batch)
      const rest = Array.from({ length: FRAME_COUNT }, (_, i) => i).filter((i) => !inBatch.has(i))
      const worker = async () => {
        while (!ac.signal.aborted && rest.length) await load(rest.shift()!)
      }
      await Promise.all(Array.from({ length: BACKGROUND_CONCURRENCY }, worker))
    })

    return () => {
      ac.abort() // clears onload/onerror and cancels in-flight requests
      imagesRef.current = []
      loadedSetRef.current = new Set()
    }
  }, [reduced])

  // ── set up canvas size (and re-do on resize) ──
  useEffect(() => {
    resize()
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [resize])

  // ── once loaded: draw frame 0, register scroll handler ──
  useEffect(() => {
    if (!loaded) return

    drawFrame(0)
    frameRef.current = 0
    currentFrameRef.current = 0
    targetFrameRef.current = 0
    if (reduced) return // static single frame: no scrub, no rAF loop
    const canvas = canvasRef.current
    let lastTime: number | null = null

    function setLoopState(state: 'active' | 'idle') {
      if (canvas) canvas.dataset.scrub = state
    }

    function animate(now: number) {
      const dt = lastTime === null ? 1 / 60 : Math.min((now - lastTime) / 1000, MAX_DT)
      lastTime = now
      currentFrameRef.current = stepFrame(currentFrameRef.current, targetFrameRef.current, dt)
      const index = nearestLoadedIndex(loadedSetRef.current, Math.round(currentFrameRef.current))
      if (index !== frameRef.current && index >= 0) {
        frameRef.current = index
        drawFrame(index)
      }
      if (needsAnimation(currentFrameRef.current, targetFrameRef.current)) {
        rafRef.current = requestAnimationFrame(animate)
      } else {
        rafRef.current = null
        lastTime = null
        setLoopState('idle')
      }
    }

    function startLoop() {
      if (rafRef.current !== null) return
      setLoopState('active')
      rafRef.current = requestAnimationFrame(animate)
    }

    function onScroll() {
      const docH = document.documentElement.scrollHeight
      const max  = docH - window.innerHeight
      if (max <= 0) return
      const fraction = Math.max(0, Math.min(1, window.scrollY / max))
      targetFrameRef.current = fraction * (FRAME_COUNT - 1)
      if (needsAnimation(currentFrameRef.current, targetFrameRef.current)) startLoop()
    }

    setLoopState('idle')
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
  }, [loaded, reduced, drawFrame])

  // ── parallax (initial scale buffer + mousemove) ──
  useEffect(() => {
    if (!loaded || reduced) return
    const canvas = canvasRef.current
    gsap.set(canvas, { scale: CANVAS_SCALE, transformOrigin: 'center center' })

    function onMove(e: MouseEvent) {
      const xFrac = (e.clientX / window.innerWidth  - 0.5) * 2
      const yFrac = (e.clientY / window.innerHeight - 0.5) * 2
      const { x, y } = clampParallax(
        xFrac * -PARALLAX_X,
        yFrac * -PARALLAX_Y,
        CANVAS_SCALE,
        window.innerWidth,
        window.innerHeight,
      )
      gsap.to(canvas, {
        x,
        y,
        duration: 1.2,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    }

    window.addEventListener('mousemove', onMove)
    return () => {
      window.removeEventListener('mousemove', onMove)
      gsap.killTweensOf(canvas)
    }
  }, [loaded, reduced])

  return (
    <>
      {/* Fixed full-screen canvas — sits behind everything */}
      <div
        className="fixed inset-0 -z-10 bg-black overflow-hidden"
        aria-hidden="true"
      >
        <canvas
          ref={canvasRef}
          className="block"
          style={{ imageRendering: 'auto' }}
        />
      </div>

      {/* Loading overlay — covers the whole site until frames are ready */}
      {!loaded && (
        <div
          role="progressbar"
          aria-label="Loading scene"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={loadProgress}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-black"
        >
          <p role="status" aria-live="polite" className="sr-only">
            Loading scene, {announcePercent(loadProgress)} percent
          </p>
          <p
            className="text-white/40 text-[10px] uppercase tracking-[0.35em]"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Boarding scene
          </p>
          <div className="relative w-48 h-px bg-white/10 overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 bg-white/70 transition-all duration-75 ease-linear"
              style={{ width: `${loadProgress}%` }}
            />
          </div>
          <p
            className="text-white text-3xl font-light tabular-nums"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            {loadProgress}%
          </p>
        </div>
      )}
    </>
  )
}
