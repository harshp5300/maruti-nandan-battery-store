import fs from 'node:fs'

const brands = {
  Dare: {
    category: 'suv',
    vehicleTypes: ['suv', 'car'],
    warranty: '48 months*',
    technology: 'Automotive',
    tagline: "India's First SUV Ready Battery",
    source: 'https://www.exidecare.com/find-exide/brands/exide-dare',
    items: [
      ['DR40LBH', 5871, 40],
      ['DR700F', 9422, 65],
      ['DRDIN50', 7778, 50],
      ['DRDIN60', 9116, 60],
      ['DRDIN66', 9179, 66],
    ],
  },
  AGMi: {
    category: 'car',
    vehicleTypes: ['car', 'suv'],
    warranty: '48 months*',
    technology: 'AGM VRLA',
    tagline: 'Future-Ready Battery',
    source: 'https://www.exidecare.com/find-exide/brands/exide-agmi',
    items: [
      ['AGMIDIN50', 10011, 50],
      ['AGMIDIN60', 11983, 60],
      ['AGMIDIN70', 20606, 70],
      ['AGMIDIN80', 20912, 80],
      ['AGMIDIN95', 29256, 95],
    ],
  },
  Epiq: {
    category: 'car',
    vehicleTypes: ['car'],
    warranty: '77 months*',
    technology: 'Penta Alloy',
    tagline: 'PENTA ALLOY which enhances corrosion resistance in service',
    source: 'https://www.exidecare.com/find-exide/brands/exide-epiq',
    items: [
      ['EPIQ35L', 6101, 35],
      ['EPIQ35R', 6041, 35],
      ['EPIQ40LBH', 6924, 40],
      ['EPIQDIN74L', 15161, 74],
    ],
  },
  Matrix: {
    category: 'car',
    vehicleTypes: ['car', 'suv'],
    warranty: '72 months*',
    technology: 'Ca-Ca',
    tagline: 'Technology for tomorrow',
    source: 'https://www.exidecare.com/find-exide/brands/exide-matrix',
    items: [
      ['MT40B20L', 5396, 35],
      ['MT40B20R', 5396, 35],
      ['MTRED45L', 10033, 45],
      ['MTREDDIN100', 22758, 100],
    ],
  },
  Mileage: {
    category: 'car',
    vehicleTypes: ['car', 'suv'],
    warranty: '60 months*',
    technology: 'Factory charged',
    tagline: 'Robust design to take care of stringent application requirements',
    source: 'https://www.exidecare.com/find-exide/brands/exide-mileage',
    items: [
      ['ML38B20L', 5127, 35],
      ['ML38B20R', 5127, 35],
      ['ML40LBH', 6282, 40],
      ['ML40RBH', 6282, 40],
      ['ML45D21LBH', 8356, 45],
      ['ML55B24L(T1)', 8456, 50],
      ['ML55D23L', 8787, 54],
      ['ML75D23LBH', 9254, 68],
      ['ML85D26R', 10636, 72],
      ['MLDIN44LH', 7767, 44],
      ['MLDIN44R', 7767, 44],
      ['MLDIN50', 8486, 50],
      ['MLDIN55', 9757, 55],
      ['MLDIN55R', 9757, 55],
      ['MLDIN60', 9945, 60],
      ['MLDIN65LH', 9746, 65],
      ['MLDIN66', 10081, 66],
      ['MLDIN80', 14586, 80],
    ],
  },
  'Mileage ISS': {
    category: 'car',
    vehicleTypes: ['car', 'suv'],
    warranty: '60 months*',
    technology: 'ISS',
    tagline: 'Robust design for ISS applications',
    source: 'https://www.exidecare.com/find-exide/brands/exide-mileage-iss',
    items: [
      ['MLDIN70(ISS)', 11861, 70],
      ['MLM42(ISS)', 6556, 38],
      ['MLN55(ISS)', 9038, 45],
    ],
  },
  Eezy: {
    category: 'car',
    vehicleTypes: ['car', 'suv'],
    warranty: '48 months*',
    technology: 'Automotive',
    tagline: 'High cranking power | Low self discharge',
    source: 'https://www.exidecare.com/find-exide/brands/exide-eezy',
    items: [
      ['EY105D31L', 10076, null],
      ['EY34B19L', 4588, null],
      ['EY700', 9282, null],
      ['EY700F', 9282, null],
      ['EY700L', 9282, null],
      ['EY700LF', 9282, null],
      ['EY80D23R', 9282, null],
      ['EY105D31R', 10076, null],
      ['EY34B19R', 4588, null],
    ],
  },
  'Eezy ISS': {
    category: 'car',
    vehicleTypes: ['car', 'suv'],
    warranty: '48 months*',
    technology: 'EFB ISS',
    tagline: 'High cranking power | Low self discharge',
    source: 'https://www.exidecare.com/find-exide/brands/exide-eezy-iss',
    items: [
      ['EYDIN47RMFEFB', 8042, 47],
      ['EYDIN52RMFEFB', 8423, 52],
      ['EYDIN78LMFEFB', 11404, 78],
    ],
  },
  Ride: {
    category: 'car',
    vehicleTypes: ['car'],
    warranty: '24 months*',
    technology: 'Automotive',
    tagline: 'Excellent spill resistance characteristics',
    source: 'https://www.exidecare.com/find-exide/brands/exide-ride',
    items: [
      ['RIDE35L', 3833, 35],
      ['RIDE35R', 3833, 35],
      ['RIDE45L', 6479, 45],
      ['RIDE700L', 6665, 65],
      ['RIDE700LF', 6665, 65],
      ['RIDE700R', 6665, 65],
      ['RIDE700RF', 6665, 65],
    ],
  },
  Drive: {
    category: 'commercial',
    vehicleTypes: ['commercial', 'car', 'suv'],
    warranty: '36 months*',
    technology: 'Optimized Alloy',
    tagline: 'Optimized Alloy System to suit high temperature',
    source: 'https://www.exidecare.com/find-exide/brands/exide-drive',
    items: [
      ['DRIVE35L', 4180, 35],
      ['DRIVE40LBH', 4949, 40],
      ['DRIVE45L', 7070, 45],
      ['DRIVE45R', 7070, 45],
      ['DRIVE700R', 8283, 65],
      ['DRIVE700RF', 8283, 65],
      ['DRIVE80L', 8051, 80],
      ['DRIVE80LF', 8051, 80],
      ['DRIVE80R', 8051, 80],
      ['DRIVE80RF', 8051, 80],
      ['DRIVE88L', 8618, 88],
      ['DRIVE100L', 9369, 100],
      ['DRIVE130R', 12728, 130],
      ['DRIVE150R', 15207, 150],
      ['DRIVE180R', 19721, 180],
    ],
  },
  Xpress: {
    category: 'commercial',
    vehicleTypes: ['commercial'],
    warranty: '42 months*',
    technology: 'Commercial',
    tagline: "India's No. 1 truck Battery",
    source: 'https://www.exidecare.com/find-exide/brands/exide-xpress',
    items: [
      ['XP800', 9170, 80],
      ['XP800F', 9170, 80],
      ['XP880', 10140, 88],
      ['XP1000', 11515, 100],
      ['XP1000H29R', 11170, 100],
      ['XP1200', 14097, 120],
      ['XP1200L(RH)', 14097, 120],
      ['XP1300', 14408, 130],
      ['XP1500', 18442, 150],
      ['XP1800', 21789, 180],
      ['XP2000', 29196, 200],
    ],
  },
  Xplore: {
    category: 'two-wheeler',
    vehicleTypes: ['two-wheeler'],
    warranty: '48 months*',
    technology: 'VRLA (AGM)',
    tagline: 'Original VRLA battery to Rule the road',
    source: 'https://www.exidecare.com/find-exide/brands/exide-xplore',
    items: [
      ['12XL2.5L-C', 1175, 2.5],
      ['XLTZ4A', 1376, 4],
      ['XLTZ5A', 1624, 5],
      ['XLTZ6', 1745, 5],
      ['12XL5L-B', 1792, 5],
      ['XLTZ7', 2064, 6],
      ['12XL7B-B', 1826, 7],
      ['XLTZ9', 2503, 8],
      ['12XL9-B', 2575, 9],
      ['XLTX14', 3603, 12],
      ['12XL14L-A2', 4147, 14],
    ],
  },
  Eko: {
    category: 'three-wheeler',
    vehicleTypes: ['three-wheeler', 'commercial'],
    warranty: '24 months*',
    technology: 'Automotive',
    tagline: 'Perfect partner for three-wheelers and LCV',
    source: 'https://www.exidecare.com/find-exide/brands/exide-eko',
    items: [
      ['EKO32', 4057, null],
      ['EKO32ULTRA', 4077, null],
      ['EKO40L', 4741, 40],
      ['EKO50L', 6563, 50],
      ['EKO55L', 6687, 55],
      ['EKO60L', 6843, 60],
      ['EKO60R', 6843, 60],
    ],
  },
  'Jai Kisan': {
    category: 'tractor',
    vehicleTypes: ['tractor'],
    warranty: '42 months*',
    technology: 'Tractor',
    tagline: "India's No. 1 Tractor Battery",
    source: 'https://www.exidecare.com/find-exide/brands/exide-jai-kisan',
    items: [
      ['KI75T', 8508, 75],
      ['KI75TF', 8508, 75],
      ['KI80T', 8678, 80],
      ['KI88T', 8856, 88],
      ['KI88TLH', 8856, 88],
      ['KI90H29L', 8856, 90],
      ['KI99T', 10154, 99],
    ],
  },
  Genplus: {
    category: 'genset',
    vehicleTypes: ['genset'],
    warranty: '24 months*',
    technology: 'Genset',
    tagline: 'Batteries tailor-made for gensets | High on efficiency',
    source: 'https://www.exidecare.com/find-exide/brands/exide-genplus',
    items: [
      ['GP110D31R', 7996, null],
      ['GP115E41L', 10896, null],
    ],
  },
}

