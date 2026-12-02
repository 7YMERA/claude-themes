// Deep space behind the chat: an indigo sky with a soft nebula, the Milky Way, twinkling stars and the odd
// shooting star on a ground that fills any window (slice). Two corners are pinned with their own nested svgs,
// so they stay in view on any window shape, clear of the words in the middle:
// left, a slowly turning spiral galaxy, a black hole pulling at a critter that clings to a rock, and a critter
// typing at its laptop on a little moon; right, a ringed planet with a critter sitting on top, a critter flying
// a rocket, a floating astronaut and a critter frozen in a drifting block of ice. Motion is kept calm.

// critters, my own pixel drawing: O body, S shade, H highlight, E eye, P blush
const INK = { E: '#1b1430', P: '#f2a08a', W: '#ffffff' }
const COATS = {
  orange: { O: '#d97757', S: '#b65d40', H: '#ea9572' },
  lilac: { O: '#b9a3e3', S: '#9580c4', H: '#d2c2f2' },
  mint: { O: '#8fcfb0', S: '#68ac8c', H: '#b2e3c9' },
  peach: { O: '#f2b38f', S: '#d58f69', H: '#f9cdb0' },
  pink: { O: '#f2a2b8', S: '#d27f97', H: '#f8c3d2' },
  sky: { O: '#8ec5ec', S: '#6aa5cf', H: '#b3dbf5' },
  butter: { O: '#f2d27a', S: '#d4b255', H: '#f8e3a6' },
}
const PLAIN = [
  '..HHHHHHHHHO..',
  '..HOOOOOOOOS..',
  '..OOEOOOOEOS..',
  'OOOOEOOOOEOSSS',
  'OOOPOOOOOOPSSS',
  '..OOOOOOOOOS..',
  '..SSSSSSSSSS..',
  '..O.O....O.O..',
  '..S.S....S.S..',
]
const WAVE = [ // arms up, mouth open
  'O............O',
  'O.HHHHHHHHHO.S',
  'OOHOOOOOOOOSSS',
  '..OOEOOOOEOS..',
  '..OOEOOOOEOS..',
  '..OPOOEEOOPS..',
  '..OOOOOOOOOS..',
  '..SSSSSSSSSS..',
  '..O.O....O.O..',
  '..S.S....S.S..',
]
const WOW = [ // round eyes, little o mouth
  '..HHHHHHHHHO..',
  '..HOOOOOOOOS..',
  '..OEEOOOEEOS..',
  'OOOEEOOOEEOSSS',
  'OOPOOOEOOOPSSS',
  '..OOOOOOOOOS..',
  '..SSSSSSSSSS..',
  '..O.O....O.O..',
  '..S.S....S.S..',
]

const HOLD = [ // hands gripping on the left, scared face, legs pulled out to the right
  '......HHHHHHHHHO....',
  '......HOOOOOOOOS....',
  'OO....OEEOOOEEOS....',
  'OOOOOOOEEOOOEEOS....',
  '......OPOOEEOOPSOOOS',
  'OOOOOOOOOOOOOOOS....',
  'OO....SSSSSSSSSSOOOS',
]
const FROZEN = [ // arms hugged in, chattering teeth
  '..HHHHHHHHHO..',
  '..HOOOOOOOOS..',
  '..OEOOOOOEOS..',
  '.OOOEOOOOEOSS.',
  '.OOPOWEWEWPSS.',
  '..OOOOOOOOOS..',
  '..SSSSSSSSSS..',
  '..O.O....O.O..',
  '..S.S....S.S..',
]
const ICY = { O: '#a9d8f0', S: '#7fb4d6', H: '#d4eefc' }
// the laptop: F frame, W screen, 1-3 code lines, C cursor cell, B base
const LAPTOP = [
  '.FFFFFFFFFF.',
  '.FWWWWWWWWF.',
  '.FW111W22WF.',
  '.FWW333WWWF.',
  '.FWW22WWCWF.',
  '.FWWWWWWWWF.',
  '.FFFFFFFFFF.',
  'BBBBBBBBBBBB',
]
const LAPCOLORS = { F: '#3b3466', B: '#4a4280', W: '#e8ecff', C: '#e8ecff', '1': '#d97757', '2': '#68ac8c', '3': '#9580c4' }

