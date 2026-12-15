function FlightStudy() {
  return <g transform="translate(260 155) scale(.94)">
    <path d="M-202 0H202M0 -144V145M-125 -124V124M125 -124V124" strokeDasharray="4 6" stroke="#727e72"/>
    {[-1,1].map(side=>[-1,1].map(vertical=>
      <g key={side+':'+vertical} transform={'scale('+side+' '+vertical+')'}>
        <path d="M15 36L56 42L115 75L130 70L70 30L40 13H17Z" fill="#2a3832"/>
        <path d="M28 23L62 36L111 67M29 28L60 40L108 70M69 34L61 43M76 38L68 47" stroke="#9cae96"/>
        <g transform="translate(125 75)">
          <circle r="67" stroke="#647267"/>
          <circle r="62" strokeDasharray="1 6" stroke="#8c9c8d"/>
          <path d="M-71 0H71M0 -71V71" stroke="#67756a"/>
          <circle r="18" fill="#111a16"/>
          <circle r="14" strokeDasharray="2 2"/>
          <g transform="rotate(-32)">
            <path d="M-6 -3Q-23 -11 -59 -3L-61 1Q-49 8 -10 6L6 3Q23 11 59 3L61 -1Q49 -8 10 -6Z" fill="#687763"/>
            <path d="M-54 1H54" stroke="#c4d4b6"/>
          </g>
          <circle r="9" fill="url(#plate-metal)" stroke="#0b110e" strokeWidth="2"/>
          <circle r="3" fill="#1b2620" stroke="none"/>
        </g>
      </g>
    ))}
    <path d="M-19 -74H19L39 -41L32 38L17 69H-17L-32 38L-39 -41Z" fill="#17241e" stroke="url(#plate-metal)" strokeWidth="5"/>
    <path d="M-15 -66H15L29 -40L24 27L12 57H-12L-24 27L-29 -40Z" fill="url(#draft-fill)"/>
    <path d="M-23 -39L-10 -52H10L23 -39L15 -30H-15ZM-8 43L0 51L8 43Z" fill="url(#plate-metal)"/>
    <rect x="-16" y="-18" width="32" height="47" fill="#18221e"/>
    {Array.from({length:7},(_,index)=><path key={index} d={'M-11 '+(index*5-11)+'h22'}/>)}
    <path d="M-187 -127H-165L-139 -95M187 127H165L139 95M-9 -86L0 -95L9 -86" strokeWidth="1.6"/>
  </g>
}

function WorkflowStudy() {
  return <g>
    <path d="M67 155H166L214 107H282L330 155H452M67 162H172L220 114H276L324 162H452M125 161V223H260L321 162" strokeWidth="1.6"/>
    <path d="M187 84V227M338 84V227" strokeDasharray="3 6" stroke="#889181"/>
    {[0,1,2,3,4].map(index=><g key={index} transform={'translate('+(59+index*21)+' 0)'}>
      <path d="M0 93V155M0 178V205" stroke="#8a9b85" strokeDasharray="4 3"/>
      <circle cy="155" r="4" fill="#16231b"/>
    </g>)}
    <g transform="translate(91 72)" stroke="#111914">
      {[32,16,0].map(top=><g key={top} transform={'translate(0 '+top+')'}>
        <path d="M-44 0v14a44 12 0 0 0 88 0V0" fill="url(#plate-wall)"/>
        <ellipse rx="44" ry="12" fill="url(#plate-metal)" stroke="#b0bbaa"/>
        <path d="M-32 11v5M-26 13v5M-20 14v5" strokeWidth="2"/>
      </g>)}
    </g>
    {[[244,111],[244,222]].map(([left,top])=>
      <g key={top} transform={'translate('+left+' '+top+')'}>
        <path d="M-44 0L0 -37L44 0L0 37Z" fill="url(#plate-metal)"/>
        <path d="M-36 0L0 -30L36 0L0 30Z" fill="#24342a" stroke="#111914" strokeWidth="2"/>
        <path d="M-10 0L-2 8L12 -8" strokeWidth="4"/>
      </g>)}
    <g transform="translate(408 155)">
      {[-1,1].map(side=><path key={side} d={'M-59 0L-25 '+side*62+'H32'}/>)}
      {[-62,0,62].map(offset=><g key={offset} transform={'translate(0 '+offset+')'}>
        <rect x="-32" y="-20" width="84" height="40" fill="#29382e"/>
        <rect x="-22" y="-9" width="16" height="18" fill="url(#plate-metal)" stroke="#111914"/>
        <path d="M4 -7H42M4 0H42M4 7H26"/>
      </g>)}
    </g>
    <path d="M156 150l6 5-6 5M330 150l6 5-6 5M176 218l6 5-6 5" strokeWidth="2"/>
    <g fill="currentColor" stroke="none" fontFamily="Mono, monospace" fontSize="13" letterSpacing="2">
      <text x="72" y="228">SQL</text><text x="208" y="57">ACCESS</text><text x="380" y="266">WORKFLOW</text>
    </g>
  </g>
}

