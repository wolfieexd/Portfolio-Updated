import Command from './components/Command'
import Briefing from './components/Briefing'
import { useCallback, useEffect, useState } from 'react'
import Sequence from './components/Sequence'
import { flushSync } from 'react-dom'
import { Assessment, Capabilities } from './components/Archive'
import { Archive } from './components/ProjectBriefing'
import Records from './components/Records'
import Contact from './components/Contact'
import { useOperationLabel } from './Personnel'
import './records.css'

function scrollToProject() {
  const compact = matchMedia('(max-width:740px)').matches
  const target = document.querySelector<HTMLElement>(compact ? '.operation' : '#projects')
  target?.scrollIntoView()
  document.querySelector<HTMLElement>(compact ? '.operation' : '.operations a[aria-current]')?.focus({preventScroll:true})
}

const introKey = 'portfolio.intro'

function shouldPlay() {
  try {
    return !location.hash && !sessionStorage.getItem(introKey) && !matchMedia('(prefers-reduced-motion: reduce)').matches
  } catch {
    return false
  }
}

export default function App() {
  const operation = useOperationLabel()
  useEffect(() => {
    const title = document.title
    document.title = title+' • '+operation
    return () => { document.title = title }
  }, [operation])
  const [playing, setPlaying] = useState(shouldPlay)
  const [revealed, setRevealed] = useState(false)
  const [sound, setSound] = useState<AudioContext | null>(null)
  useEffect(() => {
    if (!playing) return
    try { sessionStorage.setItem(introKey,'seen') } catch { setPlaying(false) }
  }, [playing])
  const reveal = useCallback(() => setRevealed(true), [])
  const finish = useCallback(() => {
    setPlaying(false)
    setRevealed(false)
  }, [])
  function replay() {
    if (location.hash) location.hash = 'briefing'
    window.scrollTo(0,0)
    setPlaying(true)
  }
  function toggleSound() {
    if (sound) return setSound(null)
    const context = new AudioContext()
    void context.resume().catch(() => setSound(current => current === context ? null : current))
    setSound(context)
  }
  useEffect(() => () => { void sound?.close() }, [sound])
  const [hash, setHash] = useState(location.hash)
  const [skill, selectSkill] = useState(0)
  useEffect(() => {
    function navigate(event?: HashChangeEvent) {
      const destination = location.hash
      const id = destination.slice(1).split('/')[0]
      const update = () => {
        if (destination !== location.hash) return
        if (event) flushSync(() => setHash(destination))
        if (destination.startsWith('#projects/')) scrollToProject()
        else if (id==='education') document.querySelector('.qualifications')?.scrollIntoView()
        else document.getElementById(id)?.scrollIntoView()
      }
      update()
    }
    navigate()
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])
  function revisitProject(event: React.MouseEvent<HTMLElement>) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#projects/"]')
    if (link && link.hash === location.hash) {
      event.preventDefault()
      scrollToProject()
    }
  }
  return <>
    {playing && <Sequence finish={finish} reveal={reveal} sound={sound} toggleSound={toggleSound}/>}
    <a className="skip action" href="#main">Skip to content</a>
    <Command replay={replay} playing={playing} sound={sound} toggleSound={toggleSound} revisit={revisitProject}/>
    <main id="main" tabIndex={-1} onClick={revisitProject}>
      <Briefing playing={playing && !revealed} selectSkill={selectSkill}/>
      <Assessment/>
      <Capabilities selection={skill} select={selectSkill}/>
      <Archive hash={hash}/>
      <Records/>
      <Contact/>
    </main>
    <footer className="shell between row">
      <div>
        <span>{operation} · Sujan S · No government affiliation</span>
        <p id="imagery">Satellite imagery: <a href="https://cloudless.eox.at/" target="_blank" rel="noreferrer">EOX IT Services GmbH</a> · Modified Copernicus Sentinel data 2016 · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a></p>
      </div>
      <a className="label" href="#briefing">Back to top ↑</a>
    </footer>
  </>
}
