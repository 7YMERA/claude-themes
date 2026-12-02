// Deep space behind the chat, full of goofy pixel critters: a black hole slurping one who forgot to hold on, a tiny
// solar system with a critter riding a planet, a rocket with a spacewalker on a tether, a UFO beaming a critter up,
// helmeted critters doing low-gravity hops on a moon, a ringed planet with a critter napping on its ring, and the
// original orange critter typing on an asteroid in its space helmet. Night only: one palette, no mode swap.
// The sky fills any window (slice); each busy group sits in its own nested svg pinned to a corner (meet),
// so it stays in view on any window shape, clear of the words in the middle.

// the critter, my own pixel drawing: O body, S shade, H highlight, E eye, P blush
const CRITTER = [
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
// the laptop: F frame, W screen, 1-3 code lines, B base
const LAPTOP = [
  '.FFFFFFFFFF.',
  '.FWWWWWWWWF.',
  '.FW111W22WF.',
  '.FWW333WWWF.',
  '.FWW22W1.WF.',
  '.FWWWWWWWWF.',
  '.FFFFFFFFFF.',
  'BBBBBBBBBBBB',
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
const DERP = [ // googly eyes and a tongue out
  '..HHHHHHHHHO..',
  '..HOOOOOOOOS..',
  '..OEOOOOWEOS..',
  'OOOEOOOOEEOSSS',
  'OOOOOOOOOOOSSS',
  '..OOOOTTOOOS..',
  '..SSSSTTSSSS..',
  '..O.O.TT.O.O..',
  '..S.S....S.S..',
]
const SHADES = [ // too cool for space
  '..HHHHHHHHHO..',
  '..HOOOOOOOOS..',
  '..KKKKOKKKKS..',
  'OOOKKOOOKKOSSS',
  'OOOOOOOOOOOSSS',
  '..OOOOOOEEOS..',
  '..SSSSSSSSSS..',
  '..O.O....O.O..',
  '..S.S....S.S..',
]
const SLEEPY = [
  '..HHHHHHHHHO..',
  '..HOOOOOOOOS..',
  '..OOOOOOOOOS..',
  'OOOEEOOOEEOSSS',
  'OOPOOOOOOPOSSS',
  '..OOOOOOOOOS..',
  '..SSSSSSSSSS..',
  '..O.O....O.O..',
  '..S.S....S.S..',
]
const SCREAM = [ // the one going into the black hole
  'O............O',
  'O.HHHHHHHHHO.S',
  'OOHOOOOOOOOSSS',
  '..OWEOOOOWEO..',
  '..OEEOOOOEEO..',
  '..OOOOKKOOOS..',
  '..OOOOKKOOOS..',
  '..SSSSSSSSSS..',
  '..O.O....O.O..',
  '..S.S....S.S..',
]
const PLAIN = CRITTER
const PEEKER = [ // side-eye
  '..HHHHHHHHHO..',
  '..HOOOOOOOOS..',
  '..EOOOOEOOOS..',
  'OOEOOOOEOOOSSS',
  'OOOOOOOOOOOSSS',
  '..OOOOOOOOOS..',
  '..SSSSSSSSSS..',
]
const FLAG = [ // a flag with a critter face on it
  'RRRRRRRRRR',
  'RRYYYYYYRR',
  'RRYEYYEYRR',
  'RRYYYYYYRR',
  'RRRRRRRRRR',
]
const ZED = ['ZZZZZ', '...Z.', '..Z..', '.Z...', 'ZZZZZ']

const INK = { E: '#2b1d18', P: '#f2a08a', W: '#ffffff', T: '#e8657a', K: '#1d1820', Y: '#ffd35c', R: '#e8657a', G: '#7fc8f0', Z: '#ffe9b8', F: '#2e2838', B: '#2e2838', '1': '#d97757', '2': '#9cc48a', '3': '#c7b0ea' }
const SCREEN = { W: '#ffe6c2' }
const COATS = {
  lilac: { O: '#b9a3e3', S: '#9580c4', H: '#d2c2f2' },
  mint: { O: '#8fcfb0', S: '#68ac8c', H: '#b2e3c9' },
  peach: { O: '#f2b38f', S: '#d58f69', H: '#f9cdb0' },
  orange: { O: '#d97757', S: '#b65d40', H: '#ea9572' },
  pink: { O: '#f2a2b8', S: '#d27f97', H: '#f8c3d2' },
  sky: { O: '#8ec5ec', S: '#6aa5cf', H: '#b3dbf5' },
  butter: { O: '#f2d27a', S: '#d4b255', H: '#f8e3a6' },
}

// runs of one colour in a row become one rectangle, so a crowd stays small; `only` keeps just some letters
function sprite(rows, ox, oy, size, coat = {}, only) {
  const map = { ...INK, ...coat }, byFill = {}
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length;) {
      const ch = row[x], f = map[ch]
      let n = 1
      while (x + n < row.length && row[x + n] === ch) n++
      if (f && (!only || only.includes(ch))) (byFill[f] ||= []).push(`M${ox + x * size} ${oy + y * size}h${n * size}v${size}h-${n * size}z`)
      x += n
    }
  })
  return Object.entries(byFill).map(([f, d]) => `<path fill="${f}" d="${d.join('')}"/>`).join('')
}

