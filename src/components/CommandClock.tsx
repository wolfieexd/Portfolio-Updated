import { useEffect, useState } from 'react'

const chennaiTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata',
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
      timer = window.setTimeout(tick, 1000 - current.getMilliseconds())
    }
    tick()
    return () => window.clearTimeout(timer)
  }, [])

  const utc = now.toISOString()
  return <time className="command-clock" dateTime={utc}>
    <span>UTC {utc.slice(11,19)}Z | </span>IST {chennaiTime.format(now)}
  </time>
}
