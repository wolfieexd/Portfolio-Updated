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
    <div className="qualifications" role="group" aria-labelledby="qualification-title">
      <div className="shell">
        <h2 id="qualification-title">Qualification record</h2>
        <Module index={5}>
          <div className="academic">
            <div>
              <h3>B.Tech in Computer Science and Engineering</h3>
              <p>SRM Institute of Science and Technology</p>
              <p className="label">2023–2027 · Ramapuram campus</p>
            </div>
            <div className="grade"><span className="label">CGPA</span>8.61</div>
          </div>
        </Module>
        <Module index={6}>
          <ul className="credentials">
            {['Certified Red Team Operations Management (CRTOM)', 'ISO/IEC 27001:2022 Lead Auditor'].map(title =>
              <li key={title}><FileText size={23} strokeWidth={1.5} aria-hidden="true"/>{title}</li>)}
          </ul>
          <a className="credential-source row" href={resume} target="_blank" rel="noreferrer">View in résumé <ArrowUpRight size={15}/></a>
        </Module>
        <Module index={7}>
          <ol className="honors">{awards.map(([year,name,detail]) =>
            <li key={name}><span className="label">{year}</span><div><h3>{name}</h3><p>{detail}</p></div></li>)}</ol>
        </Module>
      </div>
    </div>
    <Dossier/>
  </>
}
