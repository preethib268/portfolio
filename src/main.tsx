import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import '@fontsource-variable/fraunces'
import '@fontsource-variable/fraunces/wght-italic.css'
import '@fontsource-variable/instrument-sans'
import './styles.css'
import Layout from './components/Layout'
import Home from './pages/Home'
import ProjectPage from './pages/Project'
import { projects } from './data/projects'
import meta from './data/meta.json'

function NotFound() {
  return (
    <section className="lost">
      <p className="num" aria-hidden="true">404</p>
      <h1>This page isn't in the portfolio.</h1>
      <p>The address may be mistyped, or the page may have moved.</p>
      <Link className="btn solid" to="/">Back to home</Link>
    </section>
  )
}

function Meta() {
  const { pathname } = useLocation()
  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/'
    const m = (meta as Record<string, { title: string; description: string }>)[path]
    document.title = m?.title ?? 'Page not found — B. Preethi'
    if (m) document.querySelector('meta[name="description"]')?.setAttribute('content', m.description)
  }, [pathname])
  return null
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Meta />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          {projects.map((p) => <Route key={p.slug} path={`/projects/${p.slug}`} element={<ProjectPage project={p} />} />)}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  </StrictMode>,
)