const inverterSeries = [
  {
    series: 'EL Ultra',
    warranty: '72 months*',
    note: '54M FOC + 18M Pro-rata as published by Exide Care. T and C apply.',
    tagline: 'High load capacity, long-lasting backup with C10-rated performance',
  },
  {
    series: 'Home InvaTubular',
    warranty: '66 months*',
    note: '48 FOC + 18 Pro-rata as published by Exide Care. T and C apply.',
    tagline: 'Long Life - 1200 Cycles at 80% DOD · Tough Battery with Thicker Plates',
  },
  {
    series: 'Home InvaMaster',
    warranty: '60 months*',
    note: '36 FOC + 24 Pro-rata as published by Exide Care. T and C apply.',
    tagline: 'Durable - 1000 Cycles at 80% DOD · Suitable for Deep Discharge',
  },
  {
    series: 'Home InvaZen',
    warranty: '48–60 months*',
    note: 'Depending on model. As published by Exide Care. T and C apply.',
    tagline: '100-250 AH at C20 capacity across models',
  },
  {
    series: 'Home InvaMagic',
    warranty: '48 months*',
    note: '30 FOC + 18 Pro-rata as published by Exide Care. T and C apply.',
    tagline: 'Built-to-last - 800 Cycles at 80% DOD with tubular plate design',
  },
  {
    series: 'PowerBox',
    warranty: '18–36 months*',
    note: '18M FOC + Up To 18M FOC Extended as published by Exide Care. T and C apply.',
    tagline: 'Reliable tubular technology with extended warranty options',
  },
]