// runs of one colour in a row become one rectangle, so a crowd stays small
function sprite(rows, ox, oy, size, coat) {
  const map = { ...INK, ...coat }, byFill = {}
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length;) {
      const f = map[row[x]]
      let n = 1
      while (x + n < row.length && row[x + n] === row[x]) n++
      if (f) (byFill[f] ||= []).push(`M${ox + x * size} ${oy + y * size}h${n * size}v${size}h-${n * size}z`)
      x += n
    }
  })
  return Object.entries(byFill).map(([f, d]) => `<path fill="${f}" d="${d.join('')}"/>`).join('')
}

function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296) }
const r1 = v => Math.round(v * 10) / 10

const CSS = `
.tw{animation:tw 6s ease-in-out infinite}
.tw1{animation-delay:-2s}
.tw2{animation-delay:-4s}
.neb{animation:neb 26s ease-in-out infinite}
.neb1{animation-delay:-9s}
.neb2{animation-delay:-17s}
.spin{transform-box:fill-box;transform-origin:center;animation:spin 240s linear infinite}
.shoot{animation:shoot 17s linear infinite;opacity:0}
.shoot1{animation-delay:-8s;animation-duration:23s}
.drift{animation:drift 10s ease-in-out infinite}
.hover{animation:hover 7s ease-in-out infinite}
.flame{transform-box:fill-box;transform-origin:top center;animation:flame .9s ease-in-out infinite}
.bob{animation:bob 6s ease-in-out infinite}
.swirl{transform-box:fill-box;transform-origin:center;animation:spin 40s linear infinite}
.swirl1{animation-duration:22s}
.tug{animation:tug 2.6s ease-in-out infinite}
.flow{animation:flow 1.4s linear infinite}
.tumble{animation:tumble 14s ease-in-out infinite}
.shiver{animation:shiver .5s steps(2) infinite}
.cur{animation:cur 1.2s steps(1) infinite}
.blinkB{animation:tw 3s steps(2) infinite}
@keyframes tw{0%,100%{opacity:.95}50%{opacity:.3}}
@keyframes neb{0%,100%{opacity:.55}50%{opacity:.85}}
@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@keyframes shoot{0%,90%{transform:translate(0,0);opacity:0}92%{opacity:1}98%{transform:translate(-320px,160px);opacity:0}100%{opacity:0}}
@keyframes drift{0%,100%{transform:translate(0,0) rotate(-4deg)}50%{transform:translate(-6px,-10px) rotate(4deg)}}
@keyframes hover{0%,100%{transform:translate(0,0)}50%{transform:translate(0,-8px)}}
@keyframes flame{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.75)}}
@keyframes bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}
@keyframes tug{0%,100%{transform:translateX(0)}50%{transform:translateX(3px)}}
@keyframes flow{from{stroke-dashoffset:24}to{stroke-dashoffset:0}}
@keyframes tumble{0%,100%{transform:translate(0,0) rotate(-5deg)}50%{transform:translate(4px,-8px) rotate(5deg)}}
@keyframes shiver{0%{transform:translateX(-.6px)}100%{transform:translateX(.6px)}}
@keyframes cur{0%{opacity:1}50%{opacity:0}}
`

function stars(rand, count, x0, y0, w, h, rMin, rMax, colors) {
  let out = ['', '', '']
  for (let i = 0; i < count; i++) {
    const x = r1(x0 + rand() * w), y = r1(y0 + rand() * h), r = r1(rMin + rand() * (rMax - rMin))
    out[i % 3] += `<circle cx="${x}" cy="${y}" r="${r}" fill="${colors[i % colors.length]}"/>`
  }
  return out.map((s, i) => `<g class="tw tw${i}">${s}</g>`).join('')
}

