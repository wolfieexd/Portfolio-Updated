type Point = readonly [number, number]
type Region = readonly [name: string, west: number, south: number, east: number, north: number]

export const cues = {
  globe: 560,
  orbit: 1050,
  map: 1660,
  region: 2580,
  city: 3800,
  lock: 4520,
  file: 5000,
  briefing: 6400,
  end: 6700,
} as const

const regions: Region[] = [
  ['asia', 10, -24, 150, 66],
  ['india', 46, -1, 114, 43],
  ['south', 62, 4, 98, 28],
  ['state', 72, 6, 88, 18],
  ['bay', 76.5, 10.7, 83.7, 15.5],
  ['coast', 78.6, 12.05, 81.8, 14.05],
  ['district', 79.55, 12.61, 80.99, 13.57],
  ['city', 79.93, 12.88, 80.57, 13.28],
  ['metro', 80.01, 12.9127, 80.53, 13.2527],
]

const chennai: Point = [80.2707, 13.0827]
const labels: [string, Point, number, number][] = [
  ['INDIA', [78, 22], 1650, 2700],
  ['HIMALAYAS', [85, 29.5], 1730, 2440],
  ['ARABIAN SEA', [65, 14], 1770, 2520],
  ['BAY OF BENGAL', [88, 14], 1850, 3040],
  ['SRI LANKA', [80.7, 7.7], 2240, 3160],
  ['TAMIL NADU', [78.2, 11.3], 2530, 3410],
  ['Bengaluru', [77.59, 12.97], 2660, 3460],
  ['Chennai', chennai, 2790, cues.city],
]
const clamp = (value: number) => Math.max(0, Math.min(1, value))
function smooth(value: number) {
  const progress = clamp(value)
  return progress * progress * (3 - 2 * progress)
}

export function atlasCenter(width: number, height: number): Point {
  return width < height ? [width*.5,height*.435] : [width*.54,height*.47]
}

function frameAt(time: number, portrait: boolean) {
  const shift = smooth((time-1940)/1170)
  const settle = smooth((time-2220)/1150)
  const approach = smooth((time-cues.map)/(cues.lock-cues.map))
  const span = 68 * Math.pow(.235/68, approach)
  const longitude = 78.6 + (chennai[0]-78.6)*settle
  const latitude = 20 + (chennai[1]-20)*shift
  return {longitude, latitude, span: span*(portrait ? 1.06 : 1)}
}

