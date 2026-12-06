export interface LoadFrameOptions {
  signal: AbortSignal
  /** Image factory, injectable for tests. */
  create?: () => HTMLImageElement
  retryDelayMs?: number
}

/**
 * Loads one frame. A failure is retried once after `retryDelayMs`; a second
 * failure (or an abort) resolves null, so callers never count it as loaded.
 * On abort, handlers are cleared and the request is cancelled by blanking src.
 */
export function loadFrameImage(src: string, opts: LoadFrameOptions): Promise<HTMLImageElement | null> {
  const { signal, create = () => new Image(), retryDelayMs = 400 } = opts

  const attempt = (): Promise<HTMLImageElement | null> =>
    new Promise((resolve) => {
      if (signal.aborted) return resolve(null)
      const img = create()
      const cleanup = () => {
        img.onload = null
        img.onerror = null
        signal.removeEventListener('abort', onAbort)
      }
      const onAbort = () => {
        cleanup()
        img.src = ''
        resolve(null)
      }
      img.decoding = 'async'
      img.onload = () => {
        cleanup()
        resolve(img)
      }
      img.onerror = () => {
        cleanup()
        resolve(null)
      }
      signal.addEventListener('abort', onAbort, { once: true })
      img.src = src
    })

  return attempt().then(async (img) => {
    if (img || signal.aborted) return img
    await new Promise<void>((r) => {
      const t = setTimeout(r, retryDelayMs)
      signal.addEventListener('abort', () => { clearTimeout(t); r() }, { once: true })
    })
    return attempt()
  })
}
