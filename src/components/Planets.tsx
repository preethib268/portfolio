import { useState } from 'react'
import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import { Ext, Img } from './ui'

export default function Planets() {
  const [i, setI] = useState(0)
  const p = projects[i]
  return (
    <>
      <div className="planets" role="group" aria-label="Choose a project">
        {projects.map((q, n) => (
          <button type="button" key={q.slug} className={`planet n${n}`} aria-pressed={i === n} aria-controls="planet-panel" onClick={() => setI(n)}>
            <span className="body"><span className="surface"><Img src={q.shots[0].src} alt="" loading="lazy" /></span><span className="halo" /></span>
            <span className="name">{q.name}</span>
          </button>
        ))}
      </div>
      <div id="planet-panel" key={p.slug} className={`glass panel n${i}`} aria-live="polite">
        <Link to={`/projects/${p.slug}`} className="peek" tabIndex={-1} aria-hidden="true"><Img src={p.shots[0].src} alt="" /></Link>
        <div>
          <h3>{p.name}</h3>
          <p className="sub">{p.subtitle}</p>
          <p>{p.summary}</p>
          <ul className="tags">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
          <p className="actions">
            <Link className="btn solid" to={`/projects/${p.slug}`}>Explore case study</Link>
            <Ext className="btn" href={p.repo}>Code</Ext>
          </p>
        </div>
      </div>
    </>
  )
}
