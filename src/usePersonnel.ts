import { useEffect, useState } from 'react'
import { dossier, istDay, type Personnel } from '../shared/identity'

function nextMidnight(day: string) {
  return Date.parse(day+'T00:00:00+05:30') + 86_400_000
}

export function usePersonnel() {
  const [identity,setIdentity] = useState(() => dossier(istDay(new Date())))

  useEffect(() => {
    let timer: number
    let pending: AbortController | undefined
    let clockOffset = 0
    let currentDay = ''
    let retryDelay = 60_000

    function schedule(delay: number) {
      window.clearTimeout(timer)
      if (!document.hidden) timer = window.setTimeout(refresh,Math.max(0,delay))
    }

    async function refresh() {
      if (pending || document.hidden) return
      const started = Date.now()
      const day = istDay(new Date(started+clockOffset))
      if (day===currentDay) {
        schedule(nextMidnight(day)-started-clockOffset)
        return
      }
      const request = new AbortController()
      pending = request
      const timeout = window.setTimeout(() => request.abort(), 10_000)
      try {
        const response = await fetch('/api/identity',{cache:'no-store',signal:request.signal})
        if (!response.ok) throw Error()
        const result: Personnel = await response.json()
        if (pending!==request) return
        const timestamp = Date.parse(response.headers.get('Date') ?? '')
        const received = Date.now()
        const skew = timestamp-received
        if (Number.isFinite(timestamp) && Math.abs(skew)>received-started+1000) clockOffset = skew
        const serverDay = Number.isFinite(timestamp) ? istDay(new Date(timestamp)) : day
        const remaining = nextMidnight(serverDay)-received-clockOffset
        if (remaining<=0) {
          schedule(0)
          return
        }
        if (result.operationId!==result.subjectId || result.dossierRevision!==dossier(serverDay).dossierRevision) throw Error()
        if (result.subjectId!==null && !/^SS-\d{3}$/.test(result.subjectId)) throw Error()
        setIdentity(result)
        currentDay = serverDay
        retryDelay = 60_000
        schedule(remaining)
      } catch {
        if (pending!==request) return
        const now = Date.now()+clockOffset
        const today = istDay(new Date(now))
        setIdentity(dossier(today))
        schedule(Math.min(retryDelay,nextMidnight(today)-now))
        retryDelay = Math.min(retryDelay*2,3_600_000)
      } finally {
        window.clearTimeout(timeout)
        if (pending===request) pending = undefined
      }
    }

    function resume() {
      window.clearTimeout(timer)
      if (!document.hidden) void refresh()
    }
    timer = window.setTimeout(refresh,0)
    document.addEventListener('visibilitychange',resume)
    window.addEventListener('pageshow',resume)
    window.addEventListener('online',resume)
    return () => {
      window.clearTimeout(timer)
      pending?.abort()
      pending = undefined
      document.removeEventListener('visibilitychange',resume)
      window.removeEventListener('pageshow',resume)
      window.removeEventListener('online',resume)
    }
  }, [])

  return identity
}