function LearningStudy() {
  const columns = [3,5,6,4,2]
  const offset = (column:number, row:number) => 155+(row-(columns[column]-1)/2)*37
  return <g>
    {columns.map((count,column)=>
      <g key={column} transform={'translate('+(76+column*92)+' 0)'}>
        <path d="M0 34V276" strokeDasharray="2 6" stroke="#7e907d"/>
        {Array.from({length:count},(_,row)=><g key={row} transform={'translate(0 '+offset(column,row)+')'}>
          {Array.from({length:columns[column+1]??0},(_,next)=>
            <path key={next} d={'M0 0L92 '+(offset(column+1,next)-offset(column,row))}
              stroke={next===row%2?'#b2c5a4':'#58665b'} strokeWidth={next===row%2?1.6:.85}/>)}
          <circle r="10" fill="#17201a" stroke="url(#plate-metal)" strokeWidth="3"/>
          <circle r="4.5" fill={row%2?'#80937c':'url(#draft-fill)'}/>
        </g>)}
      </g>)}
    <path d="M48 93H36V217H48M471 116H484V194H471M146 34V27H373V34M146 276V283H373V276"/>
  </g>
}

const plates = [FlightStudy, WorkflowStudy, LearningStudy]

export default function AssignmentPlate({index}: {index:number}) {
  const Illustration = plates[index]
  return <svg className="assignment-plate" viewBox="0 0 520 310" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.15">
    <defs>
      <linearGradient id="plate-metal" x2=".9" y2=".55">
        <stop stopColor="#63716a"/>
        <stop offset=".34" stopColor="#d0d4c6"/>
        <stop offset=".64" stopColor="#8d9a8e"/>
        <stop offset="1" stopColor="#4d5b52"/>
      </linearGradient>
      <linearGradient id="plate-wall">
        <stop stopColor="#2f3b34"/>
        <stop offset=".28" stopColor="#99a596"/>
        <stop offset=".72" stopColor="#48554d"/>
        <stop offset="1" stopColor="#253129"/>
      </linearGradient>
      <pattern id="draft-fill" patternUnits="userSpaceOnUse" width="5" height="5">
        <path d="M0 5L5 0" stroke="#718574" strokeWidth="1"/>
      </pattern>
      <pattern id="draft-ruling" patternUnits="userSpaceOnUse" width="26" height="26">
        <path d="M0 26V0H26" stroke="#2e3d34"/>
        <path d="M0 0H3M0 0V3" stroke="#758671"/>
      </pattern>
    </defs>
    <rect width="520" height="310" fill="url(#draft-ruling)" stroke="none"/>
    <path d="M1 20V1H20M500 1H519V20M1 290V309H20M500 309H519V290" strokeWidth="2"/>
    <Illustration/>
  </svg>
}
