import { useRef, useState } from 'react'
import { ArrowUpRight, Download, FileText, X } from 'lucide-react'
import { awards, resume } from '../data'
import Module from './Module'
import PersonnelArchive from './PersonnelArchive'

function Dossier() {
  const [open, setOpen] = useState(false)
  const viewer = useRef<HTMLDialogElement>(null)
  return <Module index={8}>
    <div className="dossier row between">
      <div className="row"><FileText size={34} strokeWidth={1.3}/><div><h3>Sujan S</h3><span className="label">Software developer · PDF</span></div></div>
      <div className="row calls">
        <button className="primary action" aria-haspopup="dialog" onClick={() => { setOpen(true); viewer.current?.showModal() }}>View résumé</button>
        <a className="action" href={resume} download>Download <Download size={16}/></a>
      </div>
    </div>
    <dialog className="viewer" ref={viewer} onClose={() => setOpen(false)} aria-label="Sujan S résumé">
      <div className="viewer-controls row between">
        <a className="row label" href={resume} target="_blank" rel="noreferrer">Open PDF in new tab <ArrowUpRight size={16}/></a>
        <button className="square" aria-label="Close résumé" onClick={() => viewer.current?.close()}><X/></button>
      </div>
      {open && <img src="/resume.webp" width="1191" height="1684" alt="One-page résumé for Sujan S. Read the details in the portfolio sections or open the PDF."/>}
      <a className="action" href={resume} download>Download résumé <Download size={16}/></a>
    </dialog>
  </Module>
}

export default function Records() {
  return <>
    <PersonnelArchive/>
    <Module index={5}>
      <div className="academic">
        <div><p className="label">2023–2027 · Ramapuram campus</p>
          <h3>B.Tech in Computer Science and Engineering</h3>
          <p>SRM Institute of Science and Technology</p>
        </div>
        <div className="grade"><span className="label">CGPA</span>8.61</div>
      </div>
    </Module>
    <Module index={6}>
      <ul className="credentials">
        {['Certified Red Team Operations Management (CRTOM)', 'ISO/IEC 27001:2022 Lead Auditor'].map(title =>
          <li key={title}>
            <svg viewBox="0 0 40 48" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M10 31 6 45l8-4 4 5 2-11 3 11 4-5 7 4-4-14" fill="var(--olive)"/>
              <path d="m20 2 7 3 7 1 1 6 3 7-3 6-1 6-7 1-7 4-7-4-7-1-1-6-3-6 3-7 1-6 7-1Z"/>
              <circle cx="20" cy="19" r="12"/>
              <path d="m13 19 5 5 9-10" strokeWidth="2.2"/>
            </svg>
            {title}
          </li>)}
      </ul>
      <a className="credential-source row" href={resume} target="_blank" rel="noreferrer">View in résumé <ArrowUpRight size={15}/></a>
    </Module>
    <Module index={7}>
      <ul className="honors">{awards.map(([year,name,detail]) =>
        <li key={name}><span className="label">{year}</span><h3>{name}</h3><p>{detail}</p></li>)}</ul>
    </Module>
    <Dossier/>
  </>
}
