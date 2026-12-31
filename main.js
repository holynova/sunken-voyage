import * as T from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { V, sets, boat } from './model.js'
import { stops, refs, seconds } from './route.js'
import { version } from './package.json'

const $ = s => document.querySelector(s)
const map = $('#map')
const scene = new T.Scene()
const renderer = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true })
renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
map.append(renderer.domElement)

const camera = new T.OrthographicCamera(-50, 50, 40, -40, 0.1, 500)
const pov = new T.PerspectiveCamera(78, 1, 0.08, 230)
const controls = new OrbitControls(camera, renderer.domElement)
controls.maxPolarAngle = 1.45
controls.minZoom = 0.55
controls.maxZoom = 8
controls.enableDamping = true

scene.add(new T.HemisphereLight(0xfff7ec, 0x8fb7e8, 1.78))
const sun = new T.DirectionalLight(0xffebc9, 2.18)
sun.position.set(-35, 65, 40)
scene.add(sun)

const grid = new T.GridHelper(300, 75, 0x285267, 0x285267)
grid.material.transparent = true
grid.material.opacity = 0.21
grid.position.y = -2.3
scene.add(grid)

const points = [], idx = []
for (const [, p, extras] of stops) {
  idx.push(points.length)
  for (const [x, z] of [p, ...extras]) points.push(V(x, 0, z))
}
const path = new T.CatmullRomCurve3(points, true)
const N = points.length
path.arcLengthDivisions = 3000
const lengths = path.getLengths(N * 100)
const times = idx.map(i => lengths[i * 100] / lengths.at(-1))

function pos(t) {
  const p = path.getPointAt((t + 1) % 1)
  p.y = t < times[9] ? 0 : -1.64 * T.MathUtils.smoothstep(p.z, 4, 14) * (1 - T.MathUtils.smoothstep(t, times[10] + 0.035, times[11] + 0.035))
  return p
}
function side(t) {
  const d = path.getTangentAt(t % 1)
  return V(d.z, 0, -d.x)
}
function strip(offset, w, c, y) {
  const a = [], tri = []
  for (let i = 0; i <= 1100; i++) {
    const t = i / 1100
    const p = pos(t)
    p.y += y
    for (const k of [-1, 1]) a.push(...p.clone().addScaledVector(side(t), offset + k * w / 2).toArray())
    const j = i * 2
    if (i) tri.push(j - 2, j - 1, j, j, j - 1, j + 1)
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(a, 3))
  g.setIndex(tri)
  scene.add(new T.Mesh(g, new T.MeshBasicMaterial({ color: c, side: T.DoubleSide })))
}

strip(0, 5.65, 0x0c2737, -0.18)
strip(0, 4.92, 0x116071, -0.08)
strip(0, 4, 0x10788a, -0.04)
for (const k of [-1, 1]) {
  strip(2.45 * k, 0.085, 0x65dad4, 0)
  strip(2 * k, 0.045, 0x2ea4aa, 0.01)
}
const lines = [], ripples = []
for (let i = 0; i < 240; i++) {
  const t = i / 240
  const p = pos(t)
  p.y += 0.11
  if (i % 8 === 0) {
    const d = path.getTangentAt(t), s = side(t)
    for (const k of [-1, 1]) lines.push(p.clone().addScaledVector(d, 0.65), p.clone().addScaledVector(d, -0.4).addScaledVector(s, 0.56 * k))
  } else {
    lines.push(p, pos(t + 0.0026).add(V(0, 0.11, 0)))
  }
  for (let j = 0; j < 6; j++) {
    const q = p.clone().addScaledVector(side(t), Math.sin(i * 36 + j * 7) * 2.25)
    q.y -= 0.075
    ripples.push(q, q.clone().addScaledVector(path.getTangentAt(t), 0.1 + 0.35 * Math.cos(j)))
  }
}
for (const [arr, color] of [[lines, 0xffdd8e], [ripples, 0x339eaa]]) {
  scene.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(arr), new T.LineBasicMaterial({ color })))
}
strip(0, 0.115, 0xffd078, 0.09)

const set = sets(), ship = boat()
ship.name = 'Ride boat'
set.name = 'Show building and scenes'
scene.add(set, ship)

