export type Evidence = {
  src: string
  full?: string
  caption: string
  alt: string
}

export type ProjectRecord = {
  id: string
  operation: string
  title: string
  category: string
  repo: string
  description: string
  workflow: [string, string, string]
  technologies: string[]
  evidence: [Evidence, ...Evidence[]]
  documents?: { title: string; path: string }[]
  liveUrl?: string
  accessNote?: string
  verificationStatus: 'verified'
}

type Draft = Pick<ProjectRecord, 'title' | 'repo'> & { verificationStatus: 'draft' }

const records: (ProjectRecord | Draft)[] = [
  {
    id: 'qutemail', operation: '01', title: 'QuteMail', category: 'Secure communications',
    repo: 'QuteMail', verificationStatus: 'verified',
    description: 'QuteMail pairs an email inbox with a separate key management service. Users can choose encryption while composing a message. The service models BB84 key exchange in software.',
    workflow: ['Compose email', 'Select encryption', 'SMTP delivery'],
    technologies: ['React', 'Django', 'Redis', 'IMAP', 'SMTP', 'BB84'],
    evidence: [{
      src: '/qutemail.webp', caption: 'QuteMail inbox',
      alt: 'Inbox controls and message list from the QuteMail desktop layout',
    }],
  },
  {
    id: 'target-recognition', operation: '02', title: 'AI-Powered Target Recognition System', category: 'Computer vision',
    repo: 'AI-powered-target-recognition-system', verificationStatus: 'verified',
    description: 'This desktop application displays object detections and alerts alongside live or recorded video. A local history lets users review previous sessions.',
    workflow: ['Video input', 'Object detection', 'Alerts & logs'],
    technologies: ['Python', 'YOLO', 'OpenCV', 'PyTorch', 'CustomTkinter', 'SQLite'],
    evidence: [{
      src: '/target-recognition.jpg', caption: 'Object detection result',
      alt: 'Video frame with a bounding box and confidence label',
    }],
    documents: [
      {title:'Project report · PDF', path:'blob/main/Documentations/AI-Powered%20Target%20Recognition%20System.pdf'},
      {title:'Presentations', path:'tree/main/Documentations'},
    ],
  },
  {
    id: 'sentineliq', operation: '03', title: 'SentinelIQ', category: 'Security automation',
    repo: 'SentinelIQ', verificationStatus: 'verified',
    description: 'SentinelIQ brings incident timelines, evidence and response guidance into one dashboard. Analysts can replay an investigation and find relevant playbooks in a local search index.',
    workflow: ['Incident replay', 'Agent analysis', 'Analyst review'],
    technologies: ['React', 'TypeScript', 'FastAPI', 'WebSockets', 'FAISS'],
    evidence: [
      {src:'/sentinel.webp', full:'/sentinel-home_dashboard.webp', caption:'SentinelIQ investigation dashboard', alt:'SentinelIQ incident choices, mission summary and investigation plan'},
      {src:'/sentinel-phishing.webp', caption:'Phishing investigation', alt:'Phishing timeline with a response decision panel'},
      {src:'/sentinel-ransomware.webp', caption:'Ransomware investigation', alt:'Ransomware investigation progress and event history'},
      {src:'/sentinel-insider.webp', caption:'Insider incident timeline', alt:'Insider incident timeline and agent updates'},
      {src:'/sentinel-knowledge.webp', caption:'Knowledge center', alt:'Playbook, policy and reference collections in the knowledge center'},
      {src:'/sentinel-war_room.webp', caption:'Analyst workspace', alt:'Investigation workspace with timeline, sources and analyst decisions'},
      {src:'/sentinel-settings.webp', caption:'Platform settings', alt:'Agent and compliance configuration panels'},
    ],
  },
  {
    id: 'cerberus', operation: '04', title: 'Project Cerberus', category: 'Storage security',
    repo: 'Project-Cerberus', verificationStatus: 'verified',
    accessNote: 'Source code is not publicly accessible.',
    description: 'Project Cerberus stores files in an encrypted vault on removable drives. A password unlocks the vault, and a local index keeps track of each file’s encrypted chunks.',
    workflow: ['File import', 'Chunk encryption', 'Indexed vault'],
    technologies: ['Python', 'PySide6', 'Argon2id', 'AES-256-GCM', 'SQLite'],
    evidence: [
      {src:'/cerberus-empty.png', caption:'Cerberus desktop · empty vault', alt:'FORTRESS-USB secure vault with a file list and import, export and delete controls'},
      {src:'/cerberus-dialog.png', caption:'Change master password', alt:'The desktop dialog for entering and confirming a new master password'},
      {src:'/cerberus-vault.svg', caption:'Cerberus vault architecture', alt:'PySide6 unlock and vault views connect to authentication, key management, audit logging and encrypted storage'},
    ],
  },
]

export const projects = records.filter((record): record is ProjectRecord => record.verificationStatus === 'verified')
