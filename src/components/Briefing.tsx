import { Fragment, useState } from 'react'
import { ArrowDown, ArrowUpRight, FolderOpen, Github, Linkedin, LocateFixed, Mail, Minus, Plus } from 'lucide-react'
import { disciplines, github, linkedin, modules, number, projects } from '../data'
import { CapabilitySymbol } from './Signals'
import CommandClock from './CommandClock'
import { SubjectId, useIdentity } from '../Personnel'
import './briefing.css'

const smallPortrait = new URL('../../assets/sujan-384.webp', import.meta.url).href
const mediumPortrait = new URL('../../assets/sujan-768.webp', import.meta.url).href
const largePortrait = new URL('../../assets/sujan-1122.webp', import.meta.url).href

function Portrait() {
  return <div className="portrait">
    <img
      src={mediumPortrait}
      srcSet={`${smallPortrait} 384w, ${mediumPortrait} 768w, ${largePortrait} 1122w`}
      sizes="(max-width:650px) 81vw, (max-width:960px) 66vw, (max-aspect-ratio:1/1) and (max-width:1250px) 66vw, 45vw"
      alt="Portrait of Sujan S" fetchPriority="high"
      width="1122"
      height="1402"
    />
    <svg className="face-guides" viewBox="0 0 1122 1402" fill="none" stroke="currentColor" aria-hidden="true">
      <g className="registration">
        <path d="M93 589H284m552 0h193" strokeDasharray="8 9"/>
        <path d="M289 566v46m543-46v46"/>
        {Array.from({length:9}, (_,index) =>
          <path key={index} transform={`translate(${112+index*19} 589)`} d="M0 -5V5m746-10v10"/>)}
      </g>
      <g className="frame">
        <path pathLength="1" d="M330 391V346H375"/>
        <path pathLength="1" d="M747 346H792V391"/>
        <path pathLength="1" d="M375 825H330V780"/>
        <path pathLength="1" d="M792 780V825H747"/>
      </g>
    </svg>
  </div>
}

function IntelligenceRail() {
  const identity = useIdentity()
  return <aside className="intel-rail" aria-label="Subject identification">
    <div className="identifier">
      Subject ID<strong><SubjectId/></strong>
    </div>
    <dl className="dossier-meta">
      <div><dt>Dossier revision</dt><dd>{identity.dossierRevision}</dd></div>
      <div><dt>Career phase</dt><dd>{identity.careerPhase}</dd></div>
      <div><dt>Record established</dt><dd>{identity.recordEstablished}</dd></div>
      <div><dt>Subject status</dt><dd>{identity.subjectStatus}</dd></div>
    </dl>
    <nav aria-label="Personnel records">
      {[1,2,3,4,5,6,7,8].map(index =>
        <a key={index} href={'#'+modules[index][0]}><span>{number(index)}</span>{index===1 ? 'Assessment' : index===8 ? 'Résumé' : modules[index][2]}</a>)}
    </nav>
  </aside>
}

const zoomLevels = [1, 1.45, 2, 2.5]

function Chennai() {
  const [zoom, setZoom] = useState(1)
  const [failed, setFailed] = useState(false)
  return <div className="geo" role="group" aria-label="Chennai satellite image">
    {!failed && <img src="/atlas-city-small.webp" srcSet="/atlas-city-small.webp 1094w, /atlas-city.webp 1920w"
      sizes="(max-width:960px) 65vw, 33vw" width="1094" height="684" alt="Archived satellite view of the Chennai coastline" decoding="async" fetchPriority="low"
      onError={() => setFailed(true)} style={{transform:'scale('+zoomLevels[zoom]+')'}}/>}
    <div className="map-grid"/>
    <div className="coordinates">13.0827° N<br/>80.2707° E</div>
    <a className="map-credit" href="#imagery" aria-label="EOX satellite imagery credits">EOX</a>
    {failed ? <span className="missing">Image unavailable</span> : <>
      <svg className="lock" viewBox="-80 -80 160 160" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M0 -76V-17M0 17V76M-76 0H-17M17 0H76M-7 0H7M0 -7V7"/>
        <path d="M-33 -21V-34H-21M21 -34H33V-21M33 21V34H21M-21 34H-33V21"/>
      </svg>
      <span className="visually-hidden" role="status">Map zoom {Math.round(zoomLevels[zoom]*100)}%</span>
      <div className="map-tools">
        <button aria-label="Zoom out" disabled={zoom===0} onClick={() => setZoom(zoom-1)}><Minus/></button>
        <button aria-label="Reset map" onClick={() => setZoom(1)}><LocateFixed/></button>
        <button aria-label="Zoom in" disabled={zoom===zoomLevels.length-1} onClick={() => setZoom(zoom+1)}><Plus/></button>
      </div>
    </>}
  </div>
}

