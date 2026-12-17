import { useEffect, useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { profile } from '../data/profile'
import { Ext } from './ui'
import Sky from './Sky'

const NAV = ['home', 'about', 'skills', 'projects', 'experience', 'education', 'certifications', 'contact']

export default function Layout({ children }: { children: ReactNode }) {
  const { pathname, hash, key } = useLocation()
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(false)
    const el = hash ? document.getElementById(hash.slice(1)) : null
    if (el) el.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, key])

  useEffect(() => {
    if (pathname !== '/') { setActive(pathname.startsWith('/projects') ? 'projects' : ''); return }
    const onScroll = () => {
      let current = 'home'
      for (const id of NAV) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) current = id
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = 'contact'
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  return (
    <>
      <Sky />
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <Link to="/" className="mark" aria-label="B. Preethi, home">B<i>.</i>Preethi</Link>
        <button type="button" className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="nav" className={open ? 'open' : ''} aria-label="Main">
          {NAV.map((id) => (
            <Link key={id} to={id === 'home' ? '/' : `/#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>
              {id[0].toUpperCase() + id.slice(1)}
            </Link>
          ))}
        </nav>
      </header>
      <main id="main">{children}</main>
      <footer>
        <p>© {new Date().getFullYear()} {profile.name} · Bengaluru</p>
        <p><a href={`mailto:${profile.email}`}>Email</a> <Ext href={profile.github}>GitHub</Ext> <Ext href={profile.linkedin}>LinkedIn</Ext></p>
      </footer>
    </>
  )
}