const UI = {
  zh: {
    title: '沉落宝藏之战 · 3D 航线图鉴',
    eyebrow: '上海迪士尼乐园　/　宝藏湾',
    heading: '加勒比海盗 · 沉落宝藏之战',
    langBtn: 'EN',
    share: '分享',
    refs: '资料与依据 ↗',
    indexLabel: '航线索引',
    indexCount: '12 幕',
    disclaimer: '根据公开资料推演 · 非等比例',
    all: '立体全景',
    top: '俯视平面',
    ride: '乘船视角',
    labels: '编号',
    set: '布景',
    legend: '<i></i>航行方向　<b></b>水道　<em></em>曲面影像',
    home: '复位',
    close: '关闭 ×',
    refsTitle: '建模依据',
    refsNote: '这是按公开资料制作的空间示意模型。12 幕是本图的分段，场景位置、距离、坡度、船头转角和播放速度均为估算。蓝橙弧面代表影像区域，未还原影片与角色表演。模型不含后台、检修轨道或完整排队动线。',
    watchPov: '对照实拍 ↗　约 ',
    hide: '收起',
    play: '播放',
    pause: '暂停'
  },
  en: {
    title: 'Battle for the Sunken Treasure · 3D Route Atlas',
    eyebrow: 'SHANGHAI DISNEYLAND  /  TREASURE COVE',
    heading: 'Pirates · Battle for the Sunken Treasure',
    langBtn: '中文',
    share: 'Share',
    refs: 'Sources ↗',
    indexLabel: 'Route Acts',
    indexCount: '12 Acts',
    disclaimer: 'Inferred from public sources · Not to scale',
    all: '3D Orbit',
    top: 'Plan View',
    ride: 'Boat POV',
    labels: 'Pins',
    set: 'Scenery',
    legend: '<i></i>Direction　<b></b>Flume　<em></em>Curved Screen',
    home: 'Reset',
    close: 'Close ×',
    refsTitle: 'Modeling References',
    refsNote: 'Spatial schematic inferred from public material. Act divisions, dimensions, slopes, boat yaw, and pacing are estimated. Blue/amber arcs denote projection zones without replicating show media, back-of-house tracks, or full queue layouts.',
    watchPov: '4K Ride POV ↗  ~',
    hide: 'Hide',
    play: 'Play',
    pause: 'Pause'
  }
}

let lang = 'zh'
let collapsed = false, mode = 'all', playing = false, t = 0, current = -1, labels = true, speed = 1, focus = false
const num = i => String(i + 1).padStart(2, '0')
const stopName = i => lang === 'en' ? stops[i][4] : stops[i][0]
const stopDesc = i => lang === 'en' ? stops[i][5] : stops[i][3]

const pins = stops.map((_, i) => {
  const btn = document.createElement('button')
  const pin = document.createElement('button')
  pin.className = 'pin'
  pin.innerText = num(i)
  btn.onclick = pin.onclick = () => jump(i)
  $('nav').append(btn)
  map.append(pin)
  return pin
})

function renderSources() {
  const u = UI[lang]
  $('#sources').innerHTML = `<p>${u.refsNote}</p>` + refs.map(([zhName, url, zhDesc, enName, enDesc]) =>
    `<p><a target="_blank" rel="noopener" href="${url}">${lang === 'en' ? enName : zhName} ↗</a><br>${lang === 'en' ? enDesc : zhDesc}</p>`
  ).join('')
}

function applyLang() {
  const u = UI[lang]
  document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN'
  document.title = u.title
  $('#eyebrow').textContent = u.eyebrow
  $('#heading').textContent = u.heading
  $('#lang').textContent = u.langBtn
  $('#share').textContent = u.share
  $('#refs').textContent = u.refs
  $('#index-label').textContent = u.indexLabel
  $('#index-count').textContent = u.indexCount
  $('#disclaimer').textContent = u.disclaimer
  $('#all').textContent = u.all
  $('#top').textContent = u.top
  $('#ride').textContent = u.ride
  $('#labels').textContent = u.labels
  $('#set').textContent = u.set
  $('#legend').innerHTML = u.legend
  $('#home').textContent = u.home
  $('#close').textContent = u.close
  $('#refs-title').textContent = u.refsTitle
  $('#repo').textContent = `GitHub · v${version}`
  ;[...$('nav').children].forEach((b, i) => {
    b.innerHTML = `<span>${num(i)}</span>${stopName(i)}`
    pins[i].title = stopName(i)
  })
  renderSources()
  current = -1
  update()
}

