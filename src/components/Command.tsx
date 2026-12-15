import { useEffect, useRef, useState } from 'react'
import { Menu, RotateCcw, Volume2, VolumeX, X } from 'lucide-react'
import { modules, number } from '../data'

type AudioControl = { sound: AudioContext | null; toggleSound: () => void }

export function SoundButton({ sound, toggleSound }: AudioControl) {
  if (typeof AudioContext === 'undefined') return null
  return <button aria-pressed={!!sound} title="Interface audio" aria-label="Interface audio" onClick={toggleSound}>
    {sound ? <Volume2 size={18}/> : <VolumeX size={18}/>}
  </button>
}

export default function Command({ replay, sound, toggleSound, playing }: AudioControl & { replay: () => void; playing: boolean }) {
  const menu = useRef<HTMLDialogElement>(null)
  const bar = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const headings = modules.map(([id]) => document.getElementById(id))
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
      const passed = headings.filter(element => element && element.getBoundingClientRect().top <= top + 24)
      setActive(Math.max(0, passed.length - 1))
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
        <span className="label module"><span>SS-001</span> / {number(active)} &nbsp;{modules[active][1]}</span>
      </div>
      <div className="tools row">
        <SoundButton sound={sound} toggleSound={toggleSound}/>
        <button onClick={replay} title="Replay briefing" aria-label="Replay briefing"><RotateCcw size={17}/></button>
        <button className="menu" aria-label="Navigation index" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}><Menu size={19}/><span>Index</span></button>
      </div>
    </div>
    <dialog ref={menu} className="index" aria-label="Operational index">
      <div className="between row"><span className="label">Operational index</span><button aria-label="Close index" className="square" onClick={() => menu.current?.close()}><X/></button></div>
      <nav aria-label="Portfolio">{modules.map(([id,name,label],index) =>
        <a key={id} aria-current={active===index ? 'location' : undefined} href={'#'+id} onClick={() => menu.current?.close()}><span>{number(index)}</span>{name}<small>{label}</small></a>)}</nav>
    </dialog>
  </header>
}
