export const categories = [
  {
    id: 'car',
    name: 'Car Batteries',
    slug: 'car',
    group: 'automotive',
    shortDescription: 'Passenger cars ke liye Exide Care range.',
    description:
      'Dare, AGMi, Epiq, Matrix, Mileage, Eezy, Ride — car ke hisaab se options.',
    icon: 'car',
    accent: '#D71920',
  },
  {
    id: 'suv',
    name: 'SUV / MUV Batteries',
    slug: 'suv',
    group: 'automotive',
    shortDescription: 'SUV aur MUV ke liye higher-capacity Exide batteries.',
    description: 'Exide Dare aur related SUV-ready models from Exide Care.',
    icon: 'suv',
    accent: '#A90F17',
  },
  {
    id: 'two-wheeler',
    name: 'Two-Wheeler Batteries',
    slug: 'two-wheeler',
    group: 'automotive',
    shortDescription: 'Bike aur scooter ke liye Exide Xplore VRLA.',
    description: 'Zero-maintenance Xplore batteries — bike/scooter ke common sizes.',
    icon: 'bike',
    accent: '#D71920',
  },
  {
    id: 'commercial',
    name: 'Commercial Vehicle Batteries',
    slug: 'commercial',
    group: 'automotive',
    shortDescription: 'LCV / HCV ke liye Exide Xpress aur Drive.',
    description: 'Light aur heavy commercial vehicles ke liye rugged Exide options.',
    icon: 'truck',
    accent: '#1D2939',
  },
  {
    id: 'three-wheeler',
    name: 'Three-Wheeler Batteries',
    slug: 'three-wheeler',
    group: 'automotive',
    shortDescription: 'Auto / three-wheeler ke liye Exide Eko.',
    description: 'Exide Eko range for three-wheeler applications.',
    icon: 'zap',
    accent: '#A90F17',
  },
  {
    id: 'tractor',
    name: 'Tractor Batteries',
    slug: 'tractor',
    group: 'automotive',
    shortDescription: 'Tractor use ke liye Exide Jai Kisan.',
    description: 'Field aur farm applications ke liye Jai Kisan series.',
    icon: 'factory',
    accent: '#101827',
  },
  {
    id: 'inverter',
    name: 'Inverter Batteries',
    slug: 'inverter',
    group: 'inverter',
    shortDescription: 'Ghar ke tubular inverter batteries.',
    description:
      'EL Ultra, InvaTubular, InvaMaster, InvaZen, InvaMagic aur PowerBox.',
    icon: 'home',
    accent: '#D71920',
  },
  {
    id: 'genset',
    name: 'Genset Batteries',
    slug: 'genset',
    group: 'genset',
    shortDescription: 'Genset ke liye Exide Genplus.',
    description: 'Generator starting / genset applications ke liye Genplus models.',
    icon: 'sun',
    accent: '#1D2939',
  },
]

export const catalogueGroups = [
  {
    id: 'automotive',
    name: 'Automotive Batteries',
    children: ['car', 'suv', 'two-wheeler', 'commercial', 'three-wheeler', 'tractor'],
  },
  {
    id: 'inverter',
    name: 'Inverter Batteries',
    children: ['inverter'],
  },
  {
    id: 'genset',
    name: 'Genset Batteries',
    children: ['genset'],
  },
]

export const trustHighlights = [
  {
    id: 'genuine',
    title: 'Genuine Exide',
    description: 'Authorised Exide Care showroom — asli product, clear billing.',
  },
  {
    id: 'rated',
    title: '5.0 on Google',
    description: '710+ Google reviews — Thaltej customers pe trust.',
  },
  {
    id: 'range',
    title: 'Poori Exide Care range',
    description: 'Car se inverter tak — ek hi showroom pe enquire karo.',
  },
  {
    id: 'local',
    title: 'Thaltej showroom',
    description: 'Sal Hospital / Surdhara Circle ke paas, free parking.',
  },
]
