import { useRef, type ReactNode } from 'react'
import { useInView } from 'framer-motion'
import { modules, number } from '../data'

export default function Module({ index, children }: { index: number; children: ReactNode }) {
  const [id, title, plain] = modules[index]
  const section = useRef<HTMLElement>(null)
  const entered = useInView(section,{once:true, margin:'0px 0px -5% 0px'})
  return <section ref={section} className={entered ? 'record entered' : 'record'} id={id} aria-labelledby={id+'-title'}>
    <div className="shell">
      <div className="module-heading">
        <div className="row label">{plain} / {number(index)}</div>
        <h2 id={id+'-title'}>{title}</h2>
      </div>
      <div className="record-content">{children}</div>
    </div>
  </section>
}