// a bright star with a soft cross of light
function sparkle(x, y, s, c) {
  return `<g class="tw tw${Math.round(x) % 3}"><path fill="${c}" d="M${x} ${y - 9 * s}L${x + 1.4 * s} ${y - 1.4 * s}L${x + 9 * s} ${y}L${x + 1.4 * s} ${y + 1.4 * s}L${x} ${y + 9 * s}L${x - 1.4 * s} ${y + 1.4 * s}L${x - 9 * s} ${y}L${x - 1.4 * s} ${y - 1.4 * s}Z"/><circle cx="${x}" cy="${y}" r="${2.2 * s}" fill="${c}"/></g>`
}

// two arms of dots along a log spiral around a glowing core, squashed into an ellipse and turning slowly
function galaxy(cx, cy, size) {
  const rand = rng(42)
  let dots = ''
  for (let arm = 0; arm < 2; arm++) {
    for (let i = 0; i < 90; i++) {
      const t = i / 90, a = arm * Math.PI + t * 1.9 * Math.PI, rad = 10 + t * size
      const jitter = (rand() - 0.5) * 22 * (0.3 + t)
      const x = r1(Math.cos(a) * (rad + jitter)), y = r1(Math.sin(a) * (rad + jitter))
      const c = t < 0.35 ? '#ffe7c7' : rand() < 0.5 ? '#c9b8ff' : '#9fd8ff'
      dots += `<circle cx="${x}" cy="${y}" r="${r1(0.8 + rand() * 1.8 * (1 - t * 0.5))}" fill="${c}" opacity="${r1(0.45 + rand() * 0.5)}"/>`
    }
  }
  return `<g transform="translate(${cx} ${cy}) rotate(-24) scale(1 .46)">
    <circle r="${size * 1.15}" fill="url(#galglow)"/>
    <g class="spin">${dots}<circle r="${size * 1.12}" fill="none"/></g>
    <circle r="14" fill="url(#galcore)"/>
  </g>`
}

// a ringed planet: the back of the ring, the planet, then the front of the ring
function planet(cx, cy, r) {
  const ring = (front) => {
    const rx = r * 1.85, ry = r * 0.38
    const d = front ? `M${cx + rx} ${cy}A${rx} ${ry} 0 0 1 ${cx - rx} ${cy}` : `M${cx - rx} ${cy}A${rx} ${ry} 0 0 1 ${cx + rx} ${cy}`
    const d2 = front ? `M${cx + rx * 0.84} ${cy}A${rx * 0.84} ${ry * 0.84} 0 0 1 ${cx - rx * 0.84} ${cy}` : `M${cx - rx * 0.84} ${cy}A${rx * 0.84} ${ry * 0.84} 0 0 1 ${cx + rx * 0.84} ${cy}`
    return `<path d="${d}" fill="none" stroke="#e9c9a6" stroke-width="7" opacity="${front ? 0.95 : 0.55}"/><path d="${d2}" fill="none" stroke="#b79ad8" stroke-width="4" opacity="${front ? 0.85 : 0.45}"/>`
  }
  return `<g transform="rotate(-16 ${cx} ${cy})">
    ${ring(false)}
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#planetg)"/>
    <path d="M${cx - r * 0.96} ${cy - r * 0.2}Q${cx} ${cy - r * 0.32} ${cx + r * 0.96} ${cy - r * 0.2}" fill="none" stroke="#c48aa8" stroke-width="5" opacity=".45"/>
    <path d="M${cx - r * 0.92} ${cy + r * 0.28}Q${cx} ${cy + r * 0.4} ${cx + r * 0.92} ${cy + r * 0.28}" fill="none" stroke="#7a5aa8" stroke-width="7" opacity=".4"/>
    ${ring(true)}
  </g>`
}

