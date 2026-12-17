import { useEffect, useRef } from 'react'

/** Star field behind every page: twinkle, parallax, shooting stars and a sparkle trail. */
export default function Sky() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current!, g = c.getContext('2d')
    if (!g) return
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const rnd = (a: number, b: number) => a + Math.random() * (b - a)
    const COLORS = ['#ffffff', '#cfc4ff', '#ffd9c2', '#bfe2ff']
    let w = 0, h = 0, frame = 0, next = 90, t = 0
    let stars: { x: number; y: number; r: number; d: number; p: number; c: string }[] = []
    let shots: { x: number; y: number; life: number }[] = []
    let dust: { x: number; y: number; vx: number; vy: number; life: number; c: string }[] = []
    const mouse = { x: -999, y: -999 }

    const resize = () => {
      const k = Math.min(devicePixelRatio, 2)
      w = innerWidth; h = innerHeight
      c.width = w * k; c.height = h * k
      g.setTransform(k, 0, 0, k, 0, 0)
      stars = Array.from({ length: Math.min(230, Math.round((w * h) / 5200)) }, (_, i) => ({ x: rnd(0, w), y: rnd(0, h), r: rnd(0.4, 1.7), d: rnd(0.2, 1), p: rnd(0, 6.3), c: COLORS[i % 4] }))
      draw()
    }
    const draw = () => {
      t++
      g.clearRect(0, 0, w, h)
      const near: [number, number][] = []
      for (const s of stars) {
        const y = (((s.y - scrollY * s.d * 0.15) % h) + h) % h
        g.globalAlpha = 0.35 + 0.65 * Math.abs(Math.sin(t * 0.012 * s.d + s.p))
        g.fillStyle = s.c
        g.beginPath(); g.arc(s.x, y, s.r, 0, 7); g.fill()
        if (Math.hypot(s.x - mouse.x, y - mouse.y) < 130) near.push([s.x, y])
      }
      g.strokeStyle = '#cfc4ff'
      for (const [x, y] of near) {
        g.globalAlpha = 0.5 * (1 - Math.hypot(x - mouse.x, y - mouse.y) / 130)
        g.beginPath(); g.moveTo(mouse.x, mouse.y); g.lineTo(x, y); g.stroke()
      }
      for (const d of dust) {
        d.x += d.vx; d.y += d.vy; d.life -= 0.022
        g.globalAlpha = Math.max(0, d.life); g.fillStyle = d.c
        g.beginPath(); g.arc(d.x, d.y, Math.max(0, 2.4 * d.life), 0, 7); g.fill()
      }
      dust = dust.filter((d) => d.life > 0)
      if (!still && --next < 0) { shots.push({ x: rnd(w * 0.3, w * 1.1), y: rnd(0, h * 0.4), life: 1 }); next = rnd(150, 380) }
      for (const s of shots) {
        s.x -= 9; s.y += 4.5; s.life -= 0.016
        const tail = g.createLinearGradient(s.x, s.y, s.x + 130, s.y - 65)
        tail.addColorStop(0, '#fff'); tail.addColorStop(1, '#fff0')
        g.globalAlpha = Math.max(0, s.life); g.strokeStyle = tail; g.lineWidth = 2
        g.beginPath(); g.moveTo(s.x, s.y); g.lineTo(s.x + 130, s.y - 65); g.stroke()
        g.lineWidth = 1
      }
      shots = shots.filter((s) => s.life > 0)
      g.globalAlpha = 1
    }
    const loop = () => { draw(); frame = requestAnimationFrame(loop) }
    const spark = (x: number, y: number, n: number, v: number) => {
      for (let i = 0; i < n; i++) dust.push({ x, y, vx: rnd(-v, v), vy: rnd(-v, v), life: rnd(0.5, 1), c: COLORS[1 + (i % 3)] })
    }
    const move = (e: PointerEvent) => { mouse.x = e.clientX; mouse.y = e.clientY; if (dust.length < 90) spark(e.clientX, e.clientY, 1, 0.6) }
    const tap = (e: PointerEvent) => spark(e.clientX, e.clientY, 18, 2.6)
    addEventListener('resize', resize)
    resize()
    if (still) addEventListener('scroll', draw, { passive: true })
    else { addEventListener('pointermove', move); addEventListener('pointerdown', tap); loop() }
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('resize', resize); removeEventListener('scroll', draw)
      removeEventListener('pointermove', move); removeEventListener('pointerdown', tap)
    }
  }, [])
  return <><div className="aurora" aria-hidden="true" /><canvas ref={ref} className="sky" aria-hidden="true" /></>
}
