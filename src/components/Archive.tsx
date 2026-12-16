import { ArrowDownRight } from 'lucide-react'
import { projects } from '../data'
import Module from './Module'
import { SubjectId } from '../Personnel'
import './assessment.css'

function RecordMark({ id }: { id: string }) {
  return <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    {id === 'qutemail' && <>
      <path d="M5 17h54v32H5z" fill="#19251e"/>
      <path d="M5 17l27 19 27-19M5 49l19-18m16 0 19 18M12 12h40M17 7h30"/>
      <circle cx="32" cy="36" r="9" fill="#0f1511"/>
      <path d="M32 32v8" strokeWidth="3"/>
    </>}
    {id === 'target-recognition' && <>
      <path d="M6 21V9h12m28 0h12v12M6 43v12h12m28 0h12V43"/>
      <path d="M5 32Q32 1 59 32Q32 63 5 32Z" fill="#19251e"/>
      <circle cx="32" cy="32" r="11"/>
      <circle cx="32" cy="32" r="4" fill="currentColor"/>
      <path d="M32 4v10m0 36v10"/>
    </>}
    {id === 'sentineliq' && <>
      <path d="M32 4 55 13V26Q55 47 32 60 9 47 9 26V13Z" fill="#19251e"/>
      <path d="M15 25v-8l17-7 17 7v8M17 37q4 9 15 16 11-7 15-16" strokeOpacity=".7"/>
      <path d="M2 31h21l5-10 7 20 5-10h22" strokeWidth="2.4"/>
    </>}
    {id === 'cerberus' && <>
      <path d="M9 7h46v50H9z" fill="#19251e"/>
      <path d="M14 12h36v40H14zM6 17v9m0 12v9M32 25v-6m6 16 5 3m-17-3-5 3"/>
      <circle cx="32" cy="32" r="14"/>
      <circle cx="32" cy="32" r="6"/>
      <path d="M42 17h4"/>
    </>}
  </svg>
}

export function Assessment() {
  return <Module index={1}>
    <dl className="subject-facts">
      <div><dt>Subject</dt><dd>Sujan S · <span className="subject-code"><SubjectId/></span></dd></div>
      <div><dt>Program</dt><dd>B.Tech, CSE</dd></div>
      <div><dt>Campus</dt><dd>SRM Ramapuram</dd></div>
      <div><dt>Period</dt><dd>2023 – 2027</dd></div>
    </dl>
    <article className="assessment">
      <h3>Executive summary</h3>
      <p>Sujan S is a Computer Science and Engineering undergraduate in Chennai. He builds web applications and works on applied AI, cloud automation and security.</p>
      <h3>Professional experience</h3>
      <p>At Larsen &amp; Toubro, Sujan automated 20+ SQL query scenarios. His other internships covered drone design evaluation at Hovernest and Azure ML workflows at Edunet Foundation and Microsoft.</p>
      <h3>Technical focus</h3>
      <p>QuteMail separates key management from email delivery. SentinelIQ brings incident timelines and evidence together for security analysts.</p>
    </article>
    <nav className="linked-records" aria-labelledby="linked-title">
      <h3 id="linked-title" className="label">Associated records</h3>
      {projects.map(project => <a key={project.id} href={'#projects/'+project.id}>
        <RecordMark id={project.id}/>
        <span><span className="label">OP.{project.operation}</span>{project.title}</span>
        <ArrowDownRight size={18} aria-hidden="true"/>
      </a>)}
    </nav>
  </Module>
}

export { Capabilities } from './TechnicalLoadout'
