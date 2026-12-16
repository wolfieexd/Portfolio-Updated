import { SubjectId } from '../Personnel'

const terminals = [
  { left: 164, top: 153, route: 'M0 65H64L152 153H164' },
  { left: 105, top: 201, route: 'M0 195H54L60 201H105' },
  { left: 192, top: 255, route: 'M0 325H88L158 255H192' },
]

export default function TechnicalCore({active, hovered}: {active:number; hovered:number|null}) {
  return <svg className="die-art" viewBox="0 0 640 390" aria-hidden="true" fill="none">
    <defs>
      <g id="module-port">
        <path d="M-17 -6 -9 -12H9L17 -6V6L9 12H-9L-17 6Z" stroke="#8b9786" strokeWidth="1.5" fill="#0a100d"/>
        <path d="M-11 -6H11V6H-11Z" fill="#101713" stroke="#516052"/>
        <path d="M-9 -4H-4V4H-9ZM-2 -4H2V4H-2ZM4 -4H9V4H4Z" fill="currentColor"/>
      </g>
    </defs>
    <g className="module-housing">
      <image href="/processor-module.svg" width="640" height="390"/>
      <text transform="matrix(1 .53 -1 .53 320 136)" x="3" y="14" textAnchor="middle"
        fontFamily="Barlow, sans-serif" fontWeight="700" fontSize="40" fill="#2a332c"
        textLength="104" lengthAdjust="spacingAndGlyphs"><SubjectId/></text>
    </g>
    {[0,1].map(side => <g key={side} transform={side ? 'translate(640 0) scale(-1 1)' : undefined}>
      {terminals.map(({left,top,route},port) => {
        const index = side*terminals.length + port
        const state = index === active ? 'connected' : index === hovered ? 'probing' : ''
        return <g className={'terminal '+state} key={port}>
          <path className="trace" d={route}/>
          <path className="lead" d={route} pathLength="1"/>
          {state==='connected' && <path className="signal-path" d={route} pathLength="1"/>}
          <use href="#module-port" transform={`translate(${left} ${top}) scale(.83)`}/>
        </g>
      })}
    </g>)}
  </svg>
}
