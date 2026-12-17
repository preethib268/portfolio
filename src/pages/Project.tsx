import { Link } from 'react-router-dom'
import { projects, type Project } from '../data/projects'
import { Ext, LiveDemo, Viewer } from '../components/ui'

export default function ProjectPage({ project: p }: { project: Project }) {
  const next = projects[(projects.indexOf(p) + 1) % projects.length]
  return (
    <article className="case">
      <header className={`case-head p${projects.indexOf(p)}`}>
        <Link to="/#projects">← All projects</Link>
        <h1>{p.name}</h1>
        <p className="sub">{p.subtitle}</p>
        <ul className="tags" aria-label="Technologies used">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
        <p className="actions">
          <Ext className="btn solid" href={p.repo}>View repository</Ext>
          {p.live ? <Ext className="btn" href={p.live}>Open live app</Ext> : <span className="small">No public live version</span>}
        </p>
      </header>
      <section><h2>Overview</h2><p className="big">{p.overview}</p></section>
      <section><h2>The problem</h2><p>{p.problem}</p></section>
      <section><h2>The solution</h2><div><p>{p.solution}</p>
        <ol className="steps">{p.steps.map(([t, d]) => <li key={t}><strong>{t}</strong><span>{d}</span></li>)}</ol></div></section>
      <section><h2>What it does</h2><div><ul className="features">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
        {p.note && <p className="note">{p.note}</p>}</div></section>
      {p.live && (
        <section className="wide"><h2>Live preview</h2><LiveDemo key={p.slug} url={p.live} name={p.name} shot={p.shots[0]} note={p.embedNote} /></section>
      )}
      <section className="wide"><h2>Screens</h2><div className="gallery">{p.shots.map((s) => <Viewer key={s.src} shot={s} />)}</div></section>
      <Link className="next" to={`/projects/${next.slug}`}><span>Next project</span>{next.name} →</Link>
    </article>
  )
}