function update() {
  const i = Math.max(0, times.findLastIndex(v => t >= v))
  const u = UI[lang]
  if (i !== current) {
    current = i
    ;[...$('nav').children].forEach((b, j) => {
      b.classList.toggle('on', i === j)
      pins[j].classList.toggle('on', i === j)
    })
    $('strong').innerText = num(i) + '　' + stopName(i)
    $('#detail').innerHTML = `<b>${num(i)}　${stopName(i)}</b>${stopDesc(i)}<br><a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=tddRV-HYqEs&t=${seconds[i]}s">${u.watchPov}${Math.floor(seconds[i] / 60)}:${String(seconds[i] % 60).padStart(2, '0')}</a> <button id="hide">${u.hide}</button>`
    $('#hide').onclick = () => { $('#detail').hidden = true; collapsed = true }
    $('nav').children[i].scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }
  $('#speed').innerText = speed + '×'
  $('input').value = t * 1000
  $('#play').innerText = playing ? 'Ⅱ' : '▶'
  $('#play').ariaLabel = playing ? u.pause : u.play
  $('#detail').hidden = collapsed || (!focus && mode !== 'ride' && !playing)
}

function frame() {
  const w = map.clientWidth, h = map.clientHeight, r = w / Math.max(1, h)
  renderer.setSize(w, h)
  pov.aspect = r
  pov.updateProjectionMatrix()
  const width = Math.max(98, (mode === 'top' ? 80 : 67) * w / Math.max(100, h - 172))
  camera.left = -width / 2
  camera.right = width / 2
  camera.top = width / r / 2
  camera.bottom = -camera.top
  camera.updateProjectionMatrix()
}

function view(v) {
  collapsed = false
  mode = v
  focus = false
  controls.enabled = v !== 'ride'
  ship.visible = v !== 'ride'
  for (const id of ['all', 'top', 'ride']) $('#' + id).classList.toggle('active', id === v)
  frame()
  controls.target.set(2, 0, -2)
  camera.position.copy(controls.target).add(v === 'top' ? V(0, 115, 0.001) : V(0, 94, 75))
  camera.zoom = 1
  camera.updateProjectionMatrix()
  controls.update()
  update()
}

function jump(i) {
  collapsed = false
  i = (i + 12) % 12
  t = times[i]
  playing = false
  focus = true
  if (mode !== 'ride') {
    const p = pos(t), d = camera.position.clone().sub(controls.target)
    controls.target.copy(p)
    camera.position.copy(p).add(d)
    camera.zoom = Math.min(7, camera.right * 2 / Math.max(29, 26 * pov.aspect))
    camera.updateProjectionMatrix()
    controls.update()
  }
  update()
}

for (const id of ['all', 'top', 'ride']) $('#' + id).onclick = () => view(id)
$('#home').onclick = () => { playing = false; t = 0; view('all') }
$('#prev').onclick = () => jump(current - 1)
$('#next').onclick = () => jump(current + 1)
$('#play').onclick = () => {
  if (t >= 1) t = 0
  playing = !playing
  if (playing && focus && mode !== 'ride') view(mode)
  update()
}
$('#speed').onclick = () => { speed = speed === 4 ? 0.5 : speed * 2; update() }
$('input').oninput = e => { t = e.target.value / 1000; if (focus && mode !== 'ride') view(mode); update() }
$('#set').onclick = e => e.target.classList.toggle('off', !(set.visible = !set.visible))
$('#labels').onclick = e => e.target.classList.toggle('off', !(labels = !labels))
$('#refs').onclick = () => { playing = false; update(); $('#refs-dialog').showModal() }
$('#close').onclick = () => $('#refs-dialog').close()
$('#refs-dialog').onclick = e => { if (e.target === $('#refs-dialog')) $('#refs-dialog').close() }
$('#card-close').onclick = () => $('#card').close()
$('#lang').onclick = () => { lang = lang === 'zh' ? 'en' : 'zh'; applyLang() }

function renderOnce() {
  renderer.render(scene, mode === 'ride' ? pov : camera)
}

$('#share').onclick = async () => {
  playing = false
  update()
  const { openShareCard } = await import('./share.js')
  openShareCard({
    canvas: renderer.domElement,
    stopIndex: Math.max(0, current),
    stopTitle: stopName(Math.max(0, current)),
    modeLabel: UI[lang][mode],
    lang,
    renderNow: renderOnce
  })
}

