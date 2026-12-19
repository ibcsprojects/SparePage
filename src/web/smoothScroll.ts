// Smoothed wheel scrolling for the homepage, from the scroll-sequence design: each wheel step
// moves a target, and the page eases towards it every frame (lerp with a frame-rate independent
// factor). Keyboard, scrollbar and anchor scrolling stay native; the smoothing re-syncs to them.

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v)

/** `smoothness`: share of the remaining distance covered per 60fps frame (the design's 0.1). */
export function smoothWheel(smoothness = 0.1): void {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
  const root = document.scrollingElement ?? document.documentElement
  let cur = window.scrollY
  let target = cur
  let smoothing = false
  let raf = 0
  let last = 0

  function tick(now: number) {
    raf = 0
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000))
    last = now
    const a = 1 - Math.pow(1 - smoothness, dt * 60)
    cur += (target - cur) * a
    if (Math.abs(target - cur) < 0.35) {
      cur = target
      smoothing = false
    }
    window.scrollTo(0, cur)
    if (smoothing) raf = requestAnimationFrame(tick)
  }

  window.addEventListener(
    'wheel',
    (e) => {
      if (e.ctrlKey || reduce.matches || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return
      let d = e.deltaY
      if (e.deltaMode === 1) d *= 40
      else if (e.deltaMode === 2) d *= window.innerHeight
      if (!smoothing) target = cur = window.scrollY
      target = clamp(target + d, 0, root.scrollHeight - window.innerHeight)
      smoothing = true
      e.preventDefault()
      if (!raf) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
    },
    { passive: false },
  )
  // Any scroll we did not make (keys, scrollbar, a link to #faq) takes over from the smoothing.
  window.addEventListener(
    'scroll',
    () => {
      if (!smoothing || Math.abs(window.scrollY - cur) > 3) {
        cur = target = window.scrollY
        smoothing = false
      }
    },
    { passive: true },
  )
}
