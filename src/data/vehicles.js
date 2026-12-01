/**
 * Battery Finder vehicle tree — frontend-only structured data.
 * Compatibility is NOT claimed unless verified. Matching products are
 * filtered by vehicle type category only; customers should confirm fitment
 * with the showroom via WhatsApp or visit.
 */

export const vehicleTree = [
  {
    id: 'car',
    label: 'Car',
    productCategories: ['car'],
    brands: [
      {
        id: 'maruti-suzuki',
        label: 'Maruti Suzuki',
        models: ['Swift', 'Baleno', 'Dzire', 'WagonR', 'Alto', 'Celerio', 'Brezza', 'Ertiga', 'Other'],
      },
      {
        id: 'hyundai',
        label: 'Hyundai',
        models: ['i20', 'Venue', 'Creta', 'Grand i10', 'Aura', 'Verna', 'Other'],
      },
      {
        id: 'tata',
        label: 'Tata',
        models: ['Tiago', 'Altroz', 'Punch', 'Nexon', 'Tigor', 'Other'],
      },
      {
        id: 'honda',
        label: 'Honda',
        models: ['City', 'Amaze', 'Jazz', 'Other'],
      },
      {
        id: 'toyota',
        label: 'Toyota',
        models: ['Glanza', 'Urban Cruiser', 'Innova', 'Fortuner', 'Other'],
      },
      {
        id: 'other-car',
        label: 'Other Brand',
        models: ['Other'],
      },
    ],
  },
  {
    id: 'two-wheeler',
    label: 'Bike / Scooter',
    productCategories: ['two-wheeler'],
    brands: [
      {
        id: 'honda-2w',
        label: 'Honda',
        models: ['Activa', 'Shine', 'Unicorn', 'Dio', 'Other'],
      },
      {
        id: 'hero',
        label: 'Hero',
        models: ['Splendor', 'HF Deluxe', 'Passion', 'Xtreme', 'Other'],
      },
      {
        id: 'tvs',
        label: 'TVS',
        models: ['Jupiter', 'Apache', 'Ntorq', 'Raider', 'Other'],
      },
      {
        id: 'bajaj',
        label: 'Bajaj',
        models: ['Pulsar', 'Platina', 'CT', 'Chetak', 'Other'],
      },
      {
        id: 'yamaha',
        label: 'Yamaha',
        models: ['FZ', 'R15', 'MT', 'Other'],
      },
      {
        id: 'other-2w',
        label: 'Other Brand',
        models: ['Other'],
      },
    ],
  },
  {
    id: 'suv',
    label: 'SUV / MUV',
    productCategories: ['suv', 'car'],
    brands: [
      {
        id: 'mahindra',
        label: 'Mahindra',
        models: ['XUV700', 'Scorpio', 'Bolero', 'Thar', 'XUV300', 'Other'],
      },
      {
        id: 'tata-suv',
        label: 'Tata',
        models: ['Harrier', 'Safari', 'Nexon', 'Punch', 'Other'],
      },
      {
        id: 'hyundai-suv',
        label: 'Hyundai',
        models: ['Creta', 'Venue', 'Alcazar', 'Tucson', 'Other'],
      },
      {
        id: 'toyota-suv',
        label: 'Toyota',
        models: ['Innova Crysta', 'Fortuner', 'Urban Cruiser', 'Other'],
      },
      {
        id: 'other-suv',
        label: 'Other Brand',
        models: ['Other'],
      },
    ],
  },
  {
    id: 'commercial',
    label: 'Commercial Vehicle',
    productCategories: ['commercial'],
    brands: [
      {
        id: 'tata-cv',
        label: 'Tata',
        models: ['Ace', 'Intra', '407', 'LPT', 'Other'],
      },
      {
        id: 'mahindra-cv',
        label: 'Mahindra',
        models: ['Bolero Pickup', 'Jeeto', 'Supro', 'Other'],
      },
      {
        id: 'ashok-leyland',
        label: 'Ashok Leyland',
        models: ['Dost', 'Partner', 'Other'],
      },
      {
        id: 'other-cv',
        label: 'Other Brand',
        models: ['Other'],
      },
    ],
  },
  {
    id: 'home',
    label: 'Home / Inverter',
    productCategories: ['inverter'],
    brands: [
      {
        id: 'home-inverter',
        label: 'Home Inverter',
        models: ['Tubular Battery', 'Backup Upgrade', 'New Installation', 'Other'],
      },
    ],
  },
  {
    id: 'solar',
    label: 'Solar Application',
    productCategories: ['solar'],
    brands: [
      {
        id: 'solar-app',
        label: 'Solar System',
        models: ['Rooftop Solar', 'Solar Lighting', 'Hybrid System', 'Other'],
      },
    ],
  },
]

export const fuelTypes = ['Petrol', 'Diesel', 'CNG', 'Electric / Hybrid', 'Not Applicable']