// a little rocket, tilted, with a critter at the porthole and a flickering flame
function rocket(x, y) {
  return `<g class="hover"><g transform="translate(${x} ${y}) rotate(28)">
    <path class="flame" d="M-10 58Q0 96 10 58Z" fill="#ffb066"/><path class="flame" d="M-5 58Q0 80 5 58Z" fill="#fff1b8"/>
    <path d="M-20 30L-34 60L-20 52Z M20 30L34 60L20 52Z" fill="#e8657a"/>
    <path d="M0 -62C26 -36 24 30 20 58H-20C-24 30 -26 -36 0 -62Z" fill="#eef0fa"/>
    <path d="M0 -62C26 -36 24 30 20 58H10C14 30 12 -30 0 -62Z" fill="#c9cde4"/>
    <path d="M0 -62C10 -52 15 -42 17 -32H-17C-15 -42 -10 -52 0 -62Z" fill="#e8657a"/>
    <circle cy="-6" r="15" fill="#3b3466"/><circle cy="-6" r="12" fill="#9fd8ff" opacity=".35"/>
    <clipPath id="port"><circle cy="-6" r="12"/></clipPath>
    <g clip-path="url(#port)">${sprite(PLAIN, -14, -15, 2, COATS.orange)}</g>
    <circle cx="-4" cy="-11" r="3" fill="#ffffff" opacity=".7"/>
  </g></g>`
}

// a critter in a bubble helmet, floating
function astronaut(x, y) {
  return `<g class="drift"><g transform="translate(${x} ${y})">
    <rect x="-20" y="-6" width="40" height="30" rx="6" fill="#d9dcef"/>
    ${sprite(WOW, -28, -18, 4, COATS.mint)}
    <circle cy="0" r="38" fill="#cfe6ff" opacity=".14"/><circle cy="0" r="38" fill="none" stroke="#e8f2ff" stroke-width="2.5" opacity=".75"/>
    <path d="M-22 -24A30 30 0 0 1 4 -34" fill="none" stroke="#ffffff" stroke-width="4" opacity=".6"/>
    <path d="M30 22C60 40 70 10 96 30" fill="none" stroke="#e8f2ff" stroke-width="1.5" opacity=".5"/>
  </g></g>`
}

