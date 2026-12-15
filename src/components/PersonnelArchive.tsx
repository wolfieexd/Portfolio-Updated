import { useRef, useState, type KeyboardEvent } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { internships, number } from '../data'
import AssignmentPlate from './AssignmentPlate'
import Module from './Module'
import './personnel.css'

export default function PersonnelArchive() {
  const [selection, select] = useState(0)
  const tabs = useRef<HTMLDivElement>(null)
  const record = internships[selection]
  const count = internships.length
  const previous = (selection+count-1)%count
  const next = (selection+1)%count

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    const keys: Record<string,number> = {ArrowLeft:previous,ArrowRight:next,Home:0,End:count-1}
    const target = keys[event.key]
    if (target===undefined) return
    event.preventDefault()
    select(target)
    tabs.current?.querySelectorAll('button')[target].focus()
  }

  return <Module index={4}>
    <div className="file-switcher">
      <div className="file-tabs" role="tablist" aria-label="Internship assignments" ref={tabs} onKeyDown={navigate}>
        {internships.map(({tab,company},index)=>
          <button key={company} role="tab" aria-selected={selection===index}
            aria-controls="assignment" id={'file-'+index} tabIndex={selection===index?0:-1}
            title={company} onClick={()=>select(index)}>
            <span>INT.{number(index)}</span> {tab}
          </button>
        )}
      </div>
      <div className="file-step">
        <button onClick={()=>select(previous)} aria-label="Previous assignment"><ArrowLeft size={17}/></button>
        <span>{number(selection)} / {number(count-1)}</span>
        <button onClick={()=>select(next)} aria-label="Next assignment"><ArrowRight size={17}/></button>
      </div>
    </div>
    <div id="assignment" role="tabpanel" aria-labelledby={'file-'+selection} tabIndex={0}>
      <div className="file-sheet">
        <figure key={record.company}>
          <AssignmentPlate index={selection}/>
          <figcaption>{record.discipline}</figcaption>
        </figure>
        <div className="file-pages" aria-live="polite" aria-atomic="true">
          {internships.map((assignment,index)=>
            <div key={assignment.company} className="file-copy" aria-hidden={index!==selection}>
              <h3>{assignment.company}</h3>
              <dl>
                <div><dt>Position</dt><dd>{assignment.role}</dd></div>
                <div><dt>Period</dt><dd>{assignment.period}</dd></div>
              </dl>
              <p>{assignment.summary}</p>
            </div>)}
        </div>
      </div>
    </div>
  </Module>
}
