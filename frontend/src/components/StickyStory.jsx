import { useEffect, useRef, useState } from 'react'
import './StickyStory.css'

// Exact Figma step copy for the 6 floors of node 66:637.
const STEPS = [
  {
    label: 'PLANNER',
    heading: 'A research team in a single call',
    body: 'A planner splits your question into focused sub-questions.',
    chip: 'MAX_SUB_QUESTIONS=5',
  },
  {
    label: 'RETRIEVERS',
    heading: 'Web and academic, in parallel',
    body: 'Search the live web and peer-reviewed papers at the same time, plus your own files.',
    chip: 'MODE=hybrid',
  },
  {
    label: 'READERS',
    heading: 'Every page, read in full',
    body: 'Pages and PDFs are extracted; blocked pages fall back to abstracts.',
    chip: 'ABSTRACT_FALLBACK=on',
  },
  {
    label: 'FILTER',
    heading: 'Only the passages that answer the question',
    body: 'Noise is removed and the top passages are kept.',
    chip: 'KEPT 6 OF 25',
  },
  {
    label: 'WRITER',
    heading: 'Every claim cites a source',
    body: 'Each sentence is traced back to a numbered source.',
    chip: 'CITATIONS=[1][2]',
  },
  {
    label: 'CRITIC',
    heading: 'Checked before you see it',
    body: 'A critic scores coverage, citations, and depth, and sends weak parts back for another pass.',
    chip: 'MAX_CRITIC_ITERATIONS=2',
  },
]

// Maps the 8 scroll chapters (0=roof, 1..6=floors 0..5, 7=export) onto the 6 Figma steps so no scroll frame is blank.
const chapterToStep = (chapter) => Math.max(0, Math.min(STEPS.length - 1, chapter - 1))

// Exact building scene & animation data from the attached sticky-story component.
const QUESTIONS = [
  'Deep-sea mining environmental debate',
  'Nuclear power revival by big tech',
  'Quantum error correction recent milestones',
  'Real-world adoption of humanoid robots',
]
const N = '#212A4B'
const B = '#3E302F'
const L = '#CBD9E6'
const M = '#86A1CB'
const W = '#F6F1DC'
const P = '#F6F4ED'
const R = (x, y, w, h, f, s) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"${s ? ` stroke="${N}" stroke-width="3"` : ''}/>`
const T = (x, y, s, f = N, z = 10, id = '') =>
  `<text ${id && `id="${id}"`} x="${x}" y="${y}" fill="${f}" font-size="${z}">${s}</text>`
const tag = (x, y, s, w = s.length * 6.4 + 10) =>
  R(x - w / 2, y - 11, w, 16, P) + R(x - w / 2, y + 4, w, 1, M) + T(x, y, s)
const doc = (x, y, c = M) =>
  R(x, y, 18, 23, P, 1) +
  R(x + 2, y + 2, 14, 4, c) +
  R(x + 4, y + 10, 10, 2, L) +
  R(x + 4, y + 15, 8, 2, L)
const D = (d) => `style="animation-delay:-${d}s"`
const C = (cls, d, q) => `<g class="${cls}" ${D(d)}>${q}</g>`
const line = (d, c, w = 3) =>
  `<path class="run" d="${d}" stroke="${c}" stroke-width="${w}"/>`
const bot0 = (x, y, c = M) =>
  R(x + 9, y, 4, 5, c) +
  R(x, y + 5, 22, 16, P, 1) +
  R(x + 4, y + 9, 14, 8, B) +
  `<g class="eyes">${R(x + 6, y + 11, 3, 3, P) + R(x + 13, y + 11, 3, 3, P)}</g>` +
  R(x + 4, y + 22, 14, 11, c, 1) +
  R(x + 4, y + 34, 5, 5, N) +
  R(x + 13, y + 34, 5, 5, N)
const bot = (x, y, c) => C('bob', (x % 7) / 5, bot0(x, y, c))
const desk = (x, w = 72) =>
  R(x, 115, w, 5, N) + R(x + 5, 120, 3, 20, N) + R(x + w - 8, 120, 3, 20, N)
const screen = (x, y) =>
  R(x, y, 32, 26, L, 1) +
  C('type', (x % 11) / 7, R(x + 5, y + 5, 21, 3, M)) +
  C('type', (x % 5) / 4 + 0.6, R(x + 5, y + 11, 15, 3, N)) +
  C('type', (x % 9) / 6 + 1, R(x + 5, y + 17, 19, 3, M)) +
  C('blink', (x % 3) / 3, R(x + 25, y + 17, 3, 4, B)) +
  R(x + 14, y + 27, 4, 6, N)
