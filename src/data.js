export const profile = {
  name: 'Favore Dei Maiora Systèmes',
  shortName: 'Favore Dei Maiora Systèmes',
  role: 'Mechanical Designer',
  kicker: 'Mechanical designer · CAD engineer',
  headline: 'Ideation to',
  headlineAccent: 'Execution.',
  intro:
    'I turn rough requirements into production-ready CAD — validated assemblies, clean drawings and parts a machine shop can hit the first time.',
  location: 'Abia, NG · Working worldwide',
  email: 'Karisto53@gmail.com',
  available: 'Available for All Mechanical projects',
  stats: [
    { value: 3 , suffix: '+', label: 'Years in CAD' },
    { value: 60, suffix: '+', label: 'Projects shipped' },
    { value: 12, suffix: '+', label: 'Industries served' },
    { value: 3, suffix: '+', label: 'Patents filed' },
  ],
}

export const about = {
  eyebrow: 'About',
  title: 'A designer who thinks in sections, fits and failure modes.',
  body: [
    'Three years between the drafting board and the shop floor taught me that a beautiful model is worthless if it cannot be toleranced, assembled and serviced. I design from the manufacturing process backwards — starting with how the part will be cut, moulded, welded or printed.',
    'My work spans collaborative robotics, fluid power, EV thermal systems and consumer hardware. Whatever the domain, the discipline is the same: define the interface, control the stack-up, validate the load path, document it so nobody has to guess.',
  ],
  principles: [
    'Design for the process, not the render',
    'Every tolerance earns its keep',
    'One source of truth in the model',
    'Document for the person after you',
  ],
}

export const capabilities = [
  {
    id: '01',
    title: 'Concept & Industrial Design',
    text: 'Sketch exploration, form studies, CMF and design intent locked before a single feature is cut.',
  },
  {
    id: '02',
    title: 'CAD & Assembly Modeling',
    text: 'Top-down skeleton layouts, weldments, surfacing and robust feature trees in SolidWorks, CATIA and NX.',
  },
  {
    id: '03',
    title: 'Tolerance Analysis',
    text: 'GD&T per ASME Y14.5, 1D and 3D stack-ups, datum strategies and fits that survive real production spread.',
  },
  {
    id: '04',
    title: 'Simulation & Validation',
    text: 'Linear static, thermal and modal studies in ANSYS — plus hand calculations to sanity-check the mesh.',
  },
  {
    id: '05',
    title: 'Prototyping & Production',
    text: 'FDM, SLS and MJF parts, CNC and sheet-metal routing, supplier handoff and first-article review.',
  },
  {
    id: '06',
    title: 'Drawings & Documentation',
    text: 'Production drawings, exploded views, BOMs and revision control that keep the floor unblocked.',
  },
]

export const stack = [
  'SolidWorks',
  'CATIA V5',
  'Siemens NX',
  'Fusion 360',
  'AutoCAD',
  'CAD Engineering',
  'Weldments',
  'Surface Modeling',
]