export function createAtlas(canvas: HTMLCanvasElement) {
  const context = canvas.getContext('2d')
  if (!context) return
  const small = window.innerWidth < 800 || Math.min(innerWidth,innerHeight) < 500
  const images = new Map<string, HTMLImageElement>()
  const pending = new Set<HTMLImageElement>()
  const queue = ['earth', ...regions.map(region => region[0]).filter(name => !small || name!=='metro')]
  const batches = [0, cues.globe, cues.orbit, cues.map, cues.region - 450]
  let compact = small
  let disposed = false
  let dirty = true
  let detailLimit = (regions[0][3]-regions[0][1])*.32

  async function load(name: string, url: string) {
    const started = performance.now()
    const image = new Image()
    pending.add(image)
    image.decoding = 'async'
    if (name !== 'earth' && name !== 'asia') image.fetchPriority = 'low'
    image.src = url
    try {
      await image.decode()
      if (disposed || images.has(name)) return
      if (performance.now()-started > cues.globe) compact = true
      images.set(name,image)
      const region = regions.find(([id]) => id === name)
      if (region) detailLimit = Math.min(detailLimit,(region[3]-region[1])*.32)
      dirty = true
    } catch {
      return
    } finally {
      pending.delete(image)
    }
  }

  function requestLayers(time: number) {
    while (!disposed && batches.length && time >= batches[0]) {
      batches.shift()
      for (const name of queue.splice(0,2)) {
        void load(name,'/atlas-'+name+(compact ? '-small' : '')+'.webp')
      }
    }
  }

  queueMicrotask(() => requestLayers(0))
  const fallback = window.setTimeout(() => {
    if (!images.has('earth')) void load('earth','/orbit.svg')
  }, 500)

  let width = 0
  let height = 0
  let resized = true
  let previousTime = 0
  let previousSpan = 0
  let mapStart: number | undefined
  function invalidateSize() {
    resized = true
  }
  function resize() {
    resized = false
    width = canvas.clientWidth
    height = canvas.clientHeight
    const ratio = Math.min(window.devicePixelRatio, small ? 1.6 : 1.25, 2400/Math.max(width,height), Math.sqrt(3200000/(width*height)))
    canvas.width = Math.round(width*ratio)
    canvas.height = Math.round(height*ratio)
    context?.setTransform(ratio,0,0,ratio,0,0)
  }
  window.addEventListener('resize',invalidateSize)

  function draw(time: number) {
    if (!context || disposed || time<cues.globe) return
    requestLayers(time)
    if (!resized && time-previousTime<(small ? 30 : 15)) return
    if (!dirty && !resized && previousTime>=cues.lock) return
    if (resized) resize()
    if (!width || !height) return
    const portrait = width<height
    const globe = images.get('earth')
    const frame = frameAt(time,portrait)
    const {longitude,latitude} = frame
    const targetSpan = Math.max(frame.span,detailLimit)
    const span = Math.max(targetSpan,previousSpan*Math.exp((previousTime-time)*.004))
    previousSpan = span
    previousTime = time
    dirty = span > targetSpan
    const latitudeScale = Math.max(width/1.7,height*(portrait ? 1 : .96))/span
    const longitudeScale = latitudeScale*Math.cos(latitude*Math.PI/180)
    const [centerX,centerY] = atlasCenter(width,height)
    const project = ([lon,lat]: Point): Point => [
      centerX+(lon-longitude)*longitudeScale, centerY+(latitude-lat)*latitudeScale,
    ]
    context.clearRect(0,0,width,height)
    context.save()
    const layers = time<cues.map ? [] : regions.filter(([name,west,south,east,north]) => {
      const [left,top] = project([west,north])
      const [right,bottom] = project([east,south])
      return images.has(name) && left<=0 && top<=0 && right>=width && bottom>=height
    })
    if (layers.length && mapStart === undefined) mapStart = time
    const reveal = mapStart === undefined ? 0 : smooth((time-mapStart)/420)
    if (mapStart !== undefined && reveal<1) dirty = true
    if (globe && reveal<1) {
      const push = smooth((time-1240)/610)
      const initial = Math.min(width*.84,height*.66)
      const orbitScale = Math.min(latitudeScale,Math.max(width/1.7,height)/54)
      const size = initial+(360/Math.PI*orbitScale-initial)*push
      context.save()
      context.translate(centerX+(75-longitude)*orbitScale*push,centerY+(latitude-16)*orbitScale*push)
      context.rotate((1-smooth((time-cues.globe)/1000))*-.14)
      context.globalAlpha = smooth((time-cues.globe)/400)
      context.drawImage(globe,-size/2,-size/2,size,size)
      context.restore()
    }
    if (!layers.length) {context.restore();return}
    const active = layers[layers.length-1]
    const [westX,northY] = project([active[1],active[4]])
    const [eastX,southY] = project([active[3],active[2]])
    const edge = Math.min(-westX/width,-northY/height,eastX/width-1,southY/height-1)
    const mix = layers.length>1 ? smooth(edge*12) : 1
    function layer([name,west,south,east,north]: Region, opacity: number) {
      if (!context) return
      const image = images.get(name)!
      const [left,top] = project([west,north])
      const densityX = image.naturalWidth/((east-west)*longitudeScale)
      const densityY = image.naturalHeight/((north-south)*latitudeScale)
      context.globalAlpha = opacity
      context.drawImage(image,-left*densityX,-top*densityY,width*densityX,height*densityY,0,0,width,height)
    }
    if (mix<1) layer(layers[layers.length-2],reveal)
    layer(active,mix*reveal)
    context.globalAlpha = reveal*.8
    const step = [0.05,.1,.25,.5,1,2,5,10,20].find(value=>value*longitudeScale>Math.min(width,height)/5) ?? 30
    context.beginPath()
    const interval = step*longitudeScale
    for (let line=((centerX-longitude*longitudeScale)%interval+interval)%interval;line<width;line+=interval) {
      context.moveTo(line,0);context.lineTo(line,height)
    }
    for(let line=(centerY+latitude*latitudeScale)%(step*latitudeScale);line<height;line+=step*latitudeScale) {
      context.moveTo(0,line);context.lineTo(width,line)
    }
    context.strokeStyle = 'rgba(234,244,237,.16)'
    context.lineWidth = 1
    context.stroke()
    context.font = (small?'12':'14')+'px Mono, monospace'
    context.fillStyle = '#f4f5e9'
    context.shadowColor = '#020504'
    context.shadowBlur = 4
    context.textAlign = 'center'
    for(const [name,location,start,end] of labels) {
      const [left,top] = project(location)
      const opacity = reveal*smooth((time-start)/120)*smooth((end-time)/140)
      if (!opacity || left<55 || left>width-55 || top<height*.15 || top>height*.73) continue
      context.globalAlpha = opacity
      context.fillStyle = '#080f10ad'
      const half = context.measureText(name).width/2+6
      context.fillRect(left-half,top-28,half*2,22)
      context.fillStyle = '#f4f5e9'
      context.fillRect(left-2,top-2,4,4)
      context.fillText(name,left,top-12)
    }
    const kmPerPixel = 111.32/latitudeScale
    const distance = [1,2,5,10,20,50,100,200,500,1000,2000].filter(km=>km/kmPerPixel<width*.15).pop()
    if (distance) {
      const length = distance/kmPerPixel
      context.fillStyle = '#f4f5e9'
      const right = width*.955
      const top = height*(portrait ? .68 : .78)
      context.globalAlpha = reveal
      context.textAlign = 'right'
      context.fillText(distance+' km',right,top-10)
      context.strokeStyle = '#e5e7d9'
      context.beginPath()
      context.moveTo(right-length,top-4);context.lineTo(right-length,top)
      context.lineTo(right,top);context.lineTo(right,top-4)
      context.stroke()
    }
    if (time>=cues.city && span<2) {
      const [left,top] = project(chennai)
      const lock = smooth((time-cues.city)/(cues.lock-cues.city))
      context.fillStyle = '#f6f4e1'
      const radius = (small?31:45)+(1-lock)*42
      context.translate(left,top)
      context.globalAlpha = lock
      context.strokeStyle = '#f6f4e1'
      context.lineWidth = 2
      for (let corner=0;corner<4;corner++) {
        context.beginPath()
        context.moveTo(radius-14,radius);context.lineTo(radius,radius);context.lineTo(radius,radius-14)
        context.moveTo(0,radius-4);context.lineTo(0,radius+5)
        context.stroke()
        context.rotate(Math.PI/2)
      }
      context.fillRect(-2.5,-2.5,5,5)
      context.lineWidth = 1
      context.globalAlpha = Math.sin(lock*Math.PI)
      context.beginPath()
      context.arc(0,0,radius*1.34,0,Math.PI*2*lock)
      context.stroke()
      context.fillRect(-radius*1.4,(lock*2-1)*radius,radius*2.8,1)
    }
    context.restore()
  }
  function dispose() {
    disposed = true
    window.clearTimeout(fallback)
    window.removeEventListener('resize',invalidateSize)
    pending.forEach(image => image.removeAttribute('src'))
    images.clear()
  }
  return {draw,dispose}
}
