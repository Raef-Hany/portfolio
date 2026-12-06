import { describe, it, expect, beforeEach } from 'vitest'
import {
  SMALL_BREAKPOINT,
  selectFrameSet,
  getFramePath,
  initialBatch,
  nearestLoadedIndex,
} from './frames'

describe('selectFrameSet', () => {
  it('uses the small set at the breakpoint and below', () => {
    expect(SMALL_BREAKPOINT).toBe(768)
    expect(selectFrameSet(375)).toBe('plane-sm')
    expect(selectFrameSet(768)).toBe('plane-sm')
  })
  it('uses the full set above the breakpoint', () => {
    expect(selectFrameSet(769)).toBe('plane')
    expect(selectFrameSet(1440)).toBe('plane')
  })
})

describe('getFramePath', () => {
  it('builds a 1-based zero padded path inside the chosen set', () => {
    expect(getFramePath('plane-sm', 0, 'v1')).toBe('/frames/plane-sm/ezgif-frame-001.jpg?v=v1')
    expect(getFramePath('plane', 239, 'v1')).toBe('/frames/plane/ezgif-frame-240.jpg?v=v1')
  })
})

describe('initialBatch', () => {
  it('is frame 0 plus every 8th frame and always the last frame', () => {
    const b = initialBatch(240, false)
    expect(b.slice(0, 3)).toEqual([0, 8, 16])
    expect(b[b.length - 1]).toBe(239)
    expect(new Set(b).size).toBe(b.length)
  })
  it('is only frame 0 when reduced motion is on', () => {
    expect(initialBatch(240, true)).toEqual([0])
  })
})

describe('nearestLoadedIndex', () => {
  it('returns the target itself when loaded', () => {
    expect(nearestLoadedIndex(new Set([0, 5]), 5)).toBe(5)
  })
  it('falls back to the nearest loaded earlier frame', () => {
    expect(nearestLoadedIndex(new Set([0, 8, 16]), 12)).toBe(8)
  })
  it('falls back to the nearest later frame when nothing earlier is loaded', () => {
    expect(nearestLoadedIndex(new Set([4]), 2)).toBe(4)
  })
  it('returns -1 when nothing is loaded', () => {
    expect(nearestLoadedIndex(new Set(), 3)).toBe(-1)
  })
  it('does not treat a failed (never added) frame as loaded', () => {
    const loaded = new Set<number>([0, 8])
    // frame 9 failed to load, so it is not added
    expect(nearestLoadedIndex(loaded, 9)).toBe(8)
  })
})

import {
  SMOOTHING_PER_FRAME_60HZ,
  smoothingAlpha,
  stepFrame,
  needsAnimation,
  clampParallax,
  announcePercent,
} from './frames'
import { loadFrameImage } from './frameLoader'

describe('smoothingAlpha (time-based lerp)', () => {
  it('matches 0.18 per frame at 60Hz', () => {
    expect(smoothingAlpha(1 / 60)).toBeCloseTo(SMOOTHING_PER_FRAME_60HZ, 6)
    expect(SMOOTHING_PER_FRAME_60HZ).toBe(0.18)
  })
  it('120Hz (two steps) equals one 60Hz step', () => {
    const one = stepFrame(0, 100, 1 / 60)
    const two = stepFrame(stepFrame(0, 100, 1 / 120), 100, 1 / 120)
    expect(two).toBeCloseTo(one, 6)
  })
  it('is 0 for dt 0 and stays below 1 for a huge dt', () => {
    expect(smoothingAlpha(0)).toBe(0)
    expect(smoothingAlpha(100)).toBeLessThanOrEqual(1)
  })
})

describe('stepFrame / needsAnimation', () => {
  it('snaps to target when within 0.01', () => {
    expect(stepFrame(99.995, 100, 1 / 60)).toBe(100)
  })
  it('reports idle only when current equals target', () => {
    expect(needsAnimation(5, 5)).toBe(false)
    expect(needsAnimation(5, 5.5)).toBe(true)
    expect(needsAnimation(stepFrame(99.995, 100, 1 / 60), 100)).toBe(false)
  })
  it('converges to idle in finite steps', () => {
    let c = 0
    let n = 0
    while (needsAnimation(c, 239) && n++ < 1000) c = stepFrame(c, 239, 1 / 60)
    expect(n).toBeLessThan(1000)
  })
})