export const projects = [
  {
    id: 'P-01',
    title: 'ATLAS-6 Robot Arm',
    discipline: 'Robotics',
    year: '2025',
    art: 'arm',
    text: 'Six-axis collaborative arm, 12 kg payload. Ribbed aluminium castings, hollow wrist cable routing and a modular joint that cut assembly time by 40%.',
    metrics: [
      { k: 'Payload', v: '12 kg' },
      { k: 'Repeatability', v: '±0.02 mm' },
      { k: 'Parts', v: '148' },
    ],
  },
  {
    id: 'P-02',
    title: 'Vortex HV-400 Impeller',
    discipline: 'Fluid Power',
    year: '2024',
    art: 'impeller',
    text: 'Five-axis machined impeller for a high-vacuum process pump. Blade geometry driven by CFD, with a lean-to-true balance spec for 12 000 rpm service.',
    metrics: [
      { k: 'Efficiency', v: '+7.4%' },
      { k: 'Speed', v: '12 krpm' },
      { k: 'Runout', v: '0.008 mm' },
    ],
  },
  {
    id: 'P-03',
    title: 'TerraLite Airframe',
    discipline: 'Aerospace',
    year: '2024',
    art: 'drone',
    text: 'Carbon-ply quadcopter frame with bonded aluminium inserts. Topology-driven rib layout dropped 38% mass while holding the same first-mode target.',
    metrics: [
      { k: 'Mass saved', v: '38%' },
      { k: 'First mode', v: '48 Hz' },
      { k: 'Skins', v: '4' },
    ],
  },
  {
    id: 'P-04',
    title: 'HydraBlock Manifold',
    discipline: 'Additive',
    year: '2023',
    art: 'manifold',
    text: 'Generative-design hydraulic manifold, printed in 316L. Internal galleries replaced 90° elbows with sweeping junctions and eliminated four threaded joints.',
    metrics: [
      { k: 'Δ Pressure', v: '−28%' },
      { k: 'Joints', v: '−4' },
      { k: 'Rating', v: '350 bar' },
    ],
  },
  {
    id: 'P-05',
    title: 'Nomad EV Enclosure',
    discipline: 'EV Thermal',
    year: '2023',
    art: 'enclosure',
    text: 'IP67 battery enclosure with extruded side rails and an integrated cold plate. Seal compression, venting and UN 38.3 impact cases all resolved in one layout.',
    metrics: [
      { k: 'Ingress', v: 'IP67' },
      { k: 'ΔT cell', v: '< 5 °C' },
      { k: 'Range', v: '±0.4 mm' },
    ],
  },
  {
    id: 'P-06',
    title: 'Kestrel Gearbox Revamp',
    discipline: 'Drivetrain',
    year: '2022',
    art: 'gearbox',
    text: 'Three-stage helical gearbox redesigned around a shared housing family. Fewer castings, quieter mesh and a service layout that lets a technician swap a stage on the floor.',
    metrics: [
      { k: 'Noise', v: '−9 dB' },
      { k: 'Castings', v: '−3' },
      { k: 'Ratio', v: '41:1' },
    ],
  },
]

export const process = [
  {
    id: '01',
    title: 'Define',
    text: 'Loads, interfaces, constraints and the failure that would hurt most. Written down before geometry exists.',
  },
  {
    id: '02',
    title: 'Concept',
    text: 'Sketches and layout blocks. Three credible directions, costed and ranked against the constraints.',
  },
  {
    id: '03',
    title: 'Detail CAD',
    text: 'Skeleton-driven assemblies, then features. Every part modelled to the process that will make it.',
  },
  {
    id: '04',
    title: 'Validate',
    text: 'Stack-ups, FEA, interference and service checks. Hand maths first, mesh second, prototype if it matters.',
  },
  {
    id: '05',
    title: 'Release',
    text: 'Drawings, BOM, revision note and a handover pack the shop floor and suppliers can act on.',
  },
]

export const experience = [
  {
    period: '2022 — Present',
    role: 'Lead Mechanical Designer',
    company: 'Halcyon Robotics',
    text: 'Own the mechanical architecture of a six-axis cobot line — joint modules, casting design, cable routing and the drawing set that supports it. Built the company standard for GD&T and tolerance stack-ups.',
    tags: ['Robotics', 'Castings', 'GD&T'],
  },
  {
    period: '2019 — 2022',
    role: 'Mechanical Design Engineer',
    company: 'Vektor Industrial Systems',
    text: 'Designed hydraulic power units, manifolds and off-highway brackets. Ran DFM reviews with three contract manufacturers and took assemblies from concept to PPAP.',
    tags: ['Fluid power', 'Sheet metal', 'DFM'],
  },
  {
    period: '2017 — 2019',
    role: 'Design Engineer',
    company: 'Studio Kestrel',
    text: 'Contract product design across consumer hardware and lab equipment. Rapid prototyping, injection-mould design reviews and full production documentation for launch.',
    tags: ['Consumer', 'Moulding', 'Prototyping'],
  },
]

export const education = {
  degree: 'B.Eng, Mechanical Engineering',
  school: 'First Class Honours',
  extras: ['ASME Y14.5 GD&T Certification', 'SolidWorks Professional (CSWP)'],
}

export const tools = [
  'SolidWorks',
  'CATIA V5',
  'Siemens NX',
  'Fusion 360',
  'ANSYS Mechanical',
  'GD&T ASME Y14.5',
  'KeyShot',
  'AutoCAD',
  'Sheet Metal',
  'FEA',
  'CNC Programming',
  '3D Printing',
]

export const links = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { label: 'GrabCAD', href: 'https://grabcad.com/' },
  { label: 'Behance', href: 'https://www.behance.net/' },
]
