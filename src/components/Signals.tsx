const symbols = [
  <path key="software" d="m17 12-12 12 12 12m14-24 12 12-12 12M27 10l-6 28" strokeWidth="2.6"/>,
  <g key="network">
    <path d="M24 5 7 15v19l17 9 17-9V15L24 5v38M7 15l34 19M7 34l34-19M7 34 24 5l17 29"/>
    {[[24,5],[7,15],[41,15],[7,34],[24,43],[41,34],[24,24]].map(([left,top])=>
      <circle key={left+'-'+top} cx={left} cy={top} r="3" fill="var(--carbon)"/>)}
  </g>,
  <path key="vision" d="M3 13V4h9m24 0h9v9M3 35v9h9m24 0h9v-9M5 24Q24 1 43 24Q24 47 5 24ZM30 24a6 6 0 1 1-12 0 6 6 0 1 1 12 0Z"/>,
  <path key="security" d="M24 3Q17 8 6 10c0 18 5 28 18 35 13-7 18-17 18-35Q31 8 24 3ZM17 23l6 5 9-10" strokeWidth="2.1"/>,
  <path key="systems" d="m24 3-20 11 20 11 20-11L24 3ZM4 24l20 11 20-11M4 34l20 11 20-11" strokeWidth="2.2"/>,
]

export function CapabilitySymbol({ index }: {index: number}) {
  return <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">{symbols[index]}</svg>
}