const A = (f, at, s, o = {}) =>
  `<g class="a" data-f="${f}" data-at="${at}" data-d="${o.d || 0.4}" data-from="${o.from || '0,0'}" data-to="${o.to || '0,0'}" data-go="${o.go ?? 999}" data-end="${o.end ?? 999}">${s}</g>`
const many = (n, fn) => [...Array(n).keys()].map(fn).join('')

const floorY = (i) => 120 + i * 150
const lamps = (x) => R(x, 0, 3, 12, N) + R(x - 10, 12, 23, 6, N)

function buildTowerSvg() {
  const floors = []
  // 0 Planner
  floors[0] =
    R(132, 24, 4, 30, N) +
    R(136, 30, 6, 24, M) +
    R(143, 36, 8, 18, B) +
    R(128, 54, 40, 3, N) +
    R(212, 18, 220, 92, L, 1) +
    R(318, 110, 6, 24, N) +
    desk(122) +
    bot(130, 80) +
    screen(160, 82) +
    bot(530, 101) +
    A(0, 1.6, R(551, 110, 26, 3, N)) +
    A(0, 0.2, doc(313, 28), { from: '-238,60', d: 0.7, end: 1 }) +
    A(
      0,
      1,
      R(321, 38, 2, 18, N) +
        R(251, 55, 142, 3, N) +
        many(4, (i) => R(250 + i * 47, 55, 3, 12, N)),
    ) +
    many(4, (i) =>
      A(0, 1.4 + i * 0.15, doc(242 + i * 47, 68) + tag(251 + i * 47, 104, 'Q' + (i + 1)), {
        from: `${63 - i * 47},-25`,
        go: 3.4 + i * 0.1,
        to: `${-167 - i * 47},28`,
        end: 4.3 + i * 0.1,
      }),
    )
  // 1 Retrieval
  floors[1] =
    many(4, (i) => {
      const x = 122 + i * 118
      const off = i === 3
      return `<g opacity="${off ? 0.35 : 1}">${doc(x + 25, 20) + desk(x) + bot(x + 4, 80) + screen(x + 34, 82) + tag(x + 36, 64, ['WEB', 'ACADEMIC', 'LOCAL DOCS', 'MCP'][i])}</g>`
    }) +
    tag(550, 14, 'OPTIONAL') +
    many(9, (k) => {
      const i = k % 3
      const x = 200 + i * 118
      return A(1, 0.6 + k * 0.25, doc(x, 88), {
        from: '0,0',
        to: `${((k * 3) % 9) - 4},-45`,
        go: 1 + k * 0.25,
        end: 3.6,
      })
    }) +
    A(1, 0.8, tag(156, 12, 'Tavily')) +
    A(1, 1.1, tag(276, 12, 'Papers API')) +
    A(1, 1.4, tag(394, 12, 'your files')) +
    A(1, 3.6, doc(200, 24) + doc(318, 24) + doc(436, 24), { go: 4, to: '-100,20', end: 4.7 })
  // 2 Reader
  floors[2] =
    desk(150, 190) +
    bot(182, 80) +
    R(578, 50, 12, 44, N) +
    many(
      4,
      (i) =>
        R(360 + i * 54, 108, 44, 32, i === 3 ? L : M, 1) +
        tag(382 + i * 54, 128, ['PDF', 'HTML', 'JS', 'SNIPPET'][i], 42),
    ) +
    many(8, (i) =>
      A(2, 0.3 + i * 0.3, doc(373 + (i % 3) * 54, 82), {
        from: `${200 - (i % 3) * 54},-22`,
        d: 0.8,
        end: 3.8,
      }),
    ) +
    A(2, 1.8, R(532, 44, 18, 16, B, 1) + R(536, 36, 10, 9, 'none', 1), { end: 3.8 }) +
    A(2, 2.2, doc(535, 82, B), { from: '40,-30', d: 0.7 }) +
    A(2, 2.9, tag(520, 36, 'ABSTRACT ONLY')) +
    A(2, 3.8, doc(240, 88) + doc(250, 82) + doc(260, 76), {
      from: '170,0',
      go: 4.3,
      to: '-168,0',
      end: 5,
    })
  // 3 Filter
  floors[3] =
    R(118, 112, 466, 9, N) +
    many(10, (i) => R(128 + i * 48, 121, 4, 19, N)) +
    R(372, 30, 6, 82, N) +
    R(432, 30, 6, 82, N) +
    R(366, 24, 78, 10, N) +
    `<rect id="beam" x="403" y="34" width="4" height="78" fill="${M}"/>` +
    R(225, 100, 52, 40, M, 1) +
    bot(462, 73) +
    many(8, (i) => {
      const bad = i % 3 === 1
      const at = 0.3 + i * 0.38
      const x = bad ? 242 : 128 + (i - Math.ceil(i / 3)) * 19
      return A(3, at, doc(x, 89, bad ? B : M) + T(x + 9, 85, 'C' + (i + 1), N, 9), {
        from: `${560 - x},0`,
        d: 1,
        go: bad ? at + 1.05 : 4.8,
        to: bad ? '0,30' : '-80,0',
        end: bad ? at + 1.4 : 5.3,
      })
    }) +
    R(225, 100, 52, 40, M, 1) +
    tag(182, 32, 'KEPT 0 OF 25', 96).replace('<text ', '<text id="kept" ') +
    A(3, 1, tag(300, 60, 'DEDUPE'), { end: 2 }) +
    A(3, 2, tag(300, 60, 'BM25'), { end: 3 }) +
    A(3, 3, tag(300, 60, 'RERANK'))
  // 4 Writer
  floors[4] =
    R(122, 18, 96, 88, L, 1) +
    desk(240, 86) +
    bot(262, 80) +
    screen(286, 84) +
    R(352, 10, 128, 126, P, 1) +
    R(362, 18, 70, 7, N) +
    R(492, 56, 88, 66, L, 1) +
    many(5, (i) => A(4, 0.2 + i * 0.15, doc(132 + (i % 3) * 28, 26 + ((i / 3) | 0) * 36), { from: '-60,40' })) +
    many(9, (i) => A(4, 1 + i * 0.25, R(362, 34 + i * 9, [92, 80, 98, 74, 86][i % 5], 3, M))) +
    many(
      3,
      (i) =>
        A(4, 3.3 + i * 0.2, R(460, 31 + i * 27, 16, 11, P) + T(468, 40 + i * 27, `[C${i + 1}]`, N, 8), {
          end: 4.3 + i * 0.2,
        }) + A(4, 4.3 + i * 0.2, T(468, 40 + i * 27, `[${i + 1}]`, N, 10)),
    ) +
    A(4, 4.9, T(398, 128, 'References', N, 9)) +
    many(4, (i) =>
      A(
        4,
        5 + i * 0.2,
        R(498, 64 + i * 14, 76, 9, P) + R(522, 64 + i * 14, 2, 9, M) + R(548, 64 + i * 14, 2, 9, M),
      ),
    ) +
    A(5, 3, R(360, 59, 102, 8, B) + tag(536, 40, 'CITATION FIXED', 92))
  // 5 Critic
  const meter = (i) =>
    T(160, 33 + i * 26, ['Coverage', 'Citations', 'Depth'][i], N, 10) +
    R(204, 24 + i * 26, 100, 11, P, 1) +
    `<rect id="m${i}" x="206" y="26" width="0" height="7" transform="translate(0,${i * 26})" fill="${M}"/>` +
    T(322, 34 + i * 26, '', N, 11, 'v' + i)
  floors[5] =
    many(3, meter) +
    desk(350, 100) +
    bot(382, 80, B) +
    R(532, 104, 58, 30, M, 1) +
    A(5, 1.4, tag(430, 30, 'REVISE DRAFT  1/2'), { end: 5 }) +
    A(5, 1.6, tag(505, 98, 'RESEARCH MORE → floor 2', 150)) +
    A(
      5,
      5.8,
      `<g transform="rotate(-8 448 66)">${R(398, 52, 100, 28, P, 1) + T(448, 72, 'APPROVE', N, 17)}</g>`,
      { from: '0,-50', d: 0.15 },
    ) +
    many(3, (i) =>
      A(
        6,
        0.3 + i * 0.4,
        R(540, 108, 42, 24, P, 1) + R(540, 108, 42, 6, M) + T(561, 125, ['.md', '.docx', '.pdf'][i]),
        { from: '-20,0', go: 0.8 + i * 0.4, d: 0.6, to: `${74 - i * 44},8` },
      ),
    )

  // ambient motion on each floor
  floors[0] +=
    many(3, (i) => C('type', i * 0.5, R(224, 24 + i * 8, 50 - i * 10, 3, M))) +
    C('blink', 0, R(418, 24, 6, 6, B))
  floors[2] +=
    line('M590 94H660', N, 5) +
    C('float', 0, doc(612, 62)) +
    C('float', 1.2, doc(638, 66, B)) +
    many(4, (i) => C('blink', i * 0.27, R(379 + i * 54, 111, 6, 4, N))) +
    C('blink', 0.4, R(581, 56, 6, 6, L))
  floors[3] +=
    line('M120 116H584', L, 4) +
    line('M128 135H576', M, 3) +
    C('blink', 0.3, R(372, 28, 6, 6, L)) +
    C('blink', 0.8, R(432, 28, 6, 6, B))
  floors[4] += C('blink', 0, R(456, 124, 8, 3, N))
  floors[5] +=
    many(4, (i) => C('blink', i * 0.25, R(540 + i * 12, 111, 6, 6, i % 2 ? L : P))) +
    C('float', 0.5, R(455, 92, 8, 8, M))

  return (
    R(100, 120, 500, 900, W) +
    many(380, (i) => R(122 + (i % 20) * 23 + (((i / 20) & 1) * 9), 132 + ((i / 20) | 0) * 47, 3, 3, '#E6E0C9')) +
    floors
      .map(
        (f, i) =>
          `<g transform="translate(0,${floorY(i)})">${R(110, 132, 480, 8, '#E7E1D2') + lamps(200) + lamps(500) + f + R(100, 140, 500, 10, N) + many(31, (k) => R(106 + k * 16, 143, 7, 3, M))}</g>`,
      )
      .join('') +
    R(40, 50, 64, 970, B, 1) +
    R(56, 56, 3, 960, '#3A5288') +
    R(85, 56, 3, 960, '#3A5288') +
    R(100, 112, 500, 12, N) +
    R(590, 120, 10, 900, N) +
    many(6, (i) => R(587, floorY(i) + 40, 16, 60, W, 1)) +
    R(230, 62, 150, 42, N) +
    T(305, 89, 'SYNTHEA', P, 18) +
    R(250, 104, 5, 10, N) +
    R(355, 104, 5, 10, N) +
    bot(400, 73) +
    R(470, 0, 5, 112, N) +
    R(460, 28, 25, 3, N) +
    R(462, 52, 21, 3, N) +
    `<rect id="tip" x="465" y="-12" width="15" height="15" fill="${B}"/>` +
    R(0, 1020, 660, 7, N) +
    many(33, (i) => R(i * 20, 1036, 11, 3, '#DAD6CB')) +
    // mascot lift, drawn from your robot: origin = centre of its feet
    `<path class="soft" d="M57.5 56V1016M86.5 56V1016" stroke="${L}" stroke-width="3" fill="none"/>` +
    many(3, (i) =>
      C(
        'wave',
        -i * 0.3,
        `<path d="M${458 - i * 9} ${-14 - i * 3}q-8 10 0 20M${487 + i * 9} ${-14 - i * 3}q8 10 0 20" fill="none" stroke="${M}" stroke-width="3"/>`,
      ),
    ) +
    `<g id="lift">${
      R(-28, -60, 56, 64, B, 1) +
      R(-3, -62, 6, 8, P, 1) +
      R(-20, -52, 40, 32, M, 1) +
      R(-14, -46, 28, 22, L) +
      R(-27, -42, 8, 14, L, 1) +
      R(19, -42, 8, 14, L, 1) +
      `<g class="eyes">${R(-9, -37, 4, 5, N) + R(5, -37, 4, 5, N)}</g>` +
      R(-2, -30, 4, 2, N) +
      R(-14, -19, 28, 16, M, 1) +
      R(-9, -15, 5, 5, B) +
      R(-2, -15, 5, 5, P) +
      R(5, -15, 5, 5, L) +
      R(-12, -3, 9, 5, N) +
      R(3, -3, 9, 5, N)
    }<g id="held">${doc(-9, -86)}</g></g>` +
    `<g id="fall">${doc(63, 0) + R(96, 2, 272, 20, P, 1) + T(232, 16, '', N, 10, 'q')}</g>`
  )
}

