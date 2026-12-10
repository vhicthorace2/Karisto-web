const S = {
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

function Dim({ x1, y1, x2, y2, label, vertical = false, offset = 0 }) {
  const ax = Number(x1)
  const ay = Number(y1)
  const bx = Number(x2)
  const by = Number(y2)
  const mx = (ax + bx) / 2
  const my = (ay + by) / 2
  return (
    <g className="dw-dim">
      <line x1={ax} y1={ay} x2={bx} y2={by} />
      {vertical ? (
        <>
          <path d={`M${ax - 4} ${ay + 5}L${ax} ${ay}L${ax + 4} ${ay + 5}`} />
          <path d={`M${bx - 4} ${by - 5}L${bx} ${by}L${bx + 4} ${by - 5}`} />
        </>
      ) : (
        <>
          <path d={`M${ax + 5} ${ay - 4}L${ax} ${ay}L${ax + 5} ${ay + 4}`} />
          <path d={`M${bx - 5} ${by - 4}L${bx} ${by}L${bx - 5} ${by + 4}`} />
        </>
      )}
      {label ? (
        <text
          x={vertical ? ax + 12 + Number(offset) : mx}
          y={vertical ? my : ay - 7 + Number(offset)}
          textAnchor={vertical ? 'start' : 'middle'}
        >
          {label}
        </text>
      ) : null}
    </g>
  )
}

function Balloon({ x, y, n, tx, ty }) {
  return (
    <g className="dw-balloon">
      <line x1={x} y1={y} x2={tx} y2={ty} />
      <circle cx={tx} cy={ty} r="11" />
      <text x={tx} y={ty + 4} textAnchor="middle">
        {n}
      </text>
    </g>
  )
}

/* ---------- Hero: sectioned flange housing ---------- */
export function HeroDrawing() {
  const boltPts = []
  for (let i = 0; i < 8; i++) {
    const a = (Math.PI * 2 * i) / 8 + Math.PI / 8
    boltPts.push({ cx: 210 + Math.cos(a) * 138, cy: 132 + Math.sin(a) * 58 })
  }
  const ring = (cx, cy, r) =>
    `M${cx - r} ${cy} a${r} ${r} 0 1 0 ${r * 2} 0 a${r} ${r} 0 1 0 ${-r * 2} 0 Z`
  const section = [
    'M40 54 H380 A6 6 0 0 1 386 60 V204 A6 6 0 0 1 380 210 H40 A6 6 0 0 1 34 204 V60 A6 6 0 0 1 40 54 Z',
    ring(210, 132, 26),
    ...boltPts.map((p) => ring(p.cx, p.cy, 8)),
  ].join(' ')
  return (
    <svg viewBox="0 0 470 280" className="dw" role="img" aria-label="Section drawing of a flanged housing">
      <defs>
        <pattern id="heroHatch" width="8" height="8" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="8" stroke="currentColor" strokeWidth="1" opacity=".5" />
        </pattern>
      </defs>

      <path d={section} fillRule="evenodd" fill="url(#heroHatch)" stroke="none" opacity=".6" />

      <rect x="34" y="54" width="352" height="156" rx="6" {...S} strokeWidth="2" />
      <rect x="60" y="76" width="300" height="112" rx="4" {...S} strokeWidth="1.25" opacity=".7" />

      <circle cx="210" cy="132" r="62" {...S} strokeWidth="2" />
      <circle cx="210" cy="132" r="44" {...S} strokeWidth="1.25" />
      <circle cx="210" cy="132" r="44" {...S} strokeWidth="1.25" strokeDasharray="6 5" opacity=".6" />
      <circle cx="210" cy="132" r="26" {...S} strokeWidth="2" />
      <circle cx="210" cy="132" r="14" {...S} strokeWidth="1.25" />
      {boltPts.map((p, i) => (
        <circle key={i} cx={p.cx} cy={p.cy} r="8" {...S} strokeWidth="1.5" />
      ))}

      <line x1="20" y1="132" x2="400" y2="132" {...S} strokeWidth="1" strokeDasharray="14 5 3 5" opacity=".65" />
      <line x1="210" y1="18" x2="210" y2="246" {...S} strokeWidth="1" strokeDasharray="14 5 3 5" opacity=".65" />

      <Dim x1="414" y1="54" x2="414" y2="210" label="170" vertical />
      <Dim x1="148" y1="234" x2="272" y2="234" label="Ø124 H7" />
      <Dim x1="34" y1="256" x2="386" y2="256" label="420 ±0.2" />

      <Balloon x={210} y={70} n="1" tx={44} ty={34} />
      <Balloon x={348} y={54} n="2" tx={436} ty={36} />
      <Balloon x={348} y={190} n="3" tx={436} ty={244} />
      <text className="dw-note" x="24" y="274">SECTION A–A · SCALE 1:2</text>
    </svg>
  )
}

/* ---------- Project drawings ---------- */
export function ArtArm() {
  return (
    <svg viewBox="0 0 400 260" className="dw" role="img" aria-label="Robot arm elevation">
      <rect x="44" y="214" width="128" height="20" rx="3" {...S} strokeWidth="2" />
      <path d="M74 214 L86 152 H130 L142 214" {...S} strokeWidth="1.5" />
      <circle cx="108" cy="152" r="17" {...S} strokeWidth="2" />
      <circle cx="108" cy="152" r="6" {...S} strokeWidth="1.5" />
      <g transform="translate(108 152)">
        <g className="dw-joint dw-shoulder">
          <circle r="400" fill="none" stroke="none" />
          <g transform="rotate(-42)">
            <rect x="-6" y="-13" width="136" height="26" rx="13" {...S} strokeWidth="2" />
            <line x1="14" y1="-13" x2="14" y2="13" {...S} strokeWidth="1" opacity=".5" />
            <line x1="96" y1="-13" x2="96" y2="13" {...S} strokeWidth="1" opacity=".5" />
            <circle cx="130" cy="0" r="15" {...S} strokeWidth="2" />
            <circle cx="130" cy="0" r="5" {...S} strokeWidth="1.5" />
            <g transform="translate(130 0)">
              <g className="dw-joint dw-elbow">
                <circle r="170" fill="none" stroke="none" />
                <g transform="rotate(74)">
                  <rect x="-5" y="-11" width="104" height="22" rx="11" {...S} strokeWidth="2" />
                  <circle cx="99" cy="0" r="12" {...S} strokeWidth="1.75" />
                  <g transform="translate(99 0)">
                    <path d="M0 -8 H30 L38 -18 H44" {...S} strokeWidth="2" />
                    <path d="M0 8 H30 L38 18 H44" {...S} strokeWidth="2" />
                  </g>
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>
      <line x1="108" y1="118" x2="108" y2="188" {...S} strokeWidth="1" strokeDasharray="14 5 3 5" opacity=".6" />
      <line x1="60" y1="152" x2="380" y2="152" {...S} strokeWidth="1" strokeDasharray="14 5 3 5" opacity=".45" />
      <Dim x1="44" y1="248" x2="344" y2="248" label="620 ±0.5" />
      <Dim x1="362" y1="34" x2="362" y2="152" label="310" vertical />
      <text className="dw-note" x="18" y="30">FRONT VIEW</text>
    </svg>
  )
}

export function ArtImpeller() {
  const blades = []
  for (let i = 0; i < 7; i++) {
    const a = (360 / 7) * i
    blades.push(
      <path
        key={i}
        d="M0 -30 C 26 -46, 58 -60, 84 -74 C 66 -46, 40 -26, 8 -14 Z"
        transform={`rotate(${a})`}
        {...S}
        strokeWidth="1.6"
      />,
    )
  }
  return (
    <svg viewBox="0 0 400 260" className="dw" role="img" aria-label="Impeller front view">
      <g transform="translate(200 130)">
        <circle r="98" {...S} strokeWidth="2" />
        <circle r="88" {...S} strokeWidth="1" strokeDasharray="5 5" opacity=".55" />
        <circle r="34" {...S} strokeWidth="2" />
        <circle r="22" {...S} strokeWidth="1.5" />
        <circle r="9" {...S} strokeWidth="1.5" />
        <g className="dw-spin">
          <circle r="120" fill="none" stroke="none" />
          {blades}
        </g>
        <line x1="-126" y1="0" x2="126" y2="0" {...S} strokeWidth="1" strokeDasharray="16 5 3 5" opacity=".6" />
        <line x1="0" y1="-126" x2="0" y2="126" {...S} strokeWidth="1" strokeDasharray="16 5 3 5" opacity=".6" />
      </g>
      <Dim x1="102" y1="248" x2="298" y2="248" label="Ø196" />
      <Dim x1="346" y1="32" x2="346" y2="130" label="R98" vertical />
      <text className="dw-note" x="18" y="30">SUCTION SIDE</text>
    </svg>
  )
}

export function ArtDrone() {
  const arms = [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ]
  return (
    <svg viewBox="0 0 400 260" className="dw" role="img" aria-label="Drone frame top view">
      <g transform="translate(200 128)">
        <g className="dw-hover">
          {arms.map(([sx, sy], i) => (
            <g key={i}>
              <path
                d={`M${sx * 24} ${sy * 18} L${sx * 118} ${sy * 74}`}
                {...S}
                strokeWidth="10"
                opacity=".18"
              />
              <path
                d={`M${sx * 24} ${sy * 18} L${sx * 118} ${sy * 74}`}
                {...S}
                strokeWidth="2"
              />
              <circle cx={sx * 118} cy={sy * 74} r="17" {...S} strokeWidth="2" />
              <circle cx={sx * 118} cy={sy * 74} r="6" {...S} strokeWidth="1.5" />
              <g className={`dw-rotor${i % 2 ? ' dw-rotor-rev' : ''}`}>
                <circle cx={sx * 118} cy={sy * 74} r="44" {...S} strokeWidth="1.25" strokeDasharray="7 6" opacity=".7" />
                <path
                  d={`M${sx * 118 - 44} ${sy * 74} A 44 44 0 0 1 ${sx * 118} ${sy * 74 - 44}`}
                  {...S}
                  strokeWidth="1.6"
                  opacity=".8"
                />
              </g>
            </g>
          ))}
          <rect x="-46" y="-36" width="92" height="72" rx="8" {...S} strokeWidth="2" />
          <rect x="-32" y="-24" width="64" height="48" rx="4" {...S} strokeWidth="1.25" opacity=".7" />
          <line x1="-72" y1="0" x2="72" y2="0" {...S} strokeWidth="1" strokeDasharray="14 5 3 5" opacity=".55" />
          <line x1="0" y1="-96" x2="0" y2="96" {...S} strokeWidth="1" strokeDasharray="14 5 3 5" opacity=".55" />
        </g>
      </g>
      <Dim x1="58" y1="240" x2="342" y2="240" label="780 diagonal" />
      <text className="dw-note" x="18" y="30">TOP VIEW</text>
    </svg>
  )
}

export function ArtManifold() {
  const holes = []
  for (let i = 0; i < 6; i++) {
    holes.push(<circle key={`a${i}`} cx={54 + i * 58} cy={56} r="7" {...S} strokeWidth="1.5" />)
    holes.push(<circle key={`b${i}`} cx={54 + i * 58} cy={204} r="7" {...S} strokeWidth="1.5" />)
  }
  return (
    <svg viewBox="0 0 400 260" className="dw" role="img" aria-label="Hydraulic manifold top view">
      <rect x="30" y="34" width="340" height="192" rx="8" {...S} strokeWidth="2" />
      <rect x="46" y="50" width="308" height="160" rx="5" {...S} strokeWidth="1" strokeDasharray="6 5" opacity=".55" />
      {holes}
      <circle cx="130" cy="130" r="34" {...S} strokeWidth="2" />
      <circle cx="130" cy="130" r="24" {...S} strokeWidth="1.25" />
      <circle cx="272" cy="130" r="34" {...S} strokeWidth="2" />
      <circle cx="272" cy="130" r="24" {...S} strokeWidth="1.25" />
      <rect x="166" y="114" width="70" height="32" rx="16" {...S} strokeWidth="2" />
      <path
        className="dw-flow"
        d="M130 96 V72 H272 V96 M130 164 V190 H272 V164 M164 130 H130 M202 114 V72"
        {...S}
        strokeWidth="1.5"
        strokeDasharray="9 6"
        opacity=".8"
      />
      <line x1="30" y1="130" x2="370" y2="130" {...S} strokeWidth="1" strokeDasharray="16 5 3 5" opacity=".45" />
      <Dim x1="30" y1="246" x2="370" y2="246" label="340 × 192 × 46" />
      <text className="dw-note" x="18" y="26">GALLERY LAYOUT</text>
    </svg>
  )
}

export function ArtEnclosure() {
  const ribs = []
  for (let i = 0; i < 6; i++) {
    ribs.push(
      <path
        key={i}
        d={`M${118 + i * 30} ${82 + i * 3} L${74 + i * 30} ${168 + i * 3}`}
        {...S}
        strokeWidth="1.5"
        opacity=".75"
      />,
    )
  }
  return (
    <svg viewBox="0 0 400 260" className="dw" role="img" aria-label="Battery enclosure isometric">
      <path d="M60 88 L60 178 L204 232 L204 142 Z" {...S} strokeWidth="2" />
      <path d="M344 88 L344 178 L204 232" {...S} strokeWidth="2" />
      <path d="M60 178 L204 232 L344 178" {...S} strokeWidth="1" opacity=".55" />
      <path d="M74 168 L218 222 L330 178" {...S} strokeWidth="1" strokeDasharray="6 5" opacity=".5" />
      {ribs}
      <path d="M204 142 L204 232" {...S} strokeWidth="1" opacity=".4" />
      <circle cx="96" cy="192" r="5" {...S} strokeWidth="1.5" />
      <circle cx="316" cy="192" r="5" {...S} strokeWidth="1.5" />
      <g className="dw-lid">
        <path d="M60 88 L200 34 L344 88 L204 142 Z" {...S} strokeWidth="2" />
        <path d="M76 96 L200 48 L328 96 L204 144 Z" {...S} strokeWidth="1" strokeDasharray="6 5" opacity=".6" />
        <circle cx="86" cy="106" r="5" {...S} strokeWidth="1.5" />
        <circle cx="320" cy="106" r="5" {...S} strokeWidth="1.5" />
        <circle cx="204" cy="70" r="5" {...S} strokeWidth="1.5" />
      </g>
      <Dim x1="60" y1="252" x2="204" y2="252" label="620" />
      <text className="dw-note" x="18" y="26">ISOMETRIC · IP67</text>
    </svg>
  )
}

export function ArtGearbox() {
  const gear = (cx, cy, r, teeth, cls, w = 5, h = 9) => {
    const items = []
    for (let i = 0; i < teeth; i++) {
      items.push(
        <rect
          key={i}
          x={cx - w / 2}
          y={cy - r - h + 1}
          width={w}
          height={h}
          rx="1"
          transform={`rotate(${(360 / teeth) * i} ${cx} ${cy})`}
          fill="currentColor"
          stroke="none"
        />,
      )
    }
    return (
      <g key={`${cx}-${cy}`} className={cls}>
        {items}
        <circle cx={cx} cy={cy} r={r} {...S} strokeWidth="2" />
        <circle cx={cx} cy={cy} r={r * 0.28} {...S} strokeWidth="1.5" />
        <circle cx={cx} cy={cy} r={r * 0.12} {...S} strokeWidth="1.5" />
      </g>
    )
  }
  return (
    <svg viewBox="0 0 400 260" className="dw" role="img" aria-label="Gearbox section view">
      <path
        d="M42 54 H358 a10 10 0 0 1 10 10 V196 a10 10 0 0 1 -10 10 H42 a10 10 0 0 1 -10 -10 V64 a10 10 0 0 1 10 -10 Z"
        {...S}
        strokeWidth="2"
      />
      <path
        d="M56 68 H344 a6 6 0 0 1 6 6 V186 a6 6 0 0 1 -6 6 H56 a6 6 0 0 1 -6 -6 V74 a6 6 0 0 1 6 -6 Z"
        {...S}
        strokeWidth="1"
        strokeDasharray="7 5"
        opacity=".55"
      />
      {gear(126, 130, 52, 22, 'dw-gear dw-gear-a')}
      {gear(238, 130, 58, 26, 'dw-gear dw-gear-b')}
      {gear(330, 130, 34, 15, 'dw-gear dw-gear-c')}
      <line x1="30" y1="130" x2="370" y2="130" {...S} strokeWidth="1" strokeDasharray="16 5 3 5" opacity=".6" />
      <line x1="126" y1="40" x2="126" y2="220" {...S} strokeWidth="1" strokeDasharray="16 5 3 5" opacity=".4" />
      <line x1="238" y1="40" x2="238" y2="220" {...S} strokeWidth="1" strokeDasharray="16 5 3 5" opacity=".4" />
      <line x1="330" y1="40" x2="330" y2="220" {...S} strokeWidth="1" strokeDasharray="16 5 3 5" opacity=".4" />
      <Dim x1="74" y1="238" x2="178" y2="238" label="z22" />
      <Dim x1="178" y1="238" x2="296" y2="238" label="z26" />
      <text className="dw-note" x="18" y="34">SECTION B–B</text>
    </svg>
  )
}

/* ---------- About figure: exploded sub-assembly ---------- */
export function ExplodedFigure() {
  return (
    <svg viewBox="0 0 460 340" className="dw" role="img" aria-label="Exploded view of a bearing cartridge">
      <line
        x1="40"
        y1="170"
        x2="420"
        y2="170"
        {...S}
        strokeWidth="1"
        strokeDasharray="18 6 4 6"
        opacity=".7"
      />

      <g transform="translate(74 170)">
        <path d="M-30 -46 H30 V46 H-30 Z" {...S} strokeWidth="2" />
        <path d="M-18 -46 V46 M18 -46 V46" {...S} strokeWidth="1.25" opacity=".7" />
        <rect x="-4" y="-30" width="8" height="60" {...S} strokeWidth="1.5" />
      </g>

      <g transform="translate(170 170)">
        <rect x="-26" y="-52" width="52" height="104" rx="4" {...S} strokeWidth="2" />
        <rect x="-14" y="-52" width="28" height="104" {...S} strokeWidth="1.25" strokeDasharray="5 4" opacity=".7" />
        <path d="M-26 -34 H26 M-26 34 H26" {...S} strokeWidth="1.25" opacity=".7" />
      </g>

      <g transform="translate(262 170)">
        <defs>
          <pattern id="expHatch" width="7" height="7" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="0" y2="7" stroke="currentColor" strokeWidth="1" />
          </pattern>
        </defs>
        <path
          d={[
            'M-46 0 a46 46 0 1 0 92 0 a46 46 0 1 0 -92 0 Z',
            'M-30 0 a30 30 0 1 0 60 0 a30 30 0 1 0 -60 0 Z',
            ...[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
              const x = Math.cos((a * Math.PI) / 180) * 38
              const y = Math.sin((a * Math.PI) / 180) * 38
              return `M${x - 6} ${y} a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 Z`
            }),
          ].join(' ')}
          fillRule="evenodd"
          fill="url(#expHatch)"
          stroke="none"
          opacity=".5"
        />
        <circle r="46" {...S} strokeWidth="2" />
        <circle r="30" {...S} strokeWidth="1.5" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 38} cy={Math.sin((a * Math.PI) / 180) * 38} r="6" {...S} strokeWidth="1.25" />
        ))}
      </g>

      <g transform="translate(358 170)">
        <rect x="-22" y="-40" width="44" height="80" rx="4" {...S} strokeWidth="2" />
        <circle r="18" {...S} strokeWidth="1.5" />
        <path d="M-22 -22 H22 M-22 22 H22" {...S} strokeWidth="1.25" opacity=".6" />
      </g>

      <Balloon x={74} y={124} n="1" tx={44} ty={62} />
      <Balloon x={170} y={118} n="2" tx={150} ty={54} />
      <Balloon x={262} y={124} n="3" tx={278} ty={54} />
      <Balloon x={358} y={130} n="4" tx={404} ty={70} />

      <Dim x1="40" y1="300" x2="380" y2="300" label="CARTRIDGE LENGTH 286" />
      <Dim x1="424" y1="124" x2="424" y2="216" label="Ø92" vertical />
      <text className="dw-note" x="18" y="330">EXPLODED · ITEM 1–4 · NOT TO SCALE</text>
      <text className="dw-note" x="18" y="32">FIG. 01</text>
    </svg>
  )
}