// a glass bubble helmet with an antenna, over a 14-wide critter drawn at (x, y) in pixels of `s`
function helmet(x, y, s) {
  const cx = x + 7 * s, cy = y + 3.6 * s, r = 7.6 * s
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#bfe3ff" fill-opacity=".16" stroke="#e8f4ff" stroke-opacity=".75" stroke-width="${0.55 * s}"/>
    <path d="M${cx - r * 0.62} ${cy - r * 0.38}a${r * 0.75} ${r * 0.75} 0 0 1 ${r * 0.5}-${r * 0.42}" stroke="#ffffff" stroke-opacity=".8" stroke-width="${0.6 * s}" fill="none" stroke-linecap="round"/>
    <path d="M${cx + r * 0.35} ${cy - r * 0.93}l${s * 1.2}-${s * 3}" stroke="#e8f4ff" stroke-width="${0.4 * s}"/>
    <circle class="tw" cx="${cx + r * 0.35 + s * 1.2}" cy="${cy - r * 0.93 - s * 3}" r="${s * 0.8}" fill="#ff8f7f"/>`
}
function astronaut(pose, x, y, s, coat) {
  return `<rect x="${x + 11 * s}" y="${y + 2 * s}" width="${3.5 * s}" height="${5 * s}" rx="${s}" fill="#d8d2e6"/>` + sprite(pose, x, y, s, COATS[coat]) + helmet(x, y, s)
}

function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296) }

const CSS = `
.tw{animation:tw 5s ease-in-out infinite}
.tw1{animation-delay:1.7s}
.tw2{animation-delay:3.3s}
.bob{animation:bob 4s ease-in-out infinite}
.blink{transform-box:fill-box;transform-origin:center;animation:blink 7s infinite}
.cur{animation:cur 1.2s steps(1) infinite}
.float{animation:float 8s ease-in-out infinite}
.float2{animation:float 11s ease-in-out infinite;animation-delay:-4s}
.spin{transform-box:fill-box;transform-origin:center;animation:spin 14s linear infinite}
.spin2{transform-box:fill-box;transform-origin:center;animation:spin 60s linear infinite}
.swirl{animation:swirl 3s linear infinite}
.swirl2{animation:swirl 5s linear infinite reverse}
.pulse{transform-box:fill-box;transform-origin:center;animation:pulse 6s ease-in-out infinite}
.slurp{transform-box:fill-box;transform-origin:center;animation:slurp 12s cubic-bezier(.55,0,.9,.6) infinite}
.moonhop{animation:moonhop 3.4s ease-in-out infinite}
.beam{animation:beam 6s ease-in-out infinite}
.beamglow{animation:beamglow 6s ease-in-out infinite}
.flame{transform-box:fill-box;transform-origin:top center;animation:flame .25s ease-in-out infinite alternate}
.hover{animation:hover 5s ease-in-out infinite}
.tumble{animation:tumble 150s linear infinite}
.shoot{animation:shoot 11s linear infinite;opacity:0}
.shoot1{animation-delay:5s;animation-duration:17s}
.comet{animation:comet 26s linear infinite}
.cheer{animation:cheer 1.6s ease-in-out infinite}
.zz{animation:zz 4.5s linear infinite;opacity:0}
.zz1{animation-delay:1.5s}
.zz2{animation-delay:3s}
.peek{animation:peek 9s ease-in-out infinite}
.wave{transform-box:fill-box;transform-origin:left center;animation:wave 1.4s ease-in-out infinite}
@keyframes tw{0%,100%{opacity:.95}50%{opacity:.25}}
@keyframes bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
@keyframes blink{0%,93%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
@keyframes cur{0%{opacity:1}50%{opacity:0}}
@keyframes float{0%,100%{transform:translate(0,0) rotate(0)}50%{transform:translate(-10px,-16px) rotate(-4deg)}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes swirl{to{stroke-dashoffset:-200}}
@keyframes pulse{0%,100%{transform:scale(1);opacity:.85}50%{transform:scale(1.08);opacity:1}}
@keyframes slurp{
  0%{transform:translate(-230px,170px) rotate(0) scale(1);opacity:0}
  6%{opacity:1}
  45%{transform:translate(-120px,40px) rotate(260deg) scale(.85,.9)}
  75%{transform:translate(-30px,-10px) rotate(620deg) scale(.55,.25)}
  88%{transform:translate(0,0) rotate(900deg) scale(.08,.03);opacity:.9}
  90%,100%{transform:translate(0,0) rotate(900deg) scale(0);opacity:0}}
@keyframes moonhop{0%,20%,100%{transform:translateY(0)}55%{transform:translateY(-70px)}}
@keyframes beam{0%,15%{transform:translateY(0)}60%,72%{transform:translateY(-118px)}100%{transform:translateY(0)}}
@keyframes beamglow{0%,100%{opacity:.35}50%{opacity:.6}}
@keyframes flame{from{transform:scaleY(.75)}to{transform:scaleY(1.15)}}
@keyframes hover{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
@keyframes tumble{from{transform:translateX(0)}to{transform:translateX(-2000px)}}
@keyframes shoot{0%{transform:translate(0,0);opacity:0}2%{opacity:1}9%{transform:translate(-420px,240px);opacity:0}100%{transform:translate(-420px,240px);opacity:0}}
@keyframes comet{from{transform:translate(0,0)}to{transform:translate(-2200px,700px)}}
@keyframes cheer{0%,60%,100%{transform:translateY(0)}30%{transform:translateY(-10px)}}
@keyframes zz{0%{transform:translate(0,0);opacity:0}15%{opacity:1}100%{transform:translate(22px,-50px);opacity:0}}
@keyframes peek{0%,50%,100%{transform:translateY(0)}58%,84%{transform:translateY(-34px)}}
@keyframes wave{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(10deg)}}
`

// an ellipse as a path, so a planet can ride it with animateMotion
const orbit = (cx, cy, rx, ry) => `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0`

function sparkle(x, y, r, cls) {
  return `<path class="tw ${cls}" fill="#fff6dc" d="M${x} ${y - r}L${x + r * 0.25} ${y - r * 0.25}L${x + r} ${y}L${x + r * 0.25} ${y + r * 0.25}L${x} ${y + r}L${x - r * 0.25} ${y + r * 0.25}L${x - r} ${y}L${x - r * 0.25} ${y - r * 0.25}z"/>`
}

export function buildScene() {
  const rand = rng(4242)
  let stars = ''
  for (let i = 0; i < 170; i++) {
    const x = Math.round(rand() * 1600), y = Math.round(rand() * 1000), r = (rand() * 1.5 + 0.4).toFixed(1)
    const tint = ['#ffffff', '#ffe9c4', '#cfe3ff', '#f3d0ff'][i % 4]
    stars += `<circle class="tw tw${i % 3}" fill="${tint}" cx="${x}" cy="${y}" r="${r}"/>`
  }
  let sparkles = ''
  for (let i = 0; i < 12; i++) sparkles += sparkle(Math.round(rand() * 1600), Math.round(rand() * 900), Math.round(rand() * 5 + 5), `tw${i % 3}`)

  // the solar system: a sun peeking in at the top-left, three planets on tilted orbits
  const SX = 40, SY = 40
  const orbits = [[200, 80, 9, '#e8657a', 16], [300, 120, 15, '#7fb6e8', 30], [400, 165, 20, '#b9a3e3', 52]]
  const system = `
<svg x="0" y="0" width="100%" height="100%" viewBox="0 0 1000 625" preserveAspectRatio="xMinYMin meet" overflow="visible">
  <defs>
    <radialGradient id="sunglow"><stop offset="0" stop-color="#ffd27a" stop-opacity=".7"/><stop offset=".4" stop-color="#ff9a5a" stop-opacity=".25"/><stop offset="1" stop-color="#ff7a5a" stop-opacity="0"/></radialGradient>
    <radialGradient id="sunbody" cx=".4" cy=".4"><stop offset="0" stop-color="#fff2c4"/><stop offset=".6" stop-color="#ffc56b"/><stop offset="1" stop-color="#f28a4a"/></radialGradient>
  </defs>
  <g transform="rotate(14 ${SX} ${SY})">
    ${orbits.map(([rx, ry]) => `<ellipse cx="${SX}" cy="${SY}" rx="${rx}" ry="${ry}" fill="none" stroke="#c9b8ff" stroke-opacity=".18" stroke-dasharray="3 7"/>`).join('')}
    ${orbits.map(([rx, ry, r, c, dur], i) => `<g>
      <circle r="${r}" fill="${c}"/><circle cx="${-r * 0.35}" cy="${-r * 0.35}" r="${r * 0.35}" fill="#ffffff" opacity=".25"/>
      ${i === 2 ? `<ellipse rx="${r * 1.9}" ry="${r * 0.45}" fill="none" stroke="#f2d27a" stroke-width="3" opacity=".8" transform="rotate(-20)"/>` : ''}
      ${i === 1 ? `<g transform="rotate(-14)">${sprite(WAVE, -14, -r - 19, 2, COATS.butter)}</g>` : ''}
      <animateMotion dur="${dur}s" begin="-${i * 7}s" repeatCount="indefinite" path="${orbit(SX, SY, rx, ry)}"/>
    </g>`).join('')}
  </g>
  <circle cx="${SX}" cy="${SY}" r="190" fill="url(#sunglow)"/>
  <g class="pulse"><circle cx="${SX}" cy="${SY}" r="72" fill="url(#sunbody)"/></g>
  ${sprite(SHADES, SX + 2, SY + 4, 3, { O: '#ffd27a', S: '#f2a24a', H: '#fff0b8' }, 'KE')}
</svg>`

  // the black hole, top-right: a lensed disk around a dark heart, slurping a screaming critter
  const BX = 820, BY = 170
  const hole = `
<svg x="0" y="0" width="100%" height="100%" viewBox="0 0 1000 625" preserveAspectRatio="xMaxYMin meet" overflow="visible">
  <defs>
    <radialGradient id="lens"><stop offset=".25" stop-color="#ffb070" stop-opacity=".45"/><stop offset=".5" stop-color="#b04a8a" stop-opacity=".18"/><stop offset="1" stop-color="#3a1f6a" stop-opacity="0"/></radialGradient>
    <linearGradient id="disk" x1="0" x2="1"><stop offset="0" stop-color="#ff7a5a"/><stop offset=".5" stop-color="#fff0c0"/><stop offset="1" stop-color="#c05aa8"/></linearGradient>
    <clipPath id="back"><rect x="${BX - 260}" y="${BY - 200}" width="520" height="200"/></clipPath>
    <clipPath id="front"><rect x="${BX - 260}" y="${BY}" width="520" height="200"/></clipPath>
  </defs>
  <circle cx="${BX}" cy="${BY}" r="230" fill="url(#lens)"/>
  <g transform="rotate(-14 ${BX} ${BY})">
    <g clip-path="url(#back)">
      <ellipse cx="${BX}" cy="${BY}" rx="170" ry="36" fill="none" stroke="url(#disk)" stroke-width="16" opacity=".85"/>
      <ellipse class="swirl" cx="${BX}" cy="${BY}" rx="150" ry="30" fill="none" stroke="#fff4d6" stroke-width="3" stroke-dasharray="40 30" opacity=".6"/>
    </g>
    <path d="M${BX - 84} ${BY}a84 84 0 0 1 168 0" fill="none" stroke="#ffb070" stroke-width="34" opacity=".18"/>
    <path d="M${BX - 76} ${BY}a76 76 0 0 1 152 0" fill="none" stroke="url(#disk)" stroke-width="20" opacity=".95"/>
    <path d="M${BX - 64} ${BY}a64 64 0 0 1 128 0" class="swirl2" fill="none" stroke="#fff4d6" stroke-width="2" stroke-dasharray="20 14" opacity=".7"/>
    <path d="M${BX - 74} ${BY}a74 74 0 0 0 148 0" fill="none" stroke="#ff9a6a" stroke-width="4" opacity=".5"/>
  </g>
  <g class="slurp">${sprite(SCREAM, BX - 21, BY - 15, 3, COATS.pink)}</g>
  <circle cx="${BX}" cy="${BY}" r="60" fill="#000000"/>
  <circle cx="${BX}" cy="${BY}" r="61" fill="none" stroke="#ffe7b8" stroke-width="2" opacity=".9"/>
  <g transform="rotate(-14 ${BX} ${BY})" clip-path="url(#front)">
    <ellipse cx="${BX}" cy="${BY}" rx="170" ry="36" fill="none" stroke="url(#disk)" stroke-width="16"/>
    <ellipse class="swirl" cx="${BX}" cy="${BY}" rx="150" ry="30" fill="none" stroke="#fff4d6" stroke-width="3" stroke-dasharray="40 30" opacity=".7"/>
  </g>
  <g class="float2">
    ${astronaut(SHADES, 600, 300, 3, 'lilac')}
    <g transform="translate(600 290)"><path d="M-6 -10h34v14h-34z" fill="#fff6e8"/><path d="M4 4l-4 8l10-8z" fill="#fff6e8"/>
      <text x="11" y="1" font-family="monospace" font-size="10" font-weight="bold" fill="#2b1d18" text-anchor="middle">brb</text></g>
  </g>
</svg>`

  // bottom-left: a grey moon with a rocket, a spacewalker on a tether, a UFO beaming a critter up, and low-gravity hoppers
  const moon = `
<svg x="0" y="0" width="100%" height="100%" viewBox="0 0 1000 625" preserveAspectRatio="xMinYMax meet" overflow="visible">
  <defs>
    <linearGradient id="moonfill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a93b4"/><stop offset="1" stop-color="#4a4466"/></linearGradient>
    <linearGradient id="ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9cf0c4" stop-opacity=".7"/><stop offset="1" stop-color="#9cf0c4" stop-opacity=".05"/></linearGradient>
  </defs>
  <g class="hover">
    <g transform="translate(90 250)">
      <path d="M30 -70C52 -40 60 0 56 60H4C0 0 8 -40 30 -70z" fill="#eeeaf6"/>
      <path d="M30 -70C40 -56 46 -44 50 -30H10C14 -44 20 -56 30 -70z" fill="#e8657a"/>
      <path d="M4 40L-16 72L6 64zM56 40L76 72L54 64z" fill="#e8657a"/>
      <circle cx="30" cy="4" r="15" fill="#3a3456" stroke="#b9b2cc" stroke-width="4"/>
      ${sprite(PLAIN.slice(0, 7), 20, -3, 1.45, COATS.peach)}
      <g class="flame"><path d="M12 60Q30 120 48 60z" fill="#ffb347"/><path d="M20 60Q30 98 40 60z" fill="#fff2b0"/></g>
    </g>
    <path d="M146 262C200 250 230 300 268 318" fill="none" stroke="#e8f4ff" stroke-opacity=".6" stroke-width="2" stroke-dasharray="5 4"/>
    <g transform="rotate(-18 290 320)">${astronaut(WAVE, 268, 306, 3, 'mint')}</g>
  </g>
  <g transform="translate(400 330)">
    <path class="beamglow" d="M-22 14L-70 210H70L22 14z" fill="url(#ray)"/>
    <g class="beam">${sprite(DERP, -21, 178, 3, COATS.sky)}</g>
    <g class="hover" style="animation-duration:3s">
      <ellipse cx="0" cy="-6" rx="26" ry="22" fill="#bfe3ff" fill-opacity=".3" stroke="#e8f4ff" stroke-opacity=".7"/>
      ${sprite(SHADES.slice(0, 7), -14, -22, 2, COATS.mint)}
      <ellipse cx="0" cy="6" rx="62" ry="15" fill="#8f86ad"/><ellipse cx="0" cy="2" rx="50" ry="9" fill="#b9b2cc"/>
      <circle class="tw" cx="-36" cy="10" r="3.5" fill="#ffd35c"/><circle class="tw tw1" cx="0" cy="13" r="3.5" fill="#ff8f7f"/><circle class="tw tw2" cx="36" cy="10" r="3.5" fill="#9cf0c4"/>
    </g>
  </g>
  <path d="M-60 625V552C120 520 360 525 600 625z" fill="url(#moonfill)"/>
  <ellipse cx="90" cy="575" rx="34" ry="8" fill="#3e3858" opacity=".6"/><ellipse cx="300" cy="566" rx="22" ry="5" fill="#3e3858" opacity=".6"/><ellipse cx="200" cy="604" rx="40" ry="9" fill="#3e3858" opacity=".5"/>
  <path d="M420 546v-78" stroke="#d8d2e6" stroke-width="3"/>
  <g class="wave">${sprite(FLAG, 421, 468, 4)}</g>
  ${['butter', 'pink', 'sky', 'peach'].map((c, i) => `<g class="moonhop" style="animation-delay:${(-i * 0.85).toFixed(2)}s">${astronaut(i % 2 ? PLAIN : WAVE, 150 + i * 58, 540 - (i % 2 ? 27 : 30) - (i === 3 ? 4 : 0), 3, c)}</g>`).join('')}
</svg>`

  // bottom-right: a ringed planet with a napping critter, and an asteroid where the original critter types away
  const P = 6, cx = 878, cy = 466
  const zeds = [0, 1, 2].map(i => `<g class="zz zz${i}">${sprite(ZED, 858, 296, 3)}</g>`).join('')
  const corner = `
<svg x="0" y="0" width="100%" height="100%" viewBox="0 0 1000 625" preserveAspectRatio="xMaxYMax meet" overflow="visible">
  <defs>
    <radialGradient id="ringed" cx=".35" cy=".35"><stop offset="0" stop-color="#f6c38f"/><stop offset=".7" stop-color="#d47a7a"/><stop offset="1" stop-color="#7a3f78"/></radialGradient>
    <radialGradient id="lamp"><stop offset="0" stop-color="#ffd9a0" stop-opacity=".4"/><stop offset="1" stop-color="#ffd9a0" stop-opacity="0"/></radialGradient>
    <clipPath id="rback"><rect x="700" y="200" width="400" height="130"/></clipPath>
    <clipPath id="rfront"><rect x="700" y="330" width="400" height="130"/></clipPath>
  </defs>
  <g transform="rotate(-16 900 330)">
    <g clip-path="url(#rback)"><ellipse cx="900" cy="330" rx="128" ry="28" fill="none" stroke="#f2d27a" stroke-width="10" opacity=".75"/><ellipse cx="900" cy="330" rx="108" ry="22" fill="none" stroke="#c9a2e0" stroke-width="6" opacity=".7"/></g>
    <circle cx="900" cy="330" r="62" fill="url(#ringed)"/>
    <path d="M846 312q54 12 108 0M842 336q58 12 116 0" stroke="#ffffff" stroke-opacity=".15" stroke-width="6" fill="none"/>
    <g clip-path="url(#rfront)"><ellipse cx="900" cy="330" rx="128" ry="28" fill="none" stroke="#f2d27a" stroke-width="10" opacity=".9"/><ellipse cx="900" cy="330" rx="108" ry="22" fill="none" stroke="#c9a2e0" stroke-width="6" opacity=".85"/></g>
    ${sprite(SLEEPY, 820, 325, 3, COATS.butter)}
    ${zeds}
  </g>
  <path d="M700 548C716 520 790 518 850 522S970 514 1010 528L1030 600C980 650 770 650 716 604z" fill="#5d5275"/>
  <path d="M700 548C716 520 790 518 850 522S970 514 1010 528L1014 545C960 538 790 536 700 552z" fill="#7a6e94"/>
  <ellipse cx="760" cy="580" rx="18" ry="6" fill="#463d5e"/><ellipse cx="960" cy="596" rx="24" ry="7" fill="#463d5e"/>
  <g class="peek">${sprite(PEEKER, 706, 556, 3, COATS.lilac)}</g>
  <g transform="translate(786 492)">
    <circle cx="30" cy="18" r="56" fill="url(#lamp)"/>
    ${sprite(LAPTOP, 0, 0, 5, SCREEN)}
    <rect class="cur" x="40" y="20" width="5" height="5" fill="#d97757"/>
  </g>
  <g class="bob">
    <rect x="${cx + 11 * P}" y="${cy + 2 * P}" width="${3.5 * P}" height="${5 * P}" rx="${P}" fill="#d8d2e6"/>
    ${sprite(CRITTER, cx, cy, P, COATS.orange, 'OSHP')}
    <g class="blink">${sprite(CRITTER, cx, cy, P, COATS.orange, 'E')}</g>
    ${helmet(cx, cy, P)}
  </g>
  ${['lilac', 'butter', 'mint', 'pink', 'peach'].map((c, i) => `<g class="cheer" style="animation-delay:${(i * 0.27).toFixed(2)}s">${sprite(i % 2 ? PLAIN : WAVE, 742 + i * 46, 612 - (i % 2 ? 27 : 30), 3, COATS[c])}</g>`).join('')}
</svg>`

  return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
<style>${CSS}</style>
<svg width="100%" height="100%" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="space" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#06051a"/><stop offset=".55" stop-color="#110b2c"/><stop offset="1" stop-color="#1c1038"/></linearGradient>
    <radialGradient id="neb1"><stop offset="0" stop-color="#8a3fb0" stop-opacity=".42"/><stop offset="1" stop-color="#8a3fb0" stop-opacity="0"/></radialGradient>
    <radialGradient id="neb2"><stop offset="0" stop-color="#2f8faa" stop-opacity=".3"/><stop offset="1" stop-color="#2f8faa" stop-opacity="0"/></radialGradient>
    <radialGradient id="neb3"><stop offset="0" stop-color="#d0487e" stop-opacity=".26"/><stop offset="1" stop-color="#d0487e" stop-opacity="0"/></radialGradient>
    <linearGradient id="tail" x1="0" x2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient>
    <linearGradient id="ctail" x1="0" x2="1"><stop offset="0" stop-color="#bff3ff" stop-opacity=".8"/><stop offset="1" stop-color="#bff3ff" stop-opacity="0"/></linearGradient>
  </defs>
  <rect width="1600" height="1000" fill="url(#space)"/>
  <ellipse cx="1080" cy="720" rx="560" ry="280" fill="url(#neb1)"/>
  <ellipse cx="380" cy="380" rx="460" ry="260" fill="url(#neb2)"/>
  <ellipse cx="820" cy="140" rx="420" ry="180" fill="url(#neb3)"/>
  <path d="M-100 820C300 620 700 560 1700 300" stroke="#c9b8ff" stroke-opacity=".05" stroke-width="160" fill="none"/>
  ${stars}
  ${sparkles}
  <g class="shoot"><path d="M1300 120h90" stroke="url(#tail)" stroke-width="2.5" transform="rotate(-30 1300 120)"/></g>
  <g class="shoot shoot1"><path d="M900 60h70" stroke="url(#tail)" stroke-width="2" transform="rotate(-30 900 60)"/></g>
  <g class="comet"><g transform="translate(1750 420) rotate(-17.6)"><path d="M0 -6L180 -1V1L0 6z" fill="url(#ctail)"/><circle r="7" fill="#e8fbff"/></g></g>
  <g class="tumble"><g transform="translate(1700 520)"><g class="spin">${astronaut(DERP, 0, 0, 3, 'peach')}</g></g></g>
</svg>
${system}
${hole}
${moon}
${corner}
</svg>`
}
