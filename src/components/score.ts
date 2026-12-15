import { cues } from './atlas'

export function playScore(context: AudioContext, started: number) {
  let stop: (() => void) | undefined
  function sync() {
    if (context.state === 'running') {
      stop ??= schedule(context,performance.now()-started)
    } else {
      stop?.()
      stop = undefined
    }
  }
  sync()
  context.addEventListener('statechange',sync)
  return () => {
    context.removeEventListener('statechange',sync)
    stop?.()
  }
}

function schedule(context: AudioContext, elapsed: number) {
  const remaining = (cues.end-elapsed)/1000
  if (remaining < .12) return
  const output = context.createGain()
  output.connect(context.destination)
  const sources: AudioScheduledSourceNode[] = []
  const now = context.currentTime
  let noise: AudioBuffer | undefined

  function cue(time: number, length: number, from: number, to: number, volume: number, radio = false) {
    const offset = (time-elapsed)/1000
    const start = now+Math.max(0,offset)
    const end = now+Math.min(offset+length,remaining)
    if (end-start < .06) return
    const progress = Math.max(0,-offset/length)
    const peak = radio ? .45 : .12
    const amplitude = volume*Math.pow(.00001/volume,Math.max(0,progress-peak)/(1-peak))
    const gain = context.createGain()
    gain.gain.setValueAtTime(0,start)
    gain.gain.linearRampToValueAtTime(amplitude,start+Math.max(.015,(peak-progress)*length))
    gain.gain.exponentialRampToValueAtTime(.00001,end)
    gain.connect(output)
    let source: AudioScheduledSourceNode
    let node: OscillatorNode | BiquadFilterNode
    if (radio) {
      if (!noise) {
        noise = context.createBuffer(1,context.sampleRate,context.sampleRate)
        const samples = noise.getChannelData(0)
        for (let index=0; index<samples.length; index++) samples[index] = Math.random()*2-1
      }
      const loop = context.createBufferSource()
      loop.buffer = noise
      loop.loop = true
      node = context.createBiquadFilter()
      node.type = 'bandpass'
      node.Q.value = 2
      loop.connect(node)
      source = loop
    } else {
      node = context.createOscillator()
      source = node
    }
    node.frequency.setValueAtTime(from*Math.pow(to/from,progress),start)
    node.frequency.exponentialRampToValueAtTime(to,end)
    node.connect(gain)
    source.start(start)
    source.stop(end)
    sources.push(source)
  }
  cue(0,.23,490,670,.035)
  cue(0,cues.end/1000,62,43,.084)
  cue(0,.38,1300,470,.065,true)
  cue(cues.globe,1.4,90,640,.18,true)
  cue(cues.map-420,.95,121,49,.11)
  cue(cues.region-320,1.05,310,840,.095,true)
  cue(cues.city-100,1.05,960,155,.085,true)
  cue(cues.lock,.23,793,793,.042)
  cue(cues.file-300,.95,190,1360,.13,true)
  cue(cues.file,.99,129,46,.12)
  cue(cues.file+720,.33,595,595,.03)
  cue(cues.file+830,.39,895,895,.022)
  return () => {
    const end = context.currentTime
    if (context.state === 'running') {
      output.gain.setTargetAtTime(0,end,.003)
    } else {
      output.disconnect()
    }
    sources.forEach(source => source.stop(end+.018))
  }
}
