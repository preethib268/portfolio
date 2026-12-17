import { useEffect } from 'react'

/** Fades sections in as they appear and fills the experience comet trail on scroll. */
export function useSkyMotion(key: string) {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const items = document.querySelectorAll('.rise')
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { rootMargin: '0px 0px -8% 0px' })
    items.forEach((el) => { el.classList.add('wait'); io.observe(el) })
    const scroll = () => {
      const t = document.querySelector<HTMLElement>('.timeline')
      if (!t) return
      const r = t.getBoundingClientRect()
      t.style.setProperty('--fill', String(Math.max(0, Math.min(1, (innerHeight * 0.65 - r.top) / r.height))))
    }
    scroll()
    addEventListener('scroll', scroll, { passive: true })
    return () => { io.disconnect(); removeEventListener('scroll', scroll) }
  }, [key])
}
