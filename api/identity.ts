import type { IncomingMessage, ServerResponse } from 'node:http'
import { dossier, istDay } from '../shared/identity.js'

export function deriveIdentity(now: Date, birthDate: string | undefined) {
  const today = istDay(now)
  if (!birthDate || !/^\d{4}-\d{2}-\d{2}$/.test(birthDate) || birthDate>today) return dossier(today)
  const parsed = new Date(birthDate+'T00:00:00Z')
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0,10)!==birthDate) return dossier(today)

  const birthdayPending = today.slice(5)<birthDate.slice(5)
  const age = Number(today.slice(0,4))-parsed.getUTCFullYear()-Number(birthdayPending)
  return dossier(today, 'SS-'+String(age).padStart(3,'0'))
}

export function serveIdentity(request: IncomingMessage, response: ServerResponse, birthDate?: string) {
  response.setHeader('Cache-Control','private, no-store')
  if (request.method!=='GET') {
    response.setHeader('Allow','GET')
    response.writeHead(405).end()
    return
  }
  const now = new Date()
  response.setHeader('Date',now.toUTCString())
  response.setHeader('Content-Type','application/json; charset=utf-8')
  response.end(JSON.stringify(deriveIdentity(now,birthDate)))
}

export default function handler(request: IncomingMessage, response: ServerResponse) {
  serveIdentity(request,response,process.env.PERSONNEL_BIRTH_DATE)
}
