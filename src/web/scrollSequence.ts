// The green "what SparePage fixes" sequence on the homepage, ported from the design mockup
// (Main.dc.html in "Scroll sequence-html.zip"). Every frame is worked out from how far the
// section has scrolled past the top of the window, so it rides the page's own scrolling.
//
// Stages: oversized text shrinks and settles top-left; the next lines arrive and stack; they
// gain bullets, a long list grows under them and pours into a table; a wordy paragraph loses
// its filler words; a full-bleed picture shrinks to a sensible size.

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v)
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const map = (v: number, a: number, b: number, c: number, d: number) => c + (d - c) * clamp((v - a) / (b - a), 0, 1)
const e3 = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const e4 = (t: number) => (t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2)

// The design's empty lead-in and tail spacers are gone: the card opens on the giant first line and
// closes on the shrunken picture.
const SECTIONS = ['s1', 'sp1', 'para', 'sp2', 'pic'] as const
type Section = (typeof SECTIONS)[number]

export function mountScrollSequence(root: HTMLElement): void {
  const q = (s: string) => root.querySelector<HTMLElement>(s)!
  const qa = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s))
  const sec = {} as Record<Section, HTMLElement>
  for (const n of SECTIONS) sec[n] = q(`[data-s="${n}"]`)
  const stages = qa('[data-stage]')
  const a = (n: string) => q(`[data-a="${n}"]`)
  const [t1, t2, t3, hl, band, lh, ph1, pp, ph2, pic, img] = ['t1', 't2', 't3', 'hl', 'band', 'lh', 'ph1', 'pp', 'ph2', 'pic', 'img'].map(a)
  const items = [t1, t2, t3, ...qa('[data-li]')]
  const bullets = items.map((li) => li.querySelector<HTMLElement>('[data-b]'))
  const hls = qa('[data-hl]')
  const vls = qa('[data-vl]')
  const drop = qa('[data-w="d"]')
  const keep = qa('[data-w="k"]')
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')

  let L: ReturnType<typeof measure> = null
  let wrapped = false
  let sm: { x: number; y: number }[] = []
  let raf = 0
  let last = 0
  let seenW = 0
  let seenH = 0

  // In the table each item wraps to its cell, so the long lines fold onto two or three lines.
  function wrap(on: boolean) {
    if (!L || wrapped === on) return
    const { wrapW, docW } = L
    wrapped = on
    items.forEach((el, i) => {
      if (on) {
        el.style.whiteSpace = 'normal'
        el.style.maxWidth = 'none'
        el.style.width = wrapW[i] + 'px'
      } else {
        el.style.whiteSpace = i === 0 ? 'nowrap' : ''
        el.style.maxWidth = i === 1 || i === 2 ? docW + 'px' : ''
        el.style.width = ''
      }
    })
  }

  function measure() {
    const vw = root.clientWidth
    const vh = window.innerHeight
    if (!vw || !vh) return null
    const k = clamp(vw / 1100, 0.55, 1)
    root.style.setProperty('--k', String(k))
    const docW = Math.min(vw - 48, 1040)
    const docL = Math.round((vw - docW) / 2)
    const topY = Math.round(vh * 0.16)
    stages.forEach((s) => (s.style.height = vh + 'px'))

    // 1+2: one pinned stage. Shrink, settle top-left, then stack the next two lines under it.
    for (const t of [t1, t2, t3]) t.style.transform = 'none'
    t2.style.maxWidth = docW + 'px'
    t3.style.maxWidth = docW + 'px'
    const w1 = t1.offsetWidth
    const h1 = t1.offsetHeight
    const s0 = Math.max(1, (vw * 0.96) / Math.max(1, w1))
    const w2 = t2.offsetWidth
    const h2 = t2.offsetHeight
    const g = 28 * k
    const cY = (vh - h2) / 2
    const x0 = (vw - w2) / 2
    const y2f = topY + h1 + g
    const y3f = y2f + h2 + g
    const P1 = vh // shrink done
    const P2 = vh * 1.3 // settled top-left
    const P3 = P2 + 400 + (vh - cY) // next line arrives centred
    const P4 = P3 + vh * 0.15 // pause, centred
    const P5 = P4 + vh * 0.75 // blank space squeezes out, lines stack
    const P6 = P5 + vh * 0.1 // highlight turns into an underline between P6 and P7
    const P7 = P6 + vh * 0.45
    const P8 = P7 + vh * 0.15

    // 3: the three lines gain bullets, the list grows under them, runs fast, then pours into a table.
    const N = items.length
    const ind = 40 * k * 0.95
    const bs = items.map((_, i) => (i < 3 ? 40 / 42 : 1))
    const lead = 40 * k * 0.3
    const ly0: number[] = []
    let acc = 0
    items.forEach((el, i) => {
      ly0[i] = acc
      acc += el.offsetHeight * bs[i] + lead
    })
    const Q0 = P8
    const QT = Q0 + vh * 0.5
    const QL = QT + vh * 0.3
    lh.style.width = docW + 'px'
    const hH = lh.offsetHeight
    const headY0 = topY + acc + topY + 40 * k
    const Send = headY0 - topY
    const D1 = Send / 1.35
    const hold = vh * 0.08
    const D2 = vh * 1.4
    const Ltot = QL + D1 + hold + D2 + vh * 0.4
    sec.s1.style.height = Math.round(vh + Ltot) + 'px'
    const C = vw >= 1000 ? 4 : vw >= 640 ? 3 : 2
    const R = Math.ceil(N / C)
    const sT = 0.6
    const cellW = docW / C
    const padX = 16 * k
    const padY = 12 * k + 4
    const wrapW: number[] = []
    const hs: number[] = []
    items.forEach((el, i) => {
      const s = bs[i] * sT
      wrapW[i] = (cellW - 2 * padX) / s
      el.style.whiteSpace = 'normal'
      el.style.maxWidth = 'none'
      el.style.width = wrapW[i] + 'px'
      hs[i] = el.offsetHeight * s
      el.style.whiteSpace = i === 0 ? 'nowrap' : ''
      el.style.maxWidth = i === 1 || i === 2 ? docW + 'px' : ''
      el.style.width = ''
    })
    const rowTop = [0]
    for (let r = 0; r < R; r++) {
      let mh = 0
      for (let c = 0; c < C; c++) if (r * C + c < N) mh = Math.max(mh, hs[r * C + c])
      rowTop.push(rowTop[r] + mh + 2 * padY)
    }
    const tableTop = topY + hH + 48 * k
    band.style.height = Math.round(topY + hH + 24 * k) + 'px'
    hls.forEach((h, j) => {
      h.style.width = docW + 'px'
      h.style.display = j <= R ? '' : 'none'
      h.style.opacity = j === 0 || j === R ? '0.85' : '0.3'
    })
    vls.forEach((v, c) => {
      v.style.height = rowTop[R] + 'px'
      v.style.display = c < C - 1 ? '' : 'none'
      v.style.opacity = '0.3'
    })

    // 4: wordy paragraph
    ph1.style.width = docW + 'px'
    pp.style.width = docW + 'px'
    drop.forEach((w) => {
      w.style.width = ''
      w.style.marginRight = ''
      w.style.opacity = ''
    })
    keep.forEach((w) => (w.style.transform = ''))
    const ws = drop.map((w) => w.offsetWidth)
    ph1.style.transform = `translate(${docL}px, ${topY}px)`
    pp.style.transform = `translate(${docL}px, ${Math.round(topY + ph1.offsetHeight + 36 * k)}px)`
    sm = []
    sec.sp1.style.height = Math.round(vh * 0.2) + 'px'
    sec.para.style.height = Math.round(vh * 2.8) + 'px'

    // 5: picture
    sec.sp2.style.height = Math.round(vh * 0.2) + 'px'
    const pw = Math.min(vw - 48, Math.max(600 * k, vw * 0.48))
    const ph = Math.min(vh * 0.7, pw / 1.5)
    ph2.style.maxWidth = Math.max(160, pw - 48 * k) + 'px'
    sec.pic.style.height = Math.round(vh * 2.5) + 'px'

    const top = {} as Record<Section, number>
    const h = {} as Record<Section, number>
    for (const n of SECTIONS) {
      top[n] = sec[n].offsetTop
      h[n] = sec[n].offsetHeight
    }
    return { vw, vh, k, docW, docL, topY, top, h, w1, h1, s0, h2, cY, x0, y2f, y3f, P1, P2, P3, P4, P5, P6, P7, N, ind, bs, ly0, Q0, QT, QL, headY0, Send, D1, hold, D2, Ltot, C, sT, cellW, padX, padY, R, wrapW, rowTop, tableTop, ws, pw, ph }
  }

  /** Draws the frame for scroll offset `sc`. Returns true while the kept words are still gliding. */
  function render(sc: number, dt: number, snap: boolean): boolean {
    if (!L) return false
    const { vh, k, docL, topY } = L
    const prog = (n: Section) => clamp((sc - L!.top[n]) / Math.max(1, L!.h[n] - vh), 0, 1)
    let busy = false

    // 1-3
    {
      const q = clamp(sc - L.top.s1, 0, L.Ltot)
      const s = lerp(L.s0, 1, e3(map(q, 0, L.P1, 0, 1)))
      const pm = e3(map(q, vh * 0.45, L.P2, 0, 1))
      const x1 = lerp((L.vw - L.w1 * s) / 2, docL, pm)
      const y1 = lerp((vh - L.h1 * s) / 2, topY, pm)
      const ua = map(q, L.P2, L.P3, 0, 1)
      const arrive = 1 - (1 - ua) * (1 - ua)
      const c = e3(map(q, L.P4, L.P5, 0, 1))
      const y2 = q < L.P4 ? lerp(vh + 400, L.cY, arrive) : lerp(L.cY, L.y2f, c)
      const x2 = lerp(L.x0, docL, c)
      const c3 = e3(map(q, L.P4 + vh * 0.1, L.P5, 0, 1))
      const base3 = (q < L.P4 ? y2 : L.cY) + L.h2 + vh * 0.55
      const A = [
        [x1, y1, s],
        [x2, y2, 1],
        [docL, lerp(base3, L.y3f, c3), 1],
      ]
      const u = e4(map(q, L.P6, L.P7, 0, 1))
      hl.style.backgroundSize = `100% calc(${((1 - u) * 100).toFixed(3)}% + ${(u * 0.07).toFixed(4)}em)`
      hl.style.backgroundPosition = `0 calc(100% - ${(u * 0.12).toFixed(4)}em)`

      const tb = e3(map(q, L.Q0, L.QT, 0, 1))
      const qL = Math.max(0, q - L.QL)
      const uu = Math.min(qL / L.D1, 1)
      const m0 = L.D1 / L.Send
      const S = L.Send * (m0 * (uu * uu * uu - 2 * uu * uu + uu) + (3 * uu * uu - 2 * uu * uu * uu))
      const m = clamp((qL - L.D1 - L.hold) / L.D2, 0, 1)
      wrap(m > 0)
      lh.style.transform = `translate(${docL}px, ${(L.headY0 - S).toFixed(2)}px)`
      band.style.opacity = m > 0 ? '1' : '0'
      for (let i = 0; i < L.N; i++) {
        const lx = docL + L.ind
        const ly = topY + L.ly0[i] - S
        let x: number, y: number, sc2: number, bo: number
        if (i < 3) {
          x = lerp(A[i][0], lx, tb)
          y = lerp(A[i][1], ly, tb)
          sc2 = lerp(A[i][2], L.bs[i], tb)
          bo = tb
        } else {
          const st = L.Q0 + vh * 0.12 + Math.min(i - 3, 10) * vh * 0.025
          const rr = e3(map(q, st, st + vh * 0.4, 0, 1))
          x = lx
          y = ly + (1 - rr) * vh
          sc2 = 1
          bo = 1
        }
        if (m > 0) {
          const d = (i / L.N) * 0.42
          const t = map(m, d, d + 0.5, 0, 1)
          const e = e3(t)
          const row = Math.floor(i / L.C)
          const col = i % L.C
          x = lerp(lx, docL + col * L.cellW + L.padX, e)
          y = lerp(ly, L.tableTop + L.rowTop[row] + L.padY, e)
          sc2 = lerp(L.bs[i], L.bs[i] * L.sT, e)
          bo = 1 - clamp(t * 2.5, 0, 1)
        }
        items[i].style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) scale(${sc2.toFixed(4)})`
        const b = bullets[i]
        if (b) b.style.opacity = bo.toFixed(3)
      }
      hls.forEach((h, j) => {
        if (j > L!.R) return
        const st = 0.45 + (j / L!.R) * 0.2
        const t = e3(map(m, st, st + 0.3, 0, 1))
        h.style.transform = `translate(${docL}px, ${(L!.tableTop + L!.rowTop[j]).toFixed(2)}px) scaleX(${t.toFixed(4)})`
      })
      vls.forEach((v, col) => {
        if (col >= L!.C - 1) return
        const st = 0.55 + (col / L!.C) * 0.1
        const t = e3(map(m, st, st + 0.3, 0, 1))
        v.style.transform = `translate(${(docL + (col + 1) * L!.cellW).toFixed(2)}px, ${L!.tableTop.toFixed(2)}px) scaleY(${t.toFixed(4)})`
      })
    }

    // 4: strike the filler words, then collapse them
    if (sc + vh > L.top.para - vh * 0.2 && sc < L.top.para + L.h.para + vh * 0.2) {
      const p = prog('para')
      const n = drop.length
      drop.forEach((w, d) => {
        const fr = d / n
        const ts = e3(map(p, 0.05 + fr * 0.25, 0.19 + fr * 0.25, 0, 1))
        const tc = e3(map(p, 0.44 + fr * 0.22, 0.64 + fr * 0.22, 0, 1))
        w.style.backgroundSize = `${(ts * 100).toFixed(2)}% 0.06em`
        if (tc <= 0) {
          w.style.width = ''
          w.style.marginRight = ''
          w.style.opacity = ''
        } else {
          w.style.width = (L!.ws[d] * (1 - tc)).toFixed(2) + 'px'
          w.style.marginRight = (0.27 * (1 - tc)).toFixed(4) + 'em'
          w.style.opacity = Math.max(0, 1 - tc * 2.6).toFixed(3)
        }
      })
      // The kept words glide to their new places instead of jumping.
      const ease = snap || reduce.matches ? 1 : 1 - Math.pow(0.8, Math.max(dt, 0.001) * 60)
      keep.forEach((w, i) => {
        const tx = w.offsetLeft
        const ty = w.offsetTop
        const s = (sm[i] ??= { x: tx, y: ty })
        s.x += (tx - s.x) * ease
        s.y += (ty - s.y) * ease
        let dx = s.x - tx
        let dy = s.y - ty
        if (Math.abs(dx) > 0.3 || Math.abs(dy) > 0.3) busy = true
        else {
          s.x = tx
          s.y = ty
          dx = dy = 0
        }
        w.style.transform = dx || dy ? `translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px)` : ''
      })
    }

    // 5: full-bleed picture shrinks to a thumbnail
    {
      const e = e3(map(prog('pic'), 0.06, 0.8, 0, 1))
      const w = lerp(L.vw * 0.85, L.pw, e)
      const h = lerp(vh * 0.86, L.ph, e)
      pic.style.transform = `translate(${((L.vw - w) / 2).toFixed(2)}px, ${((vh - h) / 2).toFixed(2)}px)`
      pic.style.width = w.toFixed(2) + 'px'
      pic.style.height = h.toFixed(2) + 'px'
      pic.style.borderRadius = (lerp(24, 28, e) * k).toFixed(2) + 'px'
      img.style.transform = `scale(${lerp(1.12, 1, e).toFixed(4)})`
    }
    return busy
  }

  function layout() {
    wrap(false)
    const next = measure()
    if (!next) return
    L = next
    seenW = window.innerWidth
    seenH = window.innerHeight
    render(-root.getBoundingClientRect().top, 0, true)
  }

  function tick(now: number) {
    raf = 0
    if (!L) return
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000))
    last = now
    const sc = -root.getBoundingClientRect().top
    if (sc < -L.vh || sc > root.offsetHeight) return // nowhere near the screen
    if (render(sc, dt, false)) raf = requestAnimationFrame(tick)
  }

  function kick() {
    if (raf) return
    last = performance.now()
    raf = requestAnimationFrame(tick)
  }

  window.addEventListener('scroll', kick, { passive: true })
  // ponytail: phones resize the window as the address bar hides; only re-measure on real changes.
  window.addEventListener('resize', () => {
    if (window.innerWidth !== seenW || Math.abs(window.innerHeight - seenH) > 120) layout()
    else kick()
  })
  void document.fonts?.ready.then(layout)
  layout()
}
