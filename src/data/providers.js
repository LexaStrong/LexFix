export const providers = [
  {
    id: 'james-mensah',
    name: 'James Mensah',
    photo: '/images/provider1.jpg',
    experience: 8,
    rating: 4.9,
    reviews: 4200,
    pricePerHour: 150,
    category: 'plumbing',
    specialties: ['Burst Pipes', 'Tap Repair', 'Water Tank', 'Borehole'],
    location: 'East Legon, Accra',
    distanceKm: 1.8,
    verified: true,
    verificationTier: 3, // 1 = ID, 2 = Tested, 3 = Master Artisan
    tierLabel: 'Master Craftsman & Vetted',
    languages: ['English', 'Twi', 'Ga'],
    responseTime: '15 mins',
    emergencyReady: true,
    badge: 'Certified Master Plumber',
    completedJobs: 342,
    portfolio: [
      {
        title: 'Water Tank & Booster Pump Installation',
        location: 'Trassaco Valley',
        before: 'Leaking underground pipe & low pressure',
        after: 'New 2500L poly tank + automatic booster pump installed',
        rating: 5,
        review: 'James arrived within 30 mins and fixed everything neatly!'
      },
      {
        title: 'Master Bathroom Complete Repiping',
        location: 'Airport Hills',
        before: 'Old corroded galvanized iron pipes burst inside drywall',
        after: 'PPR thermo-fusion welded pipes installed with 5-yr guarantee',
        rating: 5,
        review: 'Clean work and he gave us advice on maintenance.'
      }
    ]
  },
  {
    id: 'kwame-asante',
    name: 'Kwame Asante',
    photo: '/images/provider2.jpg',
    experience: 12,
    rating: 5.0,
    reviews: 12000,
    pricePerHour: 200,
    category: 'electrical',
    specialties: ['Wiring', 'Solar Inverter', 'Generator Servicing', 'Fault Diagnosis'],
    location: 'Osu, Accra',
    distanceKm: 2.3,
    verified: true,
    verificationTier: 3,
    tierLabel: 'Energy Commission Certified',
    languages: ['English', 'Twi'],
    responseTime: '20 mins',
    emergencyReady: true,
    badge: 'Licensed Master Electrician',
    completedJobs: 890,
    portfolio: [
      {
        title: '5kVA Hybrid Solar Inverter System',
        location: 'East Legon Hills',
        before: 'Frequent grid dumsor causing appliance failure',
        after: 'Installed 5kVA inverter with lithium batteries & smart changeover',
        rating: 5,
        review: 'Zero power cuts since Kwame did the installation.'
      }
    ]
  },
  {
    id: 'ama-darko',
    name: 'Ama Darko',
    photo: '/images/provider3.jpg',
    experience: 9,
    rating: 4.9,
    reviews: 3500,
    pricePerHour: 138,
    category: 'cleaning',
    specialties: ['Deep Cleaning', 'Post-Construction', 'Sofa/Carpet Cleaning'],
    location: 'Cantonments, Accra',
    distanceKm: 3.1,
    verified: true,
    verificationTier: 2,
    tierLabel: 'Trade-Tested & Insured',
    languages: ['English', 'Twi', 'Fante'],
    responseTime: '30 mins',
    emergencyReady: false,
    badge: 'Pro Cleaning Specialist',
    completedJobs: 275,
    portfolio: [
      {
        title: 'Post-Construction Deep Cleaning',
        location: 'Roman Ridge',
        before: 'Paint residue and heavy dust on porcelain tiles',
        after: 'Spotless floor restoration with industrial buffer',
        rating: 5,
        review: 'The house was sparkling clean before move-in!'
      }
    ]
  },
  {
    id: 'kofi-boateng',
    name: 'Kofi Boateng',
    photo: '/images/provider4.jpg',
    experience: 10,
    rating: 4.6,
    reviews: 10000,
    pricePerHour: 199,
    category: 'carpentry',
    specialties: ['Wardrobes', 'Kitchen Cabinets', 'Door Locks', 'Roof Truss'],
    location: 'Spintex, Accra',
    distanceKm: 4.0,
    verified: true,
    verificationTier: 2,
    tierLabel: 'Trade-Tested Artisan',
    languages: ['English', 'Twi'],
    responseTime: '45 mins',
    emergencyReady: false,
    badge: 'Master Joiner & Carpenter',
    completedJobs: 412,
    portfolio: [
      {
        title: 'Modern Acrylic Kitchen Cabinets',
        location: 'Sakumono',
        before: 'Termite damaged wooden drawers',
        after: 'Waterproof high-gloss marine ply modular kitchen',
        rating: 5,
        review: 'Stunning woodwork and very neat hinges.'
      }
    ]
  },
  {
    id: 'yaw-frimpong',
    name: 'Yaw Frimpong',
    photo: '/images/provider5.jpg',
    experience: 15,
    rating: 4.8,
    reviews: 8500,
    pricePerHour: 180,
    category: 'welding',
    specialties: ['Automated Gates', 'Electric Fence', 'Burglar Proofing'],
    location: 'Tema, Accra',
    distanceKm: 6.2,
    verified: true,
    verificationTier: 3,
    tierLabel: 'Certified Metal Fabricator',
    languages: ['English', 'Twi', 'Ga'],
    responseTime: '30 mins',
    emergencyReady: true,
    badge: 'Security Fabrication Expert',
    completedJobs: 560,
    portfolio: []
  },
  {
    id: 'daniel-tetteh',
    name: 'Daniel Tetteh',
    photo: '/images/provider7.jpg',
    experience: 11,
    rating: 4.9,
    reviews: 6200,
    pricePerHour: 160,
    category: 'ac-refrigeration',
    specialties: ['AC Gas Refill', 'Compressor Replacement', 'Chiller Servicing'],
    location: 'Airport Residential, Accra',
    distanceKm: 1.5,
    verified: true,
    verificationTier: 3,
    tierLabel: 'HVAC Certified Master',
    languages: ['English', 'Ga', 'Twi'],
    responseTime: '20 mins',
    emergencyReady: true,
    badge: 'Certified HVAC Engineer',
    completedJobs: 620,
    portfolio: []
  }
];

export function getProvidersByCategory(categoryId) {
  return providers.filter(p => p.category === categoryId);
}

export function getProviderById(providerId) {
  return providers.find(p => p.id === providerId) || providers[0];
}

export function formatReviewCount(count) {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}k`;
  }
  return count.toString();
}