// a curved little moon to stand on, with craters
function moon(d, craters) {
  return `<path d="${d}" fill="#3b3570"/><path d="${d}" fill="url(#moonshade)"/>${craters.map(([x, y, rx]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${r1(rx * 0.4)}" fill="#2c2758"/>`).join('')}`
}

// a black hole: glow, a tilted swirling disk, the dark middle, the lensed far side of the disk arched over it,
// and a critter stretched toward it, clinging to a rock
function blackHole(x, y) {
  const rand = rng(7)
  let bits = ''
  for (let i = 0; i < 26; i++) {
    const a = rand() * Math.PI * 2, r = 36 + rand() * 46
    bits += `<circle cx="${r1(Math.cos(a) * r)}" cy="${r1(Math.sin(a) * r)}" r="${r1(1 + rand() * 1.6)}" fill="${rand() < 0.5 ? '#ffd59a' : '#f2a2b8'}" opacity="${r1(0.5 + rand() * 0.5)}"/>`
  }
  return `<g transform="translate(${x} ${y})">
    <circle r="110" fill="url(#bhglow)"/>
    <g transform="rotate(-10)">
      <g transform="scale(1 .26)">
        <circle r="82" fill="url(#disk)"/>
        <g class="swirl"><circle r="66" fill="none" stroke="#ffe2b8" stroke-width="3" stroke-dasharray="18 26" opacity=".55"/><circle r="80" fill="none"/></g>
        <g class="swirl swirl1">${bits}<circle r="84" fill="none"/></g>
      </g>
      <path d="M-46 -2C-42 -50 42 -50 46 -2" fill="none" stroke="#ffcf9a" stroke-width="6" opacity=".75"/>
      <path d="M-38 -2C-35 -40 35 -40 38 -2" fill="none" stroke="#fff1d8" stroke-width="2" opacity=".7"/>
      <circle r="29" fill="#000000"/>
      <circle r="31" fill="none" stroke="#fff1d8" stroke-width="2" opacity=".9"/>
      <g transform="scale(1 .26)"><path d="M-82 0A82 82 0 0 0 82 0H32A32 32 0 0 1 -32 0Z" fill="url(#disk)"/></g>
    </g>
    <path d="M-170 -10C-172 -24 -152 -28 -142 -18C-132 -12 -130 6 -140 14C-152 22 -172 14 -170 -10Z" fill="#5a5290"/>
    <ellipse cx="-156" cy="-6" rx="5" ry="3" fill="#463f78"/><ellipse cx="-150" cy="8" rx="3" ry="2" fill="#463f78"/>
    <g class="flow" stroke="#e6d9ff" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="8 16" opacity=".55" fill="none">
      <path d="M-110 -34L-50 -14"/><path d="M-100 30L-50 12"/><path d="M-44 -2L-36 0"/>
    </g>
    <g class="tug"><g transform="translate(-140 -14) scale(1.15 1)">${sprite(HOLD, 0, 0, 4, COATS.butter)}</g></g>
  </g>`
}

// a critter typing at its laptop, the screen glowing and the cursor blinking
function laptopCritter(x, feet) {
  return `<g transform="translate(${x} ${feet})">
    <g class="bob">${sprite(PLAIN, -5, -62, 5, COATS.orange)}</g>
    ${sprite(LAPTOP, 0, -40, 5, LAPCOLORS)}
    <rect class="cur" x="40" y="-20" width="5" height="5" fill="#d97757"/>
  </g>`
}

// a critter frozen in a block of ice, drifting, with icicles and snowflakes
function frozen(x, y) {
  const flake = (fx, fy, k) => `<path transform="translate(${fx} ${fy}) scale(${k})" d="M0 -5V5M-4.3 -2.5L4.3 2.5M-4.3 2.5L4.3 -2.5" stroke="#e6f6ff" stroke-width="1.4" stroke-linecap="round" opacity=".85"/>`
  return `<g class="tumble"><g transform="translate(${x} ${y})">
    <g class="shiver">${sprite(FROZEN, -28, -20, 4, ICY)}</g>
    <rect x="-42" y="-36" width="84" height="72" rx="9" fill="#bfe6ff" opacity=".28"/>
    <rect x="-42" y="-36" width="84" height="72" rx="9" fill="none" stroke="#e6f6ff" stroke-width="2" opacity=".8"/>
    <path d="M-32 -26L-14 -26M-32 -26L-32 -10" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    <path d="M18 24L32 10" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity=".45"/>
    <path d="M-30 36l4 12l4 -12zM-10 36l3 9l3 -9zM8 36l4 14l4 -14zM26 36l3 8l3 -8z" fill="#d4eefc" opacity=".85"/>
    ${flake(-56, -30, 1)}${flake(56, -12, 0.8)}${flake(-58, 22, 0.7)}${flake(52, 34, 1.1)}${flake(0, -50, 0.75)}
  </g></g>`
}

export function buildScene() {
  const rand = rng(2026)
  const field = stars(rand, 150, 0, 0, 1600, 1000, 0.5, 1.7, ['#ffffff', '#ffe9c7', '#cfe0ff', '#e6d9ff'])
  // the Milky Way: a soft diagonal band dense with tiny stars
  let band = ''
  for (let i = 0; i < 260; i++) {
    const t = rand(), off = (rand() + rand() + rand() - 1.5) * 90
    const x = r1(-100 + t * 1800 + off * 0.45), y = r1(980 - t * 1050 + off)
    band += `<circle cx="${x}" cy="${y}" r="${r1(0.3 + rand() * 0.9)}" fill="#f3ecff" opacity="${r1(0.3 + rand() * 0.6)}"/>`
  }

  const left = `
<svg x="0" y="0" width="100%" height="100%" viewBox="0 0 1000 625" preserveAspectRatio="xMinYMax meet" overflow="visible">
  ${galaxy(300, 92, 80)}
  ${blackHole(352, 300)}
  ${moon('M-60 625V560C120 544 330 552 520 625Z', [[90, 590, 18], [180, 600, 10], [420, 604, 14]])}
  ${laptopCritter(250, 572)}
</svg>`

  const right = `
<svg x="0" y="0" width="100%" height="100%" viewBox="0 0 1000 625" preserveAspectRatio="xMaxYMax meet" overflow="visible">
  ${planet(872, 150, 52)}
  <g class="bob">${sprite(PLAIN, 846, 68, 4, COATS.peach)}</g>
  <g transform="translate(812 340) scale(.8) translate(-812 -340)">${rocket(812, 340)}</g>
  ${astronaut(925, 350)}
  ${sparkle(960, 250, 1, '#fff3d6')}
  ${frozen(868, 520)}
