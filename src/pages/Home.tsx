import { useState } from 'react'
import { Link } from 'react-router-dom'
import { activities, certificateGroups, education, experience, languages, otherCertificates, profile } from '../data/profile'
import { Ext, ResumeButton, Viewer } from '../components/ui'
import Moon from '../components/Moon'
import Constellations from '../components/Constellations'
import Planets from '../components/Planets'
import { useSkyMotion } from '../components/useSkyMotion'

const Head = ({ id, title, aside }: { id: string; title: string; aside?: string }) => (
  <div className="head rise"><h2 id={`${id}-h`}>{title}</h2>{aside && <p>{aside}</p>}</div>
)

export default function Home() {
  const [copied, setCopied] = useState('')
  useSkyMotion('home')
  const copy = () => navigator.clipboard.writeText(profile.email).then(
    () => setCopied('Email address copied.'), () => setCopied('Copy did not work. Please select the address above.'))

  return (
    <>
      <section id="home" className="hero">
        <div className="hero-text">
          <p className="kicker">✦ {profile.name} · BCA student · Bengaluru</p>
          <h1>Curious by nature. <em>Driven to build.</em></h1>
          <p className="lede">I'm a BCA student exploring the intersection of AI, Data Analytics and Cloud Computing through practical projects, experimentation and continuous learning. I enjoy turning ideas into useful solutions and learning by building.</p>
          <div className="actions">
            <Link className="btn solid" to="/#projects">View Projects</Link>
            <ResumeButton resume={profile.resume} />
          </div>
          <p className="links"><Ext href={profile.github}>GitHub</Ext><Ext href={profile.linkedin}>LinkedIn</Ext></p>
        </div>
        <Moon />
        <Link to="/#about" className="scroll">Scroll to explore</Link>
      </section>

      <section id="about" aria-labelledby="about-h" className="about">
        <Head id="about" title="About me" />
        <div className="prose glass rise">
          <p className="big">I'm currently pursuing a Bachelor of Computer Applications at CHRIST (Deemed to be University), Bengaluru. My interests include Python development, data analytics, artificial intelligence, natural language processing and cloud technologies.</p>
          <p>Through academic projects, internships and independent experimentation, I've been developing practical skills in programming, data handling, dashboard development and application building.</p>
          <p className="now"><strong>Now:</strong> Data Onboarding Intern at the Centre of Data for Public Good, IISc.</p>
        </div>
      </section>

      <section id="skills" aria-labelledby="skills-h">
        <Head id="skills" title="Skill constellations" aside="Tap a star to see where it shines." />
        <Constellations />
      </section>

      <section id="projects" aria-labelledby="projects-h">
        <Head id="projects" title="My little universe" aside="Four projects, four planets. Tap one to land on it." />
        <Planets />
      </section>

      <section id="experience" aria-labelledby="experience-h">
        <Head id="experience" title="The journey so far" />
        <ol className="timeline">
          {experience.map((x) => (
            <li key={x.org} className="rise">
              <p className="when">{x.when}</p>
              <div><h3>{x.role}</h3><p className="sub">{x.org}</p><ul>{x.points.map((t) => <li key={t}>{t}</li>)}</ul></div>
            </li>
          ))}
        </ol>
      </section>

      <section id="education" aria-labelledby="education-h">
        <Head id="education" title="Education" />
        <ul className="rows glass rise">
          {education.map((e) => (
            <li key={e.title}><div><h3>{e.title}</h3><p>{e.place}</p></div><span>{e.mark}</span></li>
          ))}
        </ul>
      </section>

      <section id="certifications" aria-labelledby="certifications-h">
        <Head id="certifications" title="Certifications" />
        <div>
          {certificateGroups.map(([group, list]) => (
            <div className="cert-group rise" key={group}>
              <h3>{group}</h3>
              <div className="cert-grid">
                {list.map((c) => (
                  <div className="cert glass" key={c.title}>
                    <Viewer shot={{ src: c.image, alt: `${c.title} certificate or badge`, caption: c.title, w: c.w, h: c.h }} />
                    <p>{c.detail}</p>
                    {c.verify && <p><Ext href={c.verify}>Verify</Ext></p>}
                  </div>
                ))}
              </div>
            </div>
          ))}
          <p className="also rise">Also on my resume: {otherCertificates.join(' · ')}</p>
          <div className="extra">
            <h3>Beyond the classroom</h3>
            <p>{activities.join(' · ')}</p>
            <p>Languages: {languages.join(', ')}</p>
          </div>
        </div>
      </section>

      <section id="contact" aria-labelledby="contact-h" className="contact">
        <div className="bigmoon" aria-hidden="true" />
        <h2 id="contact-h">Send a wish my way.</h2>
        <p>For internships, projects or a conversation about data and cloud, write to me.</p>
        <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
        <div className="actions">
          <button type="button" className="btn" onClick={copy}>Copy email</button>
          <Ext className="btn" href={profile.github}>GitHub</Ext>
          <Ext className="btn" href={profile.linkedin}>LinkedIn</Ext>
          <ResumeButton resume={profile.resume} />
        </div>
        <p role="status" className="small">{copied}</p>
      </section>
    </>
  )
}
