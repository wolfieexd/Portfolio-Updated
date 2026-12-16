import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ChevronsRight } from 'lucide-react'
import { SoundButton } from './Command'
import CommandClock from './CommandClock'
import { atlasCenter, createAtlas, cues } from './atlas'
import { playScore } from './score'
import { SubjectId, useOperationLabel } from '../Personnel'
import './sequence.css'

const phases = [
  [0, 'Opening briefing'],
  [cues.orbit, 'Geographic archive', 'Indian subcontinent'],
  [cues.region, 'Southern India', 'Tamil Nadu'],
  [cues.city, 'Location', 'Chennai, India'],
  [cues.file, 'Personnel file', 'Sujan S'],
  [cues.briefing, 'Subject briefing', 'Sujan S'],
] as const

type Props = {
  finish: () => void
  reveal: () => void
  sound: AudioContext | null
  toggleSound: () => void
}

function dockMap(canvas: HTMLCanvasElement) {
  const target = document.querySelector('#briefing .geo')
  const panel = target?.getBoundingClientRect()
  const lock = target?.querySelector('.lock')?.getBoundingClientRect()
  const {clientWidth: width, clientHeight: height} = canvas
  if (!panel?.width || !panel.height || !lock || !width || !height) return
  const targetX = lock.left + lock.width/2
  const targetY = lock.top + lock.height/2
  if (targetY >= innerHeight || targetY <= 0) return
  const [centerX,centerY] = atlasCenter(width,height)
  const scale = Math.max(
    (targetX-panel.left)/centerX, (panel.right-targetX)/(width-centerX),
    (targetY-panel.top)/centerY, (panel.bottom-targetY)/(height-centerY),
  )
  const left = targetX-centerX*scale
  const top = targetY-centerY*scale
  const offsetX = left-width*(1-scale)/2
  const offsetY = top-height*(1-scale)/2
  const crop = [panel.top-top, left+width*scale-panel.right, top+height*scale-panel.bottom, panel.left-left]
  canvas.style.setProperty('--fade-delay', '.44s')
  canvas.style.setProperty('--destination', 'translate('+offsetX+'px,'+offsetY+'px) scale('+scale+')')
  canvas.style.setProperty('--crop', 'inset('+crop.map(value => Math.max(0,value/scale)+'px').join(' ')+')')
}

export default function Sequence({ finish, reveal, sound, toggleSound }: Props) {
  const operation = useOperationLabel()
  const modal = useRef<HTMLDialogElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const start = useRef<number | null>(null)
  const [step, setStep] = useState(0)

  useLayoutEffect(() => {
    const element = modal.current!
    const surface = canvas.current!
    if (!element.showModal) return finish()
    element.showModal()
    const skip = element.querySelector<HTMLButtonElement>('.action')
    skip?.focus({preventScroll:true})
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const atlas = reduced.matches ? undefined : createAtlas(surface)
    let current = 0
    let frame = 0
    const started = performance.now()
    start.current = atlas ? started : null
    function tick(now: number) {
      const elapsed = Math.max(0, now-started)
      if (elapsed >= cues.end) return finish()
      const next = phases.reduce((active,[time],index) => elapsed >= time ? index : active, current)
      if (next !== current) {
        if (next >= 4 && current < 4) {
          if (element.querySelector('.atlas-credit:focus-within')) skip?.focus({preventScroll:true})
          dockMap(surface)
          atlas?.dispose()
          reveal()
        }
        current = next
        setStep(next)
      }
      if (current < 4) {
        atlas?.draw(elapsed)
        frame = requestAnimationFrame(tick)
      }
    }
    const settle = window.setTimeout(() => {
      if (current === 4) setStep(5)
    }, cues.briefing)
    if (atlas) {
      frame = requestAnimationFrame(tick)
    } else {
      setStep(5)
      reveal()
    }
    const safety = window.setTimeout(finish, atlas ? cues.end : cues.end-cues.file)
    reduced.addEventListener('change',finish)
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(settle)
      window.clearTimeout(safety)
      reduced.removeEventListener('change',finish)
      atlas?.dispose()
      element.close()
    }
  }, [finish,reveal])

  useEffect(() => {
    if (sound && start.current !== null) return playScore(sound, start.current)
  }, [sound])

  return <dialog className={'sequence phase-'+step} ref={modal} onCancel={finish}
    aria-label={operation+' introduction'} aria-describedby="sequence-description">
    <span id="sequence-description" hidden>From orbit to Chennai, India. Personnel file for Sujan S.</span>
    <div className="atlas-stage" aria-hidden="true">
      <canvas ref={canvas}/>
      <div className="atlas-shade"/>
    </div>
    <div className="row between sequence-top">
      <span className="brand row"><img src="/favicon.svg" width="30" height="30" alt=""/>Joint Intelligence Command</span>
      <span className="module label">{step < 4 ? operation : <>Subject ID <SubjectId/></>}</span>
      {step < 4 && <CommandClock/>}
      <div className="tools row">
        <SoundButton sound={sound} toggleSound={toggleSound}/>
        <button className="action" onClick={finish}>Skip briefing <ChevronsRight size={17}/></button>
      </div>
    </div>
    {step === 0 && <div className="signal">
      <svg viewBox="0 0 300 48" aria-hidden="true">
        <path d="M0 24H112M188 24H300M130 37L143 11M144 37L157 11M158 37L171 11" pathLength="1"/>
      </svg>
      <h2>{operation}</h2>
      <p className="label">Sujan S · Software developer</p>
    </div>}
    {step > 0 && step < 4 && <div key={step} className="atlas-caption">
      <div className="label">{phases[step][1]}</div>
      <h2>{phases[step][2]}</h2>
      {step === 3 && <div className="label">13.0827° N / 80.2707° E</div>}
    </div>}
    {step < 5 && <div className="atlas-credit">
      <a href="https://cloudless.eox.at/" target="_blank" rel="noreferrer">EOxCloudless</a> by EOX IT Services GmbH
      {' · '}Contains modified Copernicus Sentinel data 2016
      {' · '}<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>
      {' · '}Natural Earth
    </div>}
  </dialog>
}