// Sky clouds and birds behind the sticky story section
const SHAPES = [
  [
    [10, 0, 8],
    [6, 4, 18],
    [2, 8, 30],
    [0, 12, 36],
  ],
  [
    [8, 4, 10],
    [24, 0, 14],
    [6, 8, 36],
    [0, 12, 52],
    [4, 16, 44],
  ],
  [
    [14, 0, 10],
    [10, 4, 20],
    [30, 8, 16],
    [4, 8, 28],
    [0, 12, 54],
    [8, 16, 36],
  ],
  [
    [6, 0, 12],
    [0, 4, 30],
    [10, 8, 26],
  ],
  [
    [20, 0, 16],
    [14, 4, 30],
    [42, 8, 18],
    [8, 8, 36],
    [2, 12, 64],
    [0, 16, 70],
    [10, 20, 50],
  ],
]
const CLOUDS = [
  [1, 6, 150, 140, 4],
  [0, 14, 70, 100, 22],
  [4, 3, 230, 190, 38],
  [3, 27, 60, 90, 55],
  [2, 19, 170, 160, 68],
  [0, 40, 96, 125, 84],
  [3, 52, 120, 150, 12],
  [1, 66, 80, 115, 47],
  [2, 78, 130, 175, 73],
  [4, 90, 160, 200, 28],
]
const BIRDS = [
  [11, 22, 34, 30],
  [13, 16, 34, 27],
  [9, 14, 34, 25],
  [33, 18, 46, 72],
  [35, 13, 46, 69],
  [62, 15, 55, 8],
]

