import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { useInView } from 'framer-motion'
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, Github, Mail, Minus, Plus, X } from 'lucide-react'
import { email, github, number } from '../data'
import { projects, type Evidence, type ProjectRecord } from '../projects'
import Module from './Module'
import './projects.css'

function EvidenceImage({ image, zoom }: { image: Evidence; zoom?: number }) {
  const slot = useRef<HTMLSpanElement>(null)
  const nearby = useInView(slot, {once:true, margin:'480px 0px'})
  const expanded = zoom !== undefined
  const src = expanded ? image.full ?? image.src : image.src
  const [ready, setReady] = useState('')
  const [failed, setFailed] = useState('')
  const [attempt, retry] = useState(0)
  useEffect(() => {
    if (!nearby && !expanded) return
    let active = true
    const next = new Image()
    next.src = src
    next.decode().then(() => {
      if (active) {
        setReady(src)
        setFailed('')
      }
    }, () => {
      if (active) setFailed(src)
    })
    return () => { active = false }
  }, [src, nearby, attempt, expanded])
  const pending = ready!==src
  const error = pending && failed===src
  return <span className="evidence-image" ref={slot} aria-busy={pending && !error}
    style={zoom ? {width:zoom*100+'%',height:zoom*100+'%'} : undefined}>
    {ready && <img src={ready} alt={pending ? '' : image.alt} draggable={false}/>}
    {pending && (nearby || expanded) && <span className="image-state" role="status">{error ? 'Image unavailable' : 'Loading image…'}
      {error && zoom && <button className="action" onClick={() => { setFailed(''); retry(value=>value+1) }}>Retry</button>}
    </span>}
  </span>
}

function EvidencePanel({ project }: { project: ProjectRecord }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const [selection, choose] = useState<Evidence>()
  const index = selection ? Math.max(0,project.evidence.indexOf(selection)) : 0
  const [zoom, setZoom] = useState(1)
  const [open, setOpen] = useState(false)
  const count = project.evidence.length
  const image = project.evidence[index]
  const caption = image.caption
  const center = useRef([.5,.5])
  const pointers = useRef(new Map<number, {x:number; y:number}>())

  useLayoutEffect(() => {
    if (open && !dialog.current?.open) dialog.current?.showModal()
    const stage = viewport.current
    if (!stage) return
    const [horizontal,vertical] = center.current
    stage.scrollTo(horizontal*stage.scrollWidth-stage.clientWidth/2, vertical*stage.scrollHeight-stage.clientHeight/2)
  }, [open, zoom, index])

  function changeImage(offset: number) {
    choose(project.evidence[(index + offset + count) % count])
    setZoom(1)
    center.current = [.5,.5]
  }

  function magnify(factor: number) {
    const stage = viewport.current
    if (!stage) return
    const next = Math.max(1, Math.min(4, Math.round(factor*100)/100))
    center.current = [(stage.scrollLeft+stage.clientWidth/2)/stage.scrollWidth, (stage.scrollTop+stage.clientHeight/2)/stage.scrollHeight]
    setZoom(next)
  }

  function drag(event: PointerEvent<HTMLDivElement>) {
    const stage = event.currentTarget
    const points = pointers.current
    const previous = points.get(event.pointerId)
    if (!previous) return
    const next = {x:event.clientX, y:event.clientY}
    points.set(event.pointerId, next)
    if (points.size===2) {
      const other = Array.from(points.values()).find(point => point!==next)!
      const distance = Math.hypot(previous.x-other.x,previous.y-other.y)
      if (distance>0) magnify(zoom*Math.hypot(next.x-other.x,next.y-other.y)/distance)
    } else if (zoom>1) {
      stage.scrollBy(previous.x-next.x,previous.y-next.y)
    }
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
    <button className="inspect" aria-haspopup="dialog" onClick={() => setOpen(true)}>
      <span className="expand"><Expand size={15} aria-hidden="true"/>Inspect</span>
      <EvidenceImage image={image}/>
    </button>
    <figcaption><span aria-live="polite">{caption}</span>{pagination}</figcaption>
    <dialog className="inspection" ref={dialog} aria-labelledby="inspection-caption" onKeyDown={handleKey}
      onClose={() => { pointers.current.clear(); setOpen(false); setZoom(1); center.current = [.5,.5] }}>
      {open && <>
        <div className="inspection-tools">
          <button aria-label="Zoom out image" disabled={zoom===1} onClick={() => magnify(zoom-.5)}><Minus size={18}/></button>
          <button aria-label={Math.round(zoom*100)+'% — Reset zoom'} title="Reset zoom (0)" onClick={() => magnify(1)}>{Math.round(zoom*100)}%</button>
          <button aria-label="Zoom in image" disabled={zoom===4} onClick={() => magnify(zoom+.5)}><Plus size={18}/></button>
          <button className="close-inspection" aria-label="Close image" onClick={() => dialog.current?.close()}><X size={20}/></button>
        </div>
        <div className="inspection-stage" ref={viewport} tabIndex={0} role="group" data-zoomed={zoom>1}
          aria-label="Image viewport. Use plus and minus to zoom, drag to pan, zero to reset and Escape to close."
          onPointerDown={event => {
            if (event.button!==0 || (event.target as Element).closest('button')) return
            event.currentTarget.setPointerCapture(event.pointerId)
            pointers.current.set(event.pointerId,{x:event.clientX,y:event.clientY})
          }}
          onPointerMove={drag}
          onLostPointerCapture={event=>pointers.current.delete(event.pointerId)}>
          <EvidenceImage image={image} zoom={zoom}/>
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
      <ul className="stack">{project.technologies.map(tech =>
        <li key={tech}>{tech}</li>)}</ul>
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
    <ProjectBriefing project={current}/>
  </Module>
}
