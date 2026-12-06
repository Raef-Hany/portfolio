export const FRAME_COUNT = 240
export const SMALL_BREAKPOINT = 768
export const BATCH_STEP = 8

export type FrameSet = 'plane' | 'plane-sm'

/** Small (960x540) set for phones/small tablets, full 2560x1440 set otherwise. */
export function selectFrameSet(viewportWidth: number): FrameSet {
  return viewportWidth <= SMALL_BREAKPOINT ? 'plane-sm' : 'plane'
}

export function getFramePath(set: FrameSet, index: number, version: string): string {
  const num = String(index + 1).padStart(3, '0')
  return `/frames/${set}/ezgif-frame-${num}.jpg?v=${version}`
}

/** Frames that must be ready before the site is shown. */
export function initialBatch(count: number, reducedMotion: boolean): number[] {
  if (reducedMotion) return [0]
  const out: number[] = []
  for (let i = 0; i < count; i += BATCH_STEP) out.push(i)
  if (out[out.length - 1] !== count - 1) out.push(count - 1)
  return out
}

/** Nearest loaded frame at or before `target`; else nearest later one; else -1. */
export function nearestLoadedIndex(loaded: ReadonlySet<number>, target: number): number {
  for (let i = target; i >= 0; i--) if (loaded.has(i)) return i
  let best = -1
  for (const i of loaded) if (i > target && (best === -1 || i < best)) best = i
  return best
}

/** Per-frame lerp factor the scene used at 60Hz; the time-based version reproduces it. */
export const SMOOTHING_PER_FRAME_60HZ = 0.18
const SMOOTHING_RATE = -Math.log(1 - SMOOTHING_PER_FRAME_60HZ) * 60

/** Frame-rate independent lerp factor: 1 - exp(-dt * k). dt in seconds. */
export function smoothingAlpha(dtSeconds: number): number {
  return 1 - Math.exp(-Math.max(0, dtSeconds) * SMOOTHING_RATE)
}

/** Advance `current` toward `target`; snaps when within 0.01 frames. */
export function stepFrame(current: number, target: number, dtSeconds: number): number {
  const delta = target - current
  if (Math.abs(delta) < 0.01) return target
  return current + delta * smoothingAlpha(dtSeconds)
}

/** True while the rAF loop still has work to do. */
export function needsAnimation(current: number, target: number): boolean {
  return current !== target
}

/** Clamp parallax offsets so the scaled canvas never exposes the viewport edges. */
export function clampParallax(
  x: number,
  y: number,
  scale: number,
  viewportWidth: number,
  viewportHeight: number,
): { x: number; y: number } {
  const maxX = ((scale - 1) * viewportWidth) / 2
  const maxY = ((scale - 1) * viewportHeight) / 2
  return {
    x: Math.max(-maxX, Math.min(maxX, x)),
    y: Math.max(-maxY, Math.min(maxY, y)),
  }
}

/** Progress rounded down to a multiple of 10 so screen readers aren't spammed. */
export function announcePercent(progress: number): number {
  return Math.floor(Math.max(0, Math.min(100, progress)) / 10) * 10
}