window.addEventListener('resize', frame)
applyLang()
view('all')

let last = performance.now()
renderer.setAnimationLoop(now => {
  if (playing) {
    t = Math.min(1, t + Math.min(0.1, (now - last) / 1000) * speed / 120)
    if (t === 1) playing = false
    update()
  }
  last = now
  controls.update()
  const p = pos(t), d = path.getTangentAt(t % 1)
  let angle = Math.atan2(d.x, d.z)
  const aim = [[2, 40, 7], [3, 22, 0], [4, 5, -1], [5, 14, -23], [6, 17, -23], [7, 0, -22], [8, 4, -10], [9, -23, -11], [10, -35, -8], [12, -3, 20]]
  for (const [n, x, z] of aim) {
    const weight = 1 - T.MathUtils.smoothstep(Math.abs(t - times[n - 1]), 0.004, 0.033)
    const delta = Math.atan2(x - p.x, z - p.z) - angle
    angle += Math.atan2(Math.sin(delta), Math.cos(delta)) * weight
  }
  angle += Math.PI * (T.MathUtils.smoothstep(t, times[9] + 0.018, times[10] - 0.012) - T.MathUtils.smoothstep(t, times[10] + 0.013, times[11] - 0.022))
  ship.position.copy(p)
  ship.rotation.y = angle
  pov.position.copy(p).add(V(0, 1.68, 0))
  pov.lookAt(p.clone().add(V(Math.sin(angle) * 8, 2.55, Math.cos(angle) * 8)))
  camera.updateMatrixWorld()
  pins.forEach((pin, i) => {
    const v = pos(times[i]).add(V(0, 1.8, 0)).project(camera)
    pin.hidden = !labels || mode === 'ride' || focus || Math.abs(v.x) > 0.98 || Math.abs(v.y) > 0.95
    pin.style.display = pin.hidden ? 'none' : 'grid'
    pin.style.left = (v.x + 1) * 50 + '%'
    pin.style.top = (1 - v.y) * 50 + '%'
  })
  renderOnce()
})

if (import.meta.env.DEV) {
  window.inspectRoute = () => {
    const hits = []
    for (let i = 0; i < 500; i++) {
      const p = pos(i / 500)
      const ray = new T.Raycaster(p.clone().add(V(0, 2.3, 0)), V(0, -1, 0), 0, 1.85)
      if (ray.intersectObject(set, true).length) hits.push([Math.round(p.x), Math.round(p.z)])
    }
    return hits
  }
  window.exportScene = async () => {
    const { GLTFExporter } = await import('three/addons/exporters/GLTFExporter.js')
    const saved = grid.visible
    grid.visible = false
    const bin = await new GLTFExporter().parseAsync(scene, { binary: true })
    grid.visible = saved
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([bin]))
    a.download = 'Sunken-Voyage.glb'
    a.click()
  }
}

const gallery = $('#gallery')
const shots = 'Overview Plan Harbor Dining Cave Helm Dive Kraken Treasure Organ Battle Cannons Drop Shore'.split(' ')
const shot = $('#shot')
function displayShot(i) {
  shot.selectedIndex = (i + shots.length) % shots.length
  $('#still').alt = shot.selectedOptions[0].text
  $('#still').src = './blender/' + shots[shot.selectedIndex] + '.webp'
}
$('#studio').onclick = () => {
  playing = false
  update()
  const en = lang === 'en'
  $('#edition').textContent = en ? '26 collections · 14 camera views · Estimated layout' : '26 个集合 · 14 个机位 · 航线依据公开资料推演'
  $('#download').textContent = (en ? 'Download model' : '下载原生模型') + '　.blend · 6.2 MiB'
  const titles = en ? ['Overview','Plan'] : ['立体全景','俯视平面']
  shot.replaceChildren(...shots.map((_, i) => new Option(i < 2 ? titles[i] : num(i-2)+' · '+stopName(i-2), i)))
  displayShot(current + 2)
  gallery.showModal()
}
shot.onchange = () => displayShot(shot.selectedIndex)
$('#backward').onclick = () => displayShot(shot.selectedIndex - 1)
$('#forward').onclick = () => displayShot(shot.selectedIndex + 1)
gallery.onclick = e => { if (e.target === gallery) gallery.close() }
