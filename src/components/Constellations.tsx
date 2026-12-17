import { useState } from 'react'
import { Link } from 'react-router-dom'
import { skills } from '../data/profile'
import { projects } from '../data/projects'

const USED: Record<string, string[]> = {
  Python: ['smart-complaint-management', 'studymate', 'ai-resume-builder'],
  MySQL: ['smart-complaint-management'], 'CRUD operations': ['smart-complaint-management'],
  Flask: ['smart-complaint-management'], 'Gemini API': ['smart-complaint-management'],
  Gradio: ['studymate'], 'Natural Language Processing': ['studymate'], Streamlit: ['ai-resume-builder'],
  'AWS S3': ['cloud-analytics'], 'Amazon QuickSight': ['cloud-analytics'], 'ETL concepts': ['cloud-analytics'],
}
const X = [6, 36, 16, 44, 10, 38, 20]
const ROW = 48

export default function Constellations() {
  const [pick, setPick] = useState('Python')
  const used = projects.filter((p) => USED[pick]?.includes(p.slug))
  return (
    <>
      <div className="constellations">
        {skills.map(([group, items], g) => (
          <div key={group} className={`glass const k${g % 3}`}>
            <h3>{group}</h3>
            <div className="chart" style={{ height: items.length * ROW }}>
              <svg viewBox={`0 0 100 ${items.length * ROW}`} preserveAspectRatio="none" aria-hidden="true">
                <polyline points={items.map((_, i) => `${X[(i + g) % 7]},${i * ROW + ROW / 2}`).join(' ')} />
              </svg>
              <ul>
                {items.map((s, i) => (
                  <li key={s} style={{ left: `${X[(i + g) % 7]}%`, top: i * ROW }}>
                    <button type="button" aria-pressed={pick === s} onClick={() => setPick(s)}><i style={{ animationDelay: `${(i + g) * 0.37}s` }} />{s}</button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
      <p className="glass used" role="status">
        <strong>{pick}</strong>
        {used.length ? <> shines in {used.map((p) => <Link key={p.slug} to={`/projects/${p.slug}`}>{p.name}</Link>)}</> : ' is part of my toolkit.'}
      </p>
    </>
  )
}
