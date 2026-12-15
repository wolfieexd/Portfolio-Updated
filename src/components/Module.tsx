import type { ReactNode } from 'react'
import { modules, number } from '../data'

export default function Module({ index, children }: { index: number; children: ReactNode }) {
  const [id, title, plain] = modules[index]
  return <section className="record" id={id} aria-labelledby={id+'-title'}>
    <div className="shell">
      <div className="module-heading">
        <div className="row label">{plain} / {number(index)}</div>
        <h2 id={id+'-title'}>{title}</h2>
      </div>
      <div className="record-content">{children}</div>
    </div>
  </section>
}