function buildSkyMarkup() {
  const place = (dur, x) =>
    `animation-duration:${dur}s;animation-delay:-${((x + 16) / 120) * dur}s;left:${x}%`
  return (
    '<svg width="0" height="0"><linearGradient id="cg" x1="0" y1="0" x2="0" y2="24" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#B9CCE3"/></linearGradient></svg>' +
    CLOUDS.map(([n, y, w, d, x]) => {
      const r = SHAPES[n]
      const vw = Math.max(...r.map((a) => a[0] + a[2]))
      const vh = Math.max(...r.map((a) => a[1])) + 4
      return `<svg viewBox="0 0 ${vw} ${vh}" width="${w}" style="top:${y}%;${place(d, x)}">${r.map((a) => R(a[0], a[1], a[2], 4.2, 'url(#cg)')).join('')}</svg>`
    }).join('') +
    BIRDS.map(
      ([y, w, d, x]) =>
        `<svg viewBox="0 0 14 8" width="${w}" style="top:${y}%;${place(d, x)}"><g class="wing">${[
          [0, 0],
          [2, 2],
          [4, 4],
          [8, 4],
          [10, 2],
          [12, 0],
        ]
          .map((a) => R(a[0], a[1], 2, 2, N))
          .join('')}</g><g class="wing b">${[
          [0, 6],
          [2, 5],
          [4, 4],
          [8, 4],
          [10, 5],
          [12, 6],
        ]
          .map((a) => R(a[0], a[1], 2, 2, N))
          .join('')}</g>${R(6, 4, 2, 3, N)}</svg>`,
    ).join('')
  )
}

