import { useRef, useState, type KeyboardEvent } from 'react'
import { useInView } from 'framer-motion'
import { ArrowUpRight, Check, ChevronDown, Cloud, Database, KeyRound, LockKeyhole, MessageSquareCode, ScanEye, UsersRound } from 'lucide-react'
import { number, projects, skills } from '../data'
import Module from './Module'
import { CapabilitySymbol } from './Signals'
import TechnicalCore from './TechnicalCore'
import './loadout.css'

const marks: Record<string,string> = {
  Bash:'gnubash', 'Node.js':'nodedotjs', 'Framer Motion':'framer',
  AWS:'amazonwebservices', 'Linux/UNIX':'linux',
}
const symbols = {
  SQL:Database, YOLO:ScanEye, 'Azure ML':Cloud, 'Prompt engineering':MessageSquareCode,
  RBAC:UsersRound, 'Secure key management':KeyRound, 'BB84 modeling':LockKeyhole,
}

function ToolMark({tool}: {tool:string}) {
  if (tool==='C/C++') return <span className="paired-mark"><ToolMark tool="C"/><ToolMark tool="cplusplus"/></span>
  const Icon = symbols[tool as keyof typeof symbols]
  if (Icon) return <Icon aria-hidden="true" strokeWidth={1.6}/>
  const slug = marks[tool] ?? tool.toLowerCase().replace(/ /g,'')
  return <span className="tool-mark" aria-hidden="true" style={{maskImage:'url(/marks/'+slug+'.svg)'}}/>
}

function NodeIcon({index}: {index:number}) {
  if (index === 1) return <svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 7H44V40H4ZM4 16H44M9 11.5H12M15 11.5H18M18 22L12 28L18 34M30 22L36 28L30 34M26 21L22 35"/>
  </svg>
  if (index === 4) return <svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
    <ellipse cx="24" cy="10" rx="17" ry="6"/>
    <path d="M7 10V37a17 6 0 0 0 34 0V10M7 19a17 6 0 0 0 34 0M7 28a17 6 0 0 0 34 0"/>
  </svg>
  if (index === 5) return <svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M15 31H11A9 9 0 0 1 11 13A13 13 0 0 1 36 17A7 7 0 1 1 37 31H33M24 24V43M17 31L24 24L31 31M7 39H17M31 39H41"/>
  </svg>
  return <CapabilitySymbol index={index}/>
}

function Network({selection,select}: {selection:number; select:(index:number)=>void}) {
  const network = useRef<HTMLDivElement>(null)
  const revealed = useInView(network, {once:true, amount:.2})
  const [hovered, hover] = useState<number|null>(null)
  function move(event: KeyboardEvent<HTMLDivElement>) {
    const offset: Record<string,number> = {ArrowDown:1,ArrowUp:-1,ArrowLeft:3,ArrowRight:3}
    if (!offset[event.key] && event.key!=='Home' && event.key!=='End') return
    event.preventDefault()
    const nodes = network.current!.querySelectorAll('button')
    const current = Array.from(nodes).indexOf(event.target as HTMLButtonElement)
    let target = (current+offset[event.key])%skills.length
    if (event.key==='Home') target = 0
    else if (event.key==='End') target = skills.length-1
    else if (event.key==='ArrowDown' || event.key==='ArrowUp') {
      target = current-current%3+(current%3+offset[event.key]+3)%3
    }
    nodes[target].focus()
    select(target)
  }
  return <div ref={network} onKeyDown={move} className={'loadout'+(revealed?' assembled':'')} role="toolbar" aria-label="Choose a discipline with the arrow keys">
    <div className="processor" aria-hidden="true">
      {revealed && <TechnicalCore active={selection} hovered={hovered}/>}
    </div>
    <svg className="bus" viewBox="0 0 24 300" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <path d="M12 0V250M0 50H24M0 150H24M0 250H24" stroke="var(--line)"/>
      <path key={selection} pathLength="1" d={'M12 0V'+(50+selection%3*100)+'H'+(selection<3?0:24)} stroke="var(--hud)" strokeWidth="2"/>
    </svg>
    {skills.map(({name},index)=>
      <button key={name} className="socket" tabIndex={index===selection?0:-1} aria-pressed={index===selection} aria-controls="technical-detail"
        onClick={()=>select(index)} onPointerEnter={()=>hover(index)} onPointerLeave={()=>hover(null)}
        onFocus={()=>hover(index)} onBlur={()=>hover(null)}>
        <NodeIcon index={index}/>
        <span><small>{number(index)} {index===selection && <Check size={13} aria-hidden="true"/>}</small>{name}</span>
      </button>)}
  </div>
}

export function Capabilities({selection,select}: {selection:number; select:(index:number)=>void}) {
  const {name,tools,project} = skills[selection]
  const related = project===null ? null : projects[project]
  return <Module index={2}>
    <Network selection={selection} select={select}/>
    <section className="inspection-strip" id="technical-detail" aria-live="polite" aria-atomic="true">
      <div>
        <h3>{name}</h3>
        <a href={related?'#projects/'+related.id:'#experience'}>
          {related ? related.title : 'Service history'} <ArrowUpRight size={15}/>
        </a>
      </div>
      <ul key={name}>
        {tools.map((tool,index)=><li key={tool} style={{animationDelay:index*26+'ms'}}><ToolMark tool={tool}/>{tool}</li>)}
      </ul>
    </section>
    <details className="skill-index">
      <summary>All technologies <ChevronDown size={16}/></summary>
      <dl>{skills.map(skill=><div key={skill.name}><dt>{skill.name}</dt><dd>{skill.tools.join(' · ')}</dd></div>)}</dl>
    </details>
  </Module>
}
