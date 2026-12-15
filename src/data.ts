export const modules = [
  ['briefing', 'Personnel briefing', 'Overview'],
  ['profile', 'Subject assessment', 'Personnel intelligence'],
  ['skills', 'Technical capabilities', 'Skills'],
  ['projects', 'Operations archive', 'Projects'],
  ['experience', 'Service history', 'Experience'],
  ['education', 'Academic records', 'Education'],
  ['credentials', 'Credentials', 'Certifications'],
  ['honors', 'Honors & awards', 'Recognition'],
  ['resume', 'Professional résumé', 'Document'],
  ['contact', 'Communications', 'Contact'],
] as const

export const number = (index: number) => String(index + 1).padStart(2, '0')
export const github = 'https://github.com/wolfieexd'
export const linkedin = 'https://www.linkedin.com/in/sujan05'
export const email = 'sujans1411@gmail.com'
export const resume = '/Sujan-S.pdf'

export { projects } from './projects'

export const disciplines = [
  ['Software engineering', 'Python, Django, React, FastAPI', 0, 1],
  ['Artificial intelligence', 'PyTorch, Azure ML, semantic retrieval', 2, 2],
  ['Computer vision', 'OpenCV, NumPy, PyTorch', 1, 2],
  ['Cybersecurity', 'RBAC, key management, BB84 modeling', 0, 3],
  ['System design', 'API design, workflow orchestration, SQL', 2, 4],
] as const

export const skills = [
  { name: 'Programming Languages', tools: ['Python', 'SQL', 'JavaScript', 'TypeScript', 'C/C++', 'Bash'], project: 1 },
  { name: 'Web Engineering', tools: ['React', 'Django', 'FastAPI', 'Node.js', 'Tailwind CSS', 'Framer Motion'], project: 0 },
  { name: 'AI & Computer Vision', tools: ['NumPy', 'Pandas', 'PyTorch', 'OpenCV', 'YOLO', 'Azure ML', 'Prompt engineering'], project: 1 },
  { name: 'Cybersecurity', tools: ['RBAC', 'Secure key management', 'BB84 modeling'], project: 0 },
  { name: 'Data Systems', tools: ['PostgreSQL', 'MySQL', 'Redis', 'SQLite'], project: 2 },
  { name: 'Cloud & Tools', tools: ['AWS', 'Docker', 'Linux/UNIX', 'GitHub', 'Vercel', 'Railway', 'Streamlit', 'GitHub Pages'], project: null },
] as const

export const internships = [
  {
    company: 'Hovernest Pvt Ltd', tab: 'Hovernest', role: 'R&D Intern',
    period: 'February – July 2026', discipline: 'Drone research',
    summary: 'Evaluated drone designs and documented test results to help the team decide which concepts to develop further.',
  },
  {
    company: 'Larsen & Toubro Construction', tab: 'Larsen & Toubro', role: 'Project Intern',
    period: 'June – July 2025', discipline: 'Workflow automation',
    summary: 'Built 5+ workflows with Power Automate and Microsoft Copilot Studio, automated 20+ SQL query scenarios and added role-based access controls.',
  },
  {
    company: 'Edunet Foundation & Microsoft', tab: 'Edunet & Microsoft', role: 'AI Intern',
    period: 'May – June 2025', discipline: 'Azure machine learning',
    summary: 'Tested three Azure ML workflows, from data preparation and model training to deployment. Helped configure APIs for two cloud applications.',
  },
] as const

export const awards = [
  ['2025', 'Smart India Hackathon', 'ISRO finalist with QuteMail'],
  ['2023', 'SRMJEEE merit scholarship', '25% tuition scholarship · Rank 1,527 of 200,000+ candidates'],
  ['2023', 'JEE Main', '95.25 percentile'],
  ['2019 & 2020', 'UCO gold medal', 'National recognition for computer aptitude'],
]
