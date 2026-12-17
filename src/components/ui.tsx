import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { Shot } from '../data/projects'

export function Img({ src, alt, ...rest }: React.ImgHTMLAttributes<HTMLImageElement>) {
  const [failed, setFailed] = useState(false)
  if (failed) return <div className="img-missing" role="img" aria-label={alt}>Image unavailable</div>
  return <img src={src} alt={alt} decoding="async" onError={() => setFailed(true)} {...rest} />
}

export const Ext = ({ href, children, className }: { href: string; children: ReactNode; className?: string }) => (
  <a href={href} className={className} target="_blank" rel="noopener noreferrer">
    {children}<span aria-hidden="true"> ↗</span><span className="sr"> (opens in a new tab)</span>
  </a>
)

export const ResumeButton = ({ resume }: { resume: string }) => (
  <a className="btn" href={resume} download="Preethi_B_Resume.pdf">Download Resume</a>
)

/** Image thumbnail that opens full size in a native dialog. */
export function Viewer({ shot }: { shot: Shot }) {
  const ref = useRef<HTMLDialogElement>(null)
  return (
    <figure>
      <button type="button" className="thumb" onClick={() => ref.current?.showModal()} aria-label={`Enlarge: ${shot.caption}`}>
        <Img src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} loading="lazy" />
      </button>
      <figcaption>{shot.caption}</figcaption>
      <dialog ref={ref} onClick={(e) => e.target === ref.current && ref.current?.close()} aria-label={shot.caption}>
        <form method="dialog"><button className="btn">Close</button></form>
        <Img src={shot.src} alt={shot.alt} loading="lazy" />
      </dialog>
    </figure>
  )
}

type State = 'idle' | 'loading' | 'ready' | 'failed'

/** Click-to-load iframe. Falls back to a real screenshot if the app does not load in time. */
export function LiveDemo({ url, name, shot, note }: { url: string; name: string; shot?: Shot; note?: string }) {
  const [state, setState] = useState<State>('idle')
  useEffect(() => {
    if (state !== 'loading') return
    const t = setTimeout(() => setState('failed'), 20000)
    return () => clearTimeout(t)
  }, [state])
  const showFrame = state === 'loading' || state === 'ready'
  return (
    <div className="demo">
      <div className="demo-bar">
        <span>{new URL(url).host}</span>
        {showFrame && <button type="button" onClick={() => setState('idle')}>Close preview</button>}
        <Ext href={url}>Open in new tab</Ext>
      </div>
      <div className="demo-stage">
        {showFrame ? (
          <iframe src={url} title={`${name} live preview`} onLoad={() => setState('ready')}
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-downloads" />
        ) : (
          <>
            {shot && <Img src={shot.src} alt={shot.alt} loading="lazy" />}
            <div className="demo-cover">
              {state === 'failed' && <p role="status">The embedded preview is unavailable right now. This is a screenshot of the app.</p>}
              <button type="button" className="btn" onClick={() => setState('loading')}>{state === 'failed' ? 'Try again' : 'Load live preview'}</button>
            </div>
          </>
        )}
        {state === 'loading' && <p className="demo-loading" role="status">Starting the app…</p>}
      </div>
      <p className="small">If the frame stays blank, use “Open in new tab”. {note}</p>
    </div>
  )
}
