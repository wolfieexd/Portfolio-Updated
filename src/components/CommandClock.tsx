import { useEffect, useState } from 'react'
import { timeZone } from '../../shared/identity'

const chennaiTime = new Intl.DateTimeFormat('en-GB', {
  timeZone,
  hourCycle: 'h23',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
})

export default function CommandClock() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    let timer: number
    function tick() {
      const current = new Date()
      setNow(current)
      if (!document.hidden) timer = window.setTimeout(tick, 1000 - current.getMilliseconds())
    }
    function sync() {
      window.clearTimeout(timer)
      tick()
    }
    tick()
    document.addEventListener('visibilitychange', sync)
    return () => {
      document.removeEventListener('visibilitychange', sync)
      window.clearTimeout(timer)
    }
  }, [])

  const utc = now.toISOString()
  return <time className="command-clock" dateTime={utc}>
    <span>UTC {utc.slice(11,19)}Z | </span>IST {chennaiTime.format(now)}
  </time>
}
