import { useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, Github, Mail, Minus, Plus, X } from 'lucide-react'
import { email, github, number } from '../data'
import { projects, type ProjectRecord } from '../projects'
import Module from './Module'
import './projects.css'

function EvidencePanel({ project }: { project: ProjectRecord }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const [zoom, setZoom] = useState(1)
  const [open, setOpen] = useState(false)
  const count = project.evidence.length
  const image = project.evidence[index]
  const caption = image.caption
  const center = useRef([.5,.5])

  useLayoutEffect(() => {
    if (open && !dialog.current?.open) dialog.current?.showModal()
    const stage = viewport.current
    if (!stage) return
    const [horizontal,vertical] = center.current
    stage.scrollTo(horizontal*stage.scrollWidth-stage.clientWidth/2, vertical*stage.scrollHeight-stage.clientHeight/2)
  }, [open, zoom, index])

  function changeImage(offset: number) {
    setIndex(previous => (previous + offset + count) % count)
    setZoom(1)
    center.current = [.5,.5]
  }

  function magnify(factor: number) {
    const stage = viewport.current
    if (!stage) return
    const next = Math.max(1, Math.min(4, factor))
    center.current = [(stage.scrollLeft+stage.clientWidth/2)/stage.scrollWidth, (stage.scrollTop+stage.clientHeight/2)/stage.scrollHeight]
    setZoom(next)
  }

  function handleKey(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.ctrlKey || event.metaKey || event.altKey) return
    if (event.key==='+' || event.key==='=') magnify(zoom+.5)
    else if (event.key==='-') magnify(zoom-.5)
    else if (event.key==='0') magnify(1)
    else if (count>1 && event.key==='ArrowLeft' && zoom===1) changeImage(-1)
    else if (count>1 && event.key==='ArrowRight' && zoom===1) changeImage(1)
    else return
    event.preventDefault()
  }

  const pagination = count>1 && <div className="figure-steps">
    <button aria-label="Previous image" onClick={() => changeImage(-1)}><ChevronLeft size={16}/></button>
    <span>{number(index)} / {number(count-1)}</span>
    <button aria-label="Next image" onClick={() => changeImage(1)}><ChevronRight size={16}/></button>
  </div>

  return <figure className="evidence">
    <button className="inspect" aria-label={'Inspect '+image.caption} aria-haspopup="dialog" onClick={() => setOpen(true)}>
      <img key={image.src} src={image.src} alt={image.alt} loading="lazy"/>
      <span><Expand size={15}/></span>
    </button>
    <figcaption><span aria-live="polite">{caption}</span>{pagination}</figcaption>
    <dialog className="inspection" ref={dialog} aria-labelledby="inspection-caption" onKeyDown={handleKey}
      onClose={() => { setOpen(false); setZoom(1); center.current = [.5,.5] }}>
      {open && <>
        <div className="inspection-tools">
          <button aria-label="Zoom out image" disabled={zoom===1} onClick={() => magnify(zoom-.5)}><Minus size={18}/></button>
          <button aria-label={zoom*100+'% — Reset zoom'} title="Reset zoom (0)" onClick={() => magnify(1)}>{zoom*100}%</button>
          <button aria-label="Zoom in image" disabled={zoom===4} onClick={() => magnify(zoom+.5)}><Plus size={18}/></button>
          <button className="close-inspection" aria-label="Close image" onClick={() => dialog.current?.close()}><X size={20}/></button>
        </div>
        <div className="inspection-stage" ref={viewport} tabIndex={0} role="group" aria-label="Image viewport. Use plus and minus to zoom, zero to reset and Escape to close.">
          <img src={image.full ?? image.src} alt={image.alt} style={{width:zoom*100+'%',maxHeight:zoom*100+'%'}}/>
        </div>
        <div className="inspection-info"><span id="inspection-caption" aria-live="polite">{caption}</span>{pagination}</div>
      </>}
    </dialog>
  </figure>
}

function ProjectBriefing({ project }: {project: ProjectRecord}) {
  const repository = github+'/'+project.repo
  return <article className="operation" aria-labelledby="project-name" tabIndex={-1}>
    <div className="description">
      <p className="label">OP.{project.operation} / {project.category}</p>
      <h3 id="project-name" aria-live="polite">{project.title}</h3>
      <p>{project.description}</p>
    </div>
    <div className="visual-intel">
      <EvidencePanel project={project}/>
      <section className="workflow" aria-label="System workflow">
        <h4>System workflow</h4>
        <ol>{project.workflow.map(stage => <li key={stage}>{stage}</li>)}</ol>
      </section>
    </div>
    <div className="engineering">
      <h4>Stack</h4>
      <p className="stack">{project.technologies.map((tech,index) =>
        <span key={tech}>{index > 0 && ' / '}{tech}</span>)}</p>
      <div className="source-links">
        {project.accessNote ? <>
          <a className="action" href={'mailto:'+email+'?subject='+encodeURIComponent('Source access: '+project.title)}><Mail size={17}/>Request source access</a>
          <small>{project.accessNote}</small>
        </> : <a className="action" href={repository} target="_blank" rel="noreferrer"><Github size={17}/>View source code<ArrowUpRight size={15}/></a>}
        {project.liveUrl && <a className="action" href={project.liveUrl} target="_blank" rel="noreferrer">Open app<ArrowUpRight size={15}/></a>}
        {project.documents && <div className="document-links">
          {project.documents.map(doc => <a key={doc.path} href={repository+'/'+doc.path} target="_blank" rel="noreferrer">{doc.title} <ArrowUpRight size={14}/></a>)}
        </div>}
      </div>
    </div>
  </article>
}

export function Archive({ hash }: {hash: string}) {
  const current = projects.find(project => hash === '#projects/'+project.id) ?? projects[0]
  return <Module index={3}>
    <nav className="operations" aria-label="Select project" id="project-list">
      {projects.map(project =>
        <a key={project.id} href={'#projects/'+project.id} aria-current={current===project ? 'true' : undefined}>
          <span>OP.{project.operation}</span>
          <span>{project.title}<small>{project.category}</small></span>
          <ChevronRight size={15} aria-hidden="true"/>
        </a>)}
    </nav>
    <div className="archive-tools">
      <a className="row more" href={github}>More on GitHub <ArrowUpRight size={14}/></a>
    </div>
    <ProjectBriefing key={current.id} project={current}/>
  </Module>
}