const fields = [
  ['Location', 'Chennai, India'],
  ['Education', 'B.Tech · Computer Science and Engineering'],
  ['Institution', 'SRM Institute of Science and Technology'],
  ['Focus', 'Applied AI, computer vision and cybersecurity'],
]

function CapabilityIndex({ selectSkill }: {selectSkill: (index: number) => void}) {
  const [selection, setSelection] = useState<number | null>(null)
  return <div className="cap-index">
    <div className="row between"><h2>Capability index</h2><a href="#skills" className="row">All skills <ArrowDown size={14}/></a></div>
    <div className="selectors">
      {disciplines.map(([name,tools,project,skill],index) => <Fragment key={name}>
        <button aria-expanded={selection===index} aria-controls={'related-'+index}
          onClick={() => setSelection(selection===index ? null : index)}>
          <CapabilitySymbol index={index}/><span>{name}</span>
          {selection===index ? <Minus size={14}/> : <Plus size={14}/>}
        </button>
        <div id={'related-'+index} hidden={selection!==index} aria-live="polite">
          {selection===index && <div className="related">
            <a href="#skills" onClick={() => selectSkill(skill)}>{tools} <ArrowDown size={14}/></a>
            <a href={'#projects/'+projects[project].id}>{projects[project].title} <ArrowUpRight size={15}/></a>
          </div>}
        </div>
      </Fragment>)}
    </div>
  </div>
}

function PersonnelFile({ selectSkill }: {selectSkill: (index: number) => void}) {
  return <div className="file">
    <div className="summary">
      <div className="nameplate">
        <div className="file-label label">Personnel file</div>
        <h1>Sujan S</h1>
        <div className="designation">Software developer</div>
      </div>
      <Chennai/>
      <nav className="mobile-shortcuts" aria-label="Portfolio shortcuts">
        <a href="#projects">Projects</a>
        <a href="#resume">Résumé</a>
        <a href="#contact">Contact</a>
      </nav>
      <dl>{fields.map(([title,value], index) =>
        <div key={title} style={{animationDelay: (620+index*70)+'ms'}}>
          <dt>{title}</dt><dd>{value}</dd>
        </div>)}</dl>
    </div>
    <CapabilityIndex selectSkill={selectSkill}/>
  </div>
}

function StatusBar({ playing }: { playing: boolean }) {
  return <div className="status-bar">
    <nav aria-label="Quick access">
      <a className="project-shortcut" href="#projects"><FolderOpen/>Projects</a>
      <a href={github} title="GitHub" aria-label="GitHub"><Github/></a>
      <a href={linkedin} title="LinkedIn" aria-label="LinkedIn"><Linkedin/></a>
      <a href="#contact" title="Contact" aria-label="Contact"><Mail/></a>
    </nav>
    {!playing && <CommandClock/>}
  </div>
}

type BriefingProps = {playing: boolean; selectSkill: (index: number) => void}

export default function Briefing({playing, selectSkill}: BriefingProps) {
  return <section id="briefing" className={playing ? 'standby' : 'acquiring'} aria-label="Personnel briefing">
    <div className="subject-visual">
      <Portrait/>
      <IntelligenceRail/>
    </div>
    <PersonnelFile selectSkill={selectSkill}/>
    <StatusBar playing={playing}/>
  </section>
}
