import { useState } from 'react'
import { Img } from './ui'

const CHARMS = [
  { id: 'Python', line: 'Python, Flask, Streamlit and Gradio.' },
  { id: 'Data', line: 'Excel, Power BI and QuickSight.' },
  { id: 'AI', line: 'AI fundamentals and language processing.' },
  { id: 'Cloud', line: 'AWS S3 and cloud workflows.' },
]

export default function Moon() {
  const [line, setLine] = useState('Hi, I’m Preethi. Tap me or a star.')
  const [hop, setHop] = useState(0)
  return (
    <div className="moon-wrap">
      <div className="toy">
        <div className="toy-glow" />
        <button type="button" key={hop} className={hop ? 'figure hop' : 'figure'} aria-label="Say hello"
          onClick={() => { setHop(hop + 1); setLine('Hello! Lovely to see you here.') }}>
          <Img src="/img/preethi-figure.webp" alt="AI-generated figurine of B. Preethi" width={372} height={1100} fetchPriority="high" />
        </button>
        {CHARMS.map((c, i) => (
          <button type="button" key={c.id} className={`charm c${i + 1}`} onClick={() => setLine(c.line)}>{c.id}</button>
        ))}
      </div>
      <p className="whisper" aria-live="polite">{line}</p>
    </div>
  )
}
