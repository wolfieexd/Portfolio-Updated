import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type MouseEvent as ReactMouseEvent } from 'react'
import { Menu, RotateCcw, Search, Volume2, VolumeX, X } from 'lucide-react'
import { github, linkedin, modules, number, projects, resume } from '../data'
import { SubjectId } from '../Personnel'

type AudioControl = { sound: AudioContext | null; toggleSound: () => void }

export function SoundButton({ sound, toggleSound }: AudioControl) {
  if (typeof AudioContext === 'undefined') return null
  return <button aria-pressed={!!sound} title="Interface audio" aria-label="Interface audio" onClick={toggleSound}>
    {sound ? <Volume2 size={18}/> : <VolumeX size={18}/>}
  </button>
}

type CommandProps = AudioControl & {
  replay: () => void
  playing: boolean
  revisit: (event:ReactMouseEvent<HTMLElement>) => void
}

type Entry = {href:string; name:string; label:string; code:string; download?:boolean; external?:boolean}
const commands: Entry[] = [
  ...modules.map(([id,name,label],index) => ({href:'#'+id, name, label, code:number(index)})),
  ...projects.map(({id,title,operation}) => ({href:'#projects/'+id,name:title,label:'Project',code:'OP.'+operation})),
  {href:resume,name:'View résumé',label:'PDF',code:'↗',external:true},
  {href:resume,name:'Download résumé',label:'PDF',code:'↓',download:true},
  {href:github,name:'GitHub',label:'Profile',code:'↗',external:true},
  {href:linkedin,name:'LinkedIn',label:'Profile',code:'↗',external:true},
]

const normalize = (value:string) => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')

export default function Command({ replay, sound, toggleSound, playing, revisit }: CommandProps) {
  const menu = useRef<HTMLDialogElement>(null)
  const search = useRef<HTMLInputElement>(null)
  const bar = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const [query,setQuery] = useState('')
  const filter = normalize(query.trim())
  const results = filter ? commands.filter(item => normalize(item.name+' '+item.label+' '+item.code).includes(filter)) : commands

  function openIndex() {
    menu.current?.showModal()
    menu.current?.scrollTo(0,0)
    if (matchMedia('(pointer:fine)').matches) search.current?.focus()
  }

  useEffect(() => {
    function shortcut(event:KeyboardEvent) {
      if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase()!=='k' || event.altKey || event.shiftKey || event.repeat) return
      if (document.querySelector('dialog[open]:not(.index)') || (event.target as Element).closest('input:not(.index input),textarea,[contenteditable]')) return
      event.preventDefault()
      if (menu.current?.open) menu.current.close()
      else {
        openIndex()
        search.current?.focus()
      }
    }
    document.addEventListener('keydown', shortcut)
    return () => document.removeEventListener('keydown', shortcut)
  }, [])

  function navigate(event:ReactKeyboardEvent<HTMLDialogElement>) {
    if (event.nativeEvent.isComposing) return
    if (event.key==='Escape') {
      event.preventDefault()
      menu.current?.close()
      return
    }
    const items = Array.from(event.currentTarget.querySelectorAll<HTMLAnchorElement>('nav a'))
    if (!items.length) return
    const index = items.indexOf(event.target as HTMLAnchorElement)
    if (event.key==='Enter' && event.target===search.current) {
      event.preventDefault()
      items[0].click()
    } else if (event.key==='ArrowDown' || event.key==='ArrowUp') {
      event.preventDefault()
      if (index===0 && event.key==='ArrowUp') search.current?.focus()
      else {
        const next = event.key==='ArrowDown' ? (index+1)%items.length : index<0 ? items.length-1 : index-1
        items[next].focus()
      }
    }
  }

  useEffect(() => {
    const headings = modules.map(([id]) => id==='education' ? document.querySelector('.qualifications') : document.getElementById(id))
    function update() {
      const top = bar.current?.offsetHeight ?? 0
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      if (atEnd) {
        const destination = location.hash.slice(1).split('/')[0]
        const requested = modules.findIndex(([id]) => id === destination)
        const target = headings[requested]
        setActive(target && target.getBoundingClientRect().top >= top - 2 ? requested : modules.length - 1)
        return
      }
      const positions = headings.map(element=>element?.getBoundingClientRect().top ?? Infinity)
      const requested = modules.findIndex(([id]) => '#'+id===location.hash)
      const current = positions.reduce((last,position,index)=>position<=top+24 ? index : last,0)
      if (positions[current]===positions[requested]) setActive(requested)
      else if (positions[current]===positions[current-1]) setActive(current-1)
      else setActive(current)
    }
    update()
    window.addEventListener('scroll', update)
    window.addEventListener('resize', update)
    window.addEventListener('hashchange', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      window.removeEventListener('hashchange', update)
    }
  }, [])

  useEffect(() => {
    if (!sound || playing) return
    const context = sound
    function tone(event?: MouseEvent) {
      if (event && !(event.target as Element).closest('button,a')) return
      const oscillator = context.createOscillator()
      const gain = context.createGain()
      oscillator.frequency.value = 690
      gain.gain.setValueAtTime(.045, context.currentTime)
      gain.gain.exponentialRampToValueAtTime(.0001, context.currentTime + .09)
      oscillator.connect(gain).connect(context.destination)
      oscillator.start()
      oscillator.stop(context.currentTime + .1)
    }
    document.addEventListener('click', tone)
    return () => {
      document.removeEventListener('click', tone)
    }
  }, [sound, playing])

  return <header ref={bar}>
    <div className="shell row">
      <div className="row">
        <a className="brand row" href="#briefing"><img src="/favicon.svg" width="30" height="30" alt=""/><span>Joint&nbsp;Intelligence Command</span></a>
        <span className="label module"><span title="Subject ID"><SubjectId/></span> / {number(active)} &nbsp;{modules[active][1]}</span>
      </div>
      <div className="tools row">
        <SoundButton sound={sound} toggleSound={toggleSound}/>
        <button onClick={replay} title="Replay briefing" aria-label="Replay briefing"><RotateCcw size={17}/></button>
        <button className="menu" aria-keyshortcuts="Control+k Meta+k" aria-haspopup="dialog" onClick={openIndex}>
          <Menu size={19} aria-hidden="true"/><span>Index</span>
          <kbd>{/Mac|iPhone|iPad/.test(navigator.platform) ? '⌘ K' : 'Ctrl K'}</kbd>
        </button>
      </div>
    </div>
    <dialog ref={menu} className="index" aria-label="Operational index" onKeyDown={navigate} onClose={()=>setQuery('')}>
      <div className="row">
        <Search size={18} aria-hidden="true"/>
        <input ref={search} type="search" value={query} onChange={event=>setQuery(event.target.value)}
          placeholder="Search portfolio" aria-label="Search portfolio sections, projects or links"/>
        <button aria-label="Close index" className="square" autoFocus onClick={() => menu.current?.close()}><X/></button>
      </div>
      <nav aria-label="Portfolio">{results.map(({href,name,label,code,download,external}) =>
        <a key={href+name} aria-current={href==='#'+modules[active][0] ? 'location' : undefined} href={href}
          download={download} target={external ? '_blank' : undefined} rel="noreferrer"
          onClick={event => {
            menu.current?.close()
            revisit(event)
          }}><span>{code}</span>{name}<small>{label}</small></a>)}</nav>
      {!results.length && <p role="status">No matches. Try a project name or “résumé”.</p>}
    </dialog>
  </header>
}
