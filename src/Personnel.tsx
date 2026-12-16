import { createContext, useContext, type ReactNode } from 'react'
import type { Personnel } from '../shared/identity'
import { usePersonnel } from './usePersonnel'

const PersonnelContext = createContext<Personnel | null>(null)

export function PersonnelProvider({children}: {children: ReactNode}) {
  const identity = usePersonnel()
  return <PersonnelContext.Provider value={identity}>{children}</PersonnelContext.Provider>
}

export function useIdentity() {
  const identity = useContext(PersonnelContext)
  if (!identity) throw new Error('PersonnelProvider is required')
  return identity
}

export function SubjectId() {
  return useIdentity().subjectId ?? 'SS-—'
}

export function useOperationLabel() {
  const { operationId } = useIdentity()
  return operationId ? 'Operation '+operationId : 'Personnel briefing'
}