const featuredCodes = new Set([
  'EPIQ35L',
  'EPIQ40LBH',
  'MT40B20L',
  'ML38B20L',
  'MLDIN55',
  'AGMIDIN50',
  'DRDIN60',
  'DRIVE100L',
  'XP1000',
  'XLTZ5A',
  'XLTZ7',
  'MLN55(ISS)',
  'EYDIN52RMFEFB',
  'KI80T',
])

function slugify(s) {
  return String(s)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

const products = []

for (const [series, meta] of Object.entries(brands)) {
  for (const [code, mrp, ah] of meta.items) {
    const specs = [
      { label: 'Series', value: series },
      { label: 'Model', value: code },
      ...(ah != null ? [{ label: 'Capacity', value: `${ah} Ah` }] : []),
      { label: 'Warranty', value: meta.warranty },
      { label: 'MRP', value: `₹${mrp.toLocaleString('en-IN')}` },
    ]

    products.push({
      id: slugify(code),
      slug: `exide-${slugify(series)}-${slugify(code)}`,
      name: `Exide ${series} ${code}`,
      series,
      modelCode: code,
      category: meta.category,
      vehicleTypes: meta.vehicleTypes,
      capacityAh: ah,
      mrp,
      technology: meta.technology,
      warranty: meta.warranty,
      warrantyNote:
        'As published on Exide Care. T and C apply. Showroom selling price may vary — enquire for availability.',
      featured: featuredCodes.has(code),
      shortDescription: meta.tagline,
      applications: meta.vehicleTypes.map((v) => v.replace(/-/g, ' ')),
      sourceUrl: meta.source,
      specs,
    })
  }
}

for (const inv of inverterSeries) {
  products.push({
    id: `inv-${slugify(inv.series)}`,
    slug: `exide-${slugify(inv.series)}`,
    name: `Exide ${inv.series}`,
    series: inv.series,
    modelCode: inv.series,
    category: 'inverter',
    vehicleTypes: ['home'],
    capacityAh: null,
    mrp: null,
    technology: 'Tubular',
    warranty: inv.warranty,
    warrantyNote: inv.note,
    featured: ['EL Ultra', 'Home InvaTubular'].includes(inv.series),
    shortDescription: inv.tagline,
    applications: ['Home inverter backup'],
    sourceUrl: 'https://www.exidecare.com/find-exide/batteries-for-inverter',
    specs: [
      { label: 'Series', value: inv.series },
      { label: 'Type', value: 'Tubular Inverter' },
      { label: 'Warranty', value: inv.warranty },
    ],
  })
}

const seriesList = [...new Set(products.map((p) => p.series))]

const file = `/**
 * Exide Care product catalogue
 * Source: https://www.exidecare.com/ brand listing pages
 * MRP values are official Exide Care published MRP (inclusive of taxes).
 * Showroom selling price / stock — enquire at Maruti Nandan Auto Sale.
 * Generated: ${new Date().toISOString().slice(0, 10)}
 * Total products: ${products.length}
 */

export const productSeries = ${JSON.stringify(seriesList, null, 2)}

export const products = ${JSON.stringify(products, null, 2)}

export function getProductBySlug(slug) {
  return products.find((p) => p.slug === slug)
}

export function getFeaturedProducts(limit = 8) {
  return products.filter((p) => p.featured).slice(0, limit)
}

export function getRelatedProducts(product, limit = 4) {
  return products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, limit)
}

export function getProductsByCategory(categoryId) {
  return products.filter((p) => p.category === categoryId)
}
`

fs.writeFileSync('src/data/products.js', file)
console.log(`Wrote ${products.length} products across ${seriesList.length} series`)
