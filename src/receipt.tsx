import { createRoot } from 'react-dom/client'
import { PersonnelProvider, SubjectId } from './Personnel'

createRoot(document.getElementById('subject-id')!).render(
  <PersonnelProvider><SubjectId/></PersonnelProvider>,
)
