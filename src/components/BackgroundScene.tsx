import { useEffect, useRef, useState, useCallback } from 'react'
import gsap from 'gsap'

// ─── Config ──────────────────────────────────────────────
const FRAME_COUNT  = 240
const FRAME_VERSION = 'video-upscaled-1440-v2'
const ZOOM_FACTOR  = 1.18      // mild zoom — hides any letterboxing
const PARALLAX_X   = 22
const PARALLAX_Y   = 14

function getFramePath(index: number): string {
  const num = String(index + 1).padStart(3, '0')
  return `/frames/plane/ezgif-frame-${num}.jpg?v=${FRAME_VERSION}`
}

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
 */
export default function BackgroundScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const imagesRef = useRef<HTMLImageElement[]>([])
  const frameRef  = useRef(-1)
  const rafRef    = useRef<number | null>(null)

  const [loadProgress, setLoadProgress] = useState(0)
  const [loaded, setLoaded] = useState(false)

  // ── draw a single frame, object-fit:cover + zoom, DPR-aware ──
  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const img = imagesRef.current[index]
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

  // ── preload every frame ──
  useEffect(() => {
    const images: HTMLImageElement[] = new Array(FRAME_COUNT)
    let done = 0
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image()
      img.decoding = 'async'
      img.onload = img.onerror = () => {
        done++
        setLoadProgress(Math.round((done / FRAME_COUNT) * 100))
        if (done === FRAME_COUNT) {
          imagesRef.current = images
          setLoaded(true)
        }
      }
      img.src = getFramePath(i)
      images[i] = img
    }
    imagesRef.current = images
  }, [])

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

    function onScroll() {
      const docH = document.documentElement.scrollHeight
      const max  = docH - window.innerHeight
      if (max <= 0) return
      const fraction = Math.max(0, Math.min(1, window.scrollY / max))
      const index    = Math.min(
        FRAME_COUNT - 1,
        Math.round(fraction * (FRAME_COUNT - 1)),
      )
      if (index !== frameRef.current) {
        frameRef.current = index
        if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
        rafRef.current = requestAnimationFrame(() => drawFrame(index))
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [loaded, drawFrame])

  // ── parallax (initial scale buffer + mousemove) ──
  useEffect(() => {
    if (!loaded) return
    gsap.set(canvasRef.current, { scale: 1.04, transformOrigin: 'center center' })

    function onMove(e: MouseEvent) {
      const xFrac = (e.clientX / window.innerWidth  - 0.5) * 2
      const yFrac = (e.clientY / window.innerHeight - 0.5) * 2
      gsap.to(canvasRef.current, {
        x: xFrac * -PARALLAX_X,
        y: yFrac * -PARALLAX_Y,
        duration: 1.2,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    }

    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [loaded])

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
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-black">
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
