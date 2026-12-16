export const recordEstablished = 2023
export const timeZone = 'Asia/Kolkata'

const calendar = new Intl.DateTimeFormat('en-CA', {
  timeZone, year:'numeric', month:'2-digit', day:'2-digit',
})

export function istDay(now: Date) {
  const parts = calendar.formatToParts(now)
  const part = (type: Intl.DateTimeFormatPartTypes) => parts.find(item => item.type===type)!.value
  return [part('year'),part('month'),part('day')].join('-')
}

export function dossier(day: string, subjectId: string | null = null) {
  const year = Number(day.slice(0,4))
  return {
    operationId: subjectId,
    subjectId,
    dossierRevision: 'REV.'+year,
    careerPhase: 'PHASE '+String(year-recordEstablished+1).padStart(2,'0'),
    recordEstablished,
    subjectStatus: 'ACTIVE',
  }
}

export type Personnel = ReturnType<typeof dossier>