</svg>`

  return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
<style>${CSS}</style>
<defs>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05041a"/><stop offset=".55" stop-color="#110c33"/><stop offset="1" stop-color="#1e1245"/></linearGradient>
  <radialGradient id="nebA"><stop offset="0" stop-color="#c04f9e" stop-opacity=".55"/><stop offset=".6" stop-color="#7a2f8f" stop-opacity=".18"/><stop offset="1" stop-color="#2a1050" stop-opacity="0"/></radialGradient>
  <radialGradient id="nebB"><stop offset="0" stop-color="#2fb4c8" stop-opacity=".42"/><stop offset=".6" stop-color="#2a5fa8" stop-opacity=".14"/><stop offset="1" stop-color="#101a50" stop-opacity="0"/></radialGradient>
  <radialGradient id="nebC"><stop offset="0" stop-color="#7d5cff" stop-opacity=".45"/><stop offset=".6" stop-color="#4a2fa0" stop-opacity=".16"/><stop offset="1" stop-color="#1a1048" stop-opacity="0"/></radialGradient>
  <linearGradient id="milky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8dcff" stop-opacity="0"/><stop offset=".5" stop-color="#e8dcff" stop-opacity=".13"/><stop offset="1" stop-color="#e8dcff" stop-opacity="0"/></linearGradient>
  <radialGradient id="galglow"><stop offset="0" stop-color="#ffe2c4" stop-opacity=".5"/><stop offset=".4" stop-color="#a68bff" stop-opacity=".18"/><stop offset="1" stop-color="#a68bff" stop-opacity="0"/></radialGradient>
  <radialGradient id="galcore"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#ffe7c7" stop-opacity=".8"/><stop offset="1" stop-color="#ffe7c7" stop-opacity="0"/></radialGradient>
  <radialGradient id="planetg" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffd3b0"/><stop offset=".45" stop-color="#e39a9a"/><stop offset="1" stop-color="#5b3c8c"/></radialGradient>
  <radialGradient id="bhglow"><stop offset="0" stop-color="#ff9a6b" stop-opacity=".35"/><stop offset=".45" stop-color="#c04f9e" stop-opacity=".16"/><stop offset="1" stop-color="#7d5cff" stop-opacity="0"/></radialGradient>
  <radialGradient id="disk"><stop offset=".3" stop-color="#ffffff"/><stop offset=".45" stop-color="#ffe2b8"/><stop offset=".65" stop-color="#ff9a6b" stop-opacity=".9"/><stop offset=".85" stop-color="#c04f9e" stop-opacity=".5"/><stop offset="1" stop-color="#7d5cff" stop-opacity="0"/></radialGradient>
  <linearGradient id="moonshade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8f86d6" stop-opacity=".35"/><stop offset=".25" stop-color="#8f86d6" stop-opacity="0"/></linearGradient>
</defs>
<svg width="100%" height="100%" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
  <rect width="1600" height="1000" fill="url(#sky)"/>
  <g class="neb"><ellipse cx="330" cy="320" rx="460" ry="280" fill="url(#nebA)"/></g>
  <g class="neb neb1"><ellipse cx="1260" cy="700" rx="480" ry="300" fill="url(#nebB)"/></g>
  <g class="neb neb2"><ellipse cx="860" cy="220" rx="560" ry="260" fill="url(#nebC)"/></g>
  <g transform="rotate(-30 800 500)"><rect x="-300" y="380" width="2200" height="240" fill="url(#milky)"/></g>
  ${band}
  ${field}
  ${sparkle(560, 140, 1.1, '#ffffff')}${sparkle(1180, 90, 0.9, '#cfe0ff')}${sparkle(1460, 470, 0.8, '#ffe9c7')}${sparkle(140, 520, 0.9, '#e6d9ff')}
  <g class="shoot"><path d="M1180 70l140 -70" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity=".9"/></g>
  <g class="shoot shoot1"><path d="M520 60l110 -55" stroke="#cfe0ff" stroke-width="1.6" stroke-linecap="round" opacity=".8"/></g>
</svg>
${left}
${right}
</svg>`
}