describe('clampParallax', () => {
  it('clamps 22px to 7.5px at 375px width with scale 1.04', () => {
    const r = clampParallax(-22, 14, 1.04, 375, 667)
    expect(r.x).toBeCloseTo(-7.5, 6)
    expect(r.y).toBeCloseTo(13.34, 6)
  })
  it('leaves in-range offsets alone and clamps both signs', () => {
    expect(clampParallax(5, -5, 1.04, 1440, 900)).toEqual({ x: 5, y: -5 })
    expect(clampParallax(22, -30, 1.04, 1440, 900).y).toBeCloseTo(-18, 6)
  })
  it('never exposes edges for any input', () => {
    for (const w of [320, 375, 768, 1440]) {
      const r = clampParallax(1e6, -1e6, 1.04, w, 800)
      expect(Math.abs(r.x)).toBeLessThanOrEqual(0.02 * w + 1e-9)
      expect(Math.abs(r.y)).toBeLessThanOrEqual(0.02 * 800 + 1e-9)
    }
  })
})

describe('announcePercent', () => {
  it('only changes every 10 percent', () => {
    expect(announcePercent(0)).toBe(0)
    expect(announcePercent(9)).toBe(0)
    expect(announcePercent(10)).toBe(10)
    expect(announcePercent(99)).toBe(90)
    expect(announcePercent(100)).toBe(100)
  })
})

class FakeImg {
  static all: FakeImg[] = []
  onload: (() => void) | null = null
  onerror: (() => void) | null = null
  decoding = ''
  naturalWidth = 1
  private _src = ''
  srcs: string[] = []
  constructor() {
    FakeImg.all.push(this)
  }
  get src() {
    return this._src
  }
  set src(v: string) {
    this._src = v
    this.srcs.push(v)
  }
}
const make = () => new FakeImg() as unknown as HTMLImageElement

describe('loadFrameImage', () => {
  beforeEach(() => {
    FakeImg.all = []
  })
  it('resolves the image on load', async () => {
    const ac = new AbortController()
    const p = loadFrameImage('/a.jpg', { create: make, signal: ac.signal, retryDelayMs: 0 })
    FakeImg.all[0].onload!()
    expect(await p).toBe(FakeImg.all[0])
  })
  it('retries once after an error and then succeeds', async () => {
    const ac = new AbortController()
    const p = loadFrameImage('/a.jpg', { create: make, signal: ac.signal, retryDelayMs: 0 })
    FakeImg.all[0].onerror!()
    await new Promise((r) => setTimeout(r, 5))
    expect(FakeImg.all).toHaveLength(2)
    FakeImg.all[1].onload!()
    expect(await p).toBe(FakeImg.all[1])
  })
  it('resolves null (never loaded) after two failures, no third attempt', async () => {
    const ac = new AbortController()
    const p = loadFrameImage('/a.jpg', { create: make, signal: ac.signal, retryDelayMs: 0 })
    FakeImg.all[0].onerror!()
    await new Promise((r) => setTimeout(r, 5))
    FakeImg.all[1].onerror!()
    expect(await p).toBeNull()
    expect(FakeImg.all).toHaveLength(2)
  })
  it('abort clears handlers, blanks src, resolves null and skips the retry', async () => {
    const ac = new AbortController()
    const p = loadFrameImage('/a.jpg', { create: make, signal: ac.signal, retryDelayMs: 0 })
    const img = FakeImg.all[0]
    ac.abort()
    expect(await p).toBeNull()
    expect(img.onload).toBeNull()
    expect(img.onerror).toBeNull()
    expect(img.src).toBe('')
    img.onerror?.()
    await new Promise((r) => setTimeout(r, 5))
    expect(FakeImg.all).toHaveLength(1)
  })
  it('does not even create an image when already aborted', async () => {
    const ac = new AbortController()
    ac.abort()
    expect(await loadFrameImage('/a.jpg', { create: make, signal: ac.signal, retryDelayMs: 0 })).toBeNull()
    expect(FakeImg.all).toHaveLength(0)
  })
})