const UNITS = [1, 1, 1, 1, 1, 1, 2, 1]
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v))
const feet = (i) => (i < 0 ? 112 : floorY(i) + 136)

export default function StickyStory() {
  const storyRef = useRef(null)
  const svgRef = useRef(null)
  const skyRef = useRef(null)
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    const story = storyRef.current
    const svg = svgRef.current
    const sky = skyRef.current
    if (!story || !svg || !sky) return

    svg.innerHTML = buildTowerSvg()
    sky.innerHTML = buildSkyMarkup()

    const $ = (id) => svg.querySelector(`#${id}`)
    const els = [...svg.querySelectorAll('.a')]
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let chapter = -1
    let start = 0
    let liftY = 112
    let camY = -60
    let last = 0
    let rafId = 0

    function frame(now) {
      rafId = requestAnimationFrame(frame)
      const box = story.getBoundingClientRect()
      if (box.bottom < 0 || box.top > window.innerHeight) return

      const maxScroll = Math.max(1, box.height - window.innerHeight)
      let p = clamp(-box.top / maxScroll) * 9
      let c = 0
      while (c < 7 && p >= UNITS[c]) {
        p -= UNITS[c]
        c++
      }

      if (c !== chapter) {
        chapter = c
        start = now
        setActiveStep(chapterToStep(c))
      }

      const t = still ? 500 : (now - start) / 1000
      const dt = Math.min(now - last || 16, 50)
      last = now
      const cur = c - 1
      const time = (f) => (f < cur ? 500 : f === cur ? t : still ? 500 : -1)

      for (const e of els) {
        const d = e.dataset
        const x = time(+d.f)
        const k = clamp((x - +d.at) / +d.d)
        const g = clamp((x - +d.go) / 0.6)
        const a = d.from.split(',').map(Number)
        const b = d.to.split(',').map(Number)
        e.style.display = x >= +d.at && x < +d.end ? '' : 'none'
        const q = Math.round(k * 10) / 10
        e.setAttribute(
          'transform',
          `translate(${a[0] * (1 - q) + b[0] * g},${a[1] * (1 - q) + b[1] * g})`,
        )
      }

      // lift, including the Critic loop back up to the Writer
      let target = feet(Math.min(cur, 5))
      if (c === 6 && t > 2 && t < 4) target = feet(4)
      liftY += still ? target - liftY : (target - liftY) * (1 - Math.exp(-dt / 180))
      $('lift')?.setAttribute('transform', `translate(72,${liftY})`)

      const heldEl = $('held')
      if (heldEl) heldEl.style.display = c === 0 ? (t % 2.8 > 1 && !still ? '' : 'none') : ''

      const ft = t % 2.8
      const fk = clamp(ft)
      const fallEl = $('fall')
      if (fallEl) {
        fallEl.style.display = c === 0 && !still && ft < 2.3 ? '' : 'none'
        fallEl.setAttribute('transform', `translate(0,${-90 + fk * fk * 116})`)
      }

      const qEl = $('q')
      if (qEl) qEl.textContent = QUESTIONS[Math.floor(t / 2.8) % QUESTIONS.length]

      // camera
      const W0 = svg.clientWidth || 1
      const H0 = svg.clientHeight || 1
      const vw = 660
      const vh = (vw * H0) / W0
      const goal = vh >= 1140 ? -70 : clamp(liftY - vh * (c === 0 ? 0.4 : 0.6), -110, 1055 - vh)
      camY += still ? goal - camY : (goal - camY) * (1 - Math.exp(-dt / 220))
      svg.setAttribute('viewBox', `0 ${camY} ${vw} ${vh}`)

      // counter, scores, idle motion
      const ft3 = time(3)
      const keptEl = $('kept')
      if (keptEl) keptEl.textContent = `KEPT ${Math.round(6 * clamp((ft3 - 1) / 3))} OF 25`

      const ct = time(5)
      const sc = ct >= 5 ? [8, 9, 8] : [8, 7, 8]
      sc.forEach((v, i) => {
        const on = ct > 0.3 && !(ct > 4.6 && ct < 5)
        const meterEl = $('m' + i)
        if (meterEl) {
          meterEl.setAttribute('width', on ? v * 9.6 : 0)
          meterEl.setAttribute('fill', i === 1 && v < 8 && (now / 250) & 1 ? B : M)
        }
        const valEl = $('v' + i)
        if (valEl) valEl.textContent = on ? String(v) : ''
      })

      if (!still) {
        svg
          .querySelectorAll('.cloud')
          .forEach((e, i) =>
            e.setAttribute('transform', `translate(${Math.round(Math.sin(now / 4000 + i * 2) * 18)},0)`),
          )
        svg
          .querySelectorAll('.eyes')
          .forEach((e, i) => (e.style.opacity = (now + i * 530) % 3200 < 140 ? '0' : '1'))
        const beamEl = $('beam')
        if (beamEl) beamEl.style.opacity = (now / 200) & 1 ? '1' : '0.2'
        const tipEl = $('tip')
        if (tipEl) tipEl.style.opacity = (now / 600) & 1 ? '1' : '0.5'
      }
    }

    rafId = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(rafId)
      svg.innerHTML = ''
      sky.innerHTML = ''
    }
  }, [])

  return (
    <section
      id="how-it-works"
      ref={storyRef}
      className="sticky-story"
      aria-label="How Synthea works"
    >
      <div className="sticky-story__stage">
        <div ref={skyRef} className="sticky-story__sky" aria-hidden="true" />

        <div className="sticky-story__copy">
          {STEPS.map((step, index) => (
            <article
              key={step.label}
              className={`sticky-story__article ${activeStep === index ? 'on' : ''}`.trim()}
              aria-hidden={activeStep !== index}
            >
              <p className="sticky-story__label">{step.label}</p>
              <h2 className="sticky-story__heading">{step.heading}</h2>
              <p className="sticky-story__body">{step.body}</p>
              <span className="sticky-story__chip">{step.chip}</span>
            </article>
          ))}
        </div>

        <svg
          ref={svgRef}
          className="sticky-story__art"
          preserveAspectRatio="xMidYMin meet"
          role="img"
          aria-label="Animated research building"
        />
      </div>
    </section>
  )
}
