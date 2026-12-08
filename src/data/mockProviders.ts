import { Provider } from '../types';

export const mockProviders: Provider[] = [
  {
    id: 'prov_abebe_elec',
    userId: 'user_prov_1',
    businessName: 'Abebe Electrical Services',
    ownerName: 'Abebe Kebede',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300',
    isVerified: true,
    category: 'electrical',
    specialties: ['Residential Wiring', 'Breaker Panels', 'Solar Inverter Setup', 'Generator Maintenance'],
    rating: 4.9,
    reviewCount: 127,
    city: 'Adama',
    address: 'Posta Bet, Near Commercial Bank of Ethiopia',
    serviceAreas: ['Posta Bet', 'Kebele 02 (Center)', 'Bole Sub-city', 'Wonji Road', 'ASTU Campus Zone'],
    startingPrice: 500,
    completedJobs: 194,
    yearsOfExperience: 9,
    responseRate: 98,
    responseTime: 'Within 15 mins',
    bio: 'Certified electrical technician with 9+ years of field experience handling domestic and industrial electrical installations across Adama and Oromia.',
    about: 'Abebe Electrical Services was established in 2017 to provide reliable, code-compliant electrical maintenance in Adama. From rewiring older residential compounds to installing automatic transfer switches for standby generators and solar backups, we deliver fast, certified workmanship with safety as top priority.',
    languages: ['Afaan Oromo', 'Amharic', 'English'],
    phone: '+251 91 222 3344',
    email: 'abebe.electrical@gmail.com',
    workingHours: 'Mon - Sat: 8:00 AM - 7:00 PM',
    businessType: 'registered_company',
    joinedDate: 'May 2024',
    isFavorite: true,
    portfolio: [
      {
        id: 'port_1',
        title: 'Complete 3-Phase Residential Wiring',
        description: 'New G+2 villa wiring in Bole Sub-city, Adama including safety ground rod and distribution boards.',
        imageUrl: '/src/assets/images/service_electrician_1790408472374.jpg',
        category: 'electrical',
        dateCompleted: 'January 2026'
      },
      {
        id: 'port_2',
        title: '5kVA Solar Hybrid Backup Installation',
        description: 'Installed 8 solar panels, lithium battery pack, and smart inverter for continuous medical clinic power.',
        imageUrl: '/src/assets/images/service_electronics_1790408462371.jpg',
        category: 'electrical',
        dateCompleted: 'December 2025'
      },
      {
        id: 'port_3',
        title: 'Industrial Circuit Breaker Upgrade',
        description: 'Replacement of faulty circuit breaker modules at a bakery facility along Wonji Road.',
        imageUrl: '/src/assets/images/hero_ethio_services_1790408452416.jpg',
        category: 'electrical',
        dateCompleted: 'February 2026'
      }
    ],
    services: [
      {
        id: 'srv_ab_1',
        providerId: 'prov_abebe_elec',
        name: 'Electrical Diagnostics & Fault Repair',
        description: 'Rapid troubleshooting for short circuits, tripping breakers, dead sockets, and voltage fluctuations.',
        category: 'electrical',
        startingPrice: 500,
        pricingType: 'fixed',
        estimatedDuration: '1 - 2 hours',
        active: true
      },
      {
        id: 'srv_ab_2',
        providerId: 'prov_abebe_elec',
        name: 'Full Home Electrical Installation',
        description: 'End-to-end conduit piping, cable pulling, switchboard mounting, and safety testing for new or remodeled homes.',
        category: 'electrical',
        startingPrice: 3500,
        pricingType: 'quote',
        estimatedDuration: '2 - 4 days',
        active: true
      },
      {
        id: 'srv_ab_3',
        providerId: 'prov_abebe_elec',
        name: 'Solar Power & Inverter Backup Setup',
        description: 'Custom sizing, mounting, wiring, and commissioning of solar photovoltaic panels and battery storage.',
        category: 'electrical',
        startingPrice: 2500,
        pricingType: 'quote',
        estimatedDuration: '4 - 8 hours',
        active: true
      }
    ]
  },
  {
    id: 'prov_gemechu_plumb',
    userId: 'user_prov_2',
    businessName: 'Gemechu Master Plumbing',
    ownerName: 'Gemechu Desta',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300',
    isVerified: true,
    category: 'plumbing',
    specialties: ['PPR Pipe Welding', 'Water Pump Repair', 'Water Tank Hookups', 'Bathroom Renovations'],
    rating: 4.8,
    reviewCount: 94,
    city: 'Adama',
    address: 'Geda Area, Kebele 04 Market Road',
    serviceAreas: ['Geda Area', 'Boku Shenen', 'Hospital Area', 'Posta Bet'],
    startingPrice: 450,
    completedJobs: 162,
    yearsOfExperience: 7,
    responseRate: 95,
    responseTime: 'Within 30 mins',
    bio: 'Professional plumber specializing in high-pressure water systems, leak detection, and sanitary plumbing fittings.',
    about: 'Trained at Adama TVET College with advanced certifications in pressurized fluid mechanics. We handle everything from urgent kitchen sink leaks to complete multistory water reservoir pumping stations.',
    languages: ['Afaan Oromo', 'Amharic'],
    phone: '+251 94 555 6677',
    email: 'gemechu.plumbing@gmail.com',
    workingHours: 'Mon - Sun: 7:30 AM - 8:00 PM (Emergency calls 24/7)',
    businessType: 'individual',
    joinedDate: 'June 2024',
    isFavorite: false,
    portfolio: [
      {
        id: 'port_g1',
        title: '3,000L Overhead Water Tank & Booster Pump',
        description: 'Complete PVC & PPR pipe installation with automatic float switch for uninterrupted domestic supply.',
        imageUrl: '/src/assets/images/hero_ethio_services_1790408452416.jpg',
        category: 'plumbing',
        dateCompleted: 'February 2026'
      },
      {
        id: 'port_g2',
        title: 'Modern Bathroom Sanitary Reticulation',
        description: 'Concealed shower mixer and drainage installation in residential apartment.',
        imageUrl: '/src/assets/images/service_electrician_1790408472374.jpg',
        category: 'plumbing',
        dateCompleted: 'January 2026'
      }
    ],
    services: [
      {
        id: 'srv_gm_1',
        providerId: 'prov_gemechu_plumb',
        name: 'Urgent Leak Repair & Clog Removal',
        description: 'Fast resolution for leaking kitchen sinks, burst PPR joints, and blocked drainage lines.',
        category: 'plumbing',
        startingPrice: 450,
        pricingType: 'fixed',
        estimatedDuration: '1 - 2 hours',
        active: true
      },
      {
        id: 'srv_gm_2',
        providerId: 'prov_gemechu_plumb',
        name: 'Water Pump & Pressure Tank Setup',
        description: 'Installation and servicing of Italian & Chinese surface booster pumps with pressure control switch.',
        category: 'plumbing',
        startingPrice: 1800,
        pricingType: 'fixed',
        estimatedDuration: '3 - 5 hours',
        active: true
      }
    ]
  },
  {
    id: 'prov_adama_clean',
    userId: 'user_prov_3',
    businessName: 'Adama Clean & Shine',
    ownerName: 'Bethelhem Solomon',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300',
    isVerified: true,
    category: 'cleaning',
    specialties: ['Deep House Cleaning', 'Post-Construction Sanitization', 'Sofa & Carpet Wash', 'Office Janitorial'],
    rating: 4.9,
    reviewCount: 88,
    city: 'Adama',
    address: 'Boku Shenen, Near Awash International Bank',
    serviceAreas: ['Boku Shenen', 'Bole Sub-city', 'Kebele 02 (Center)', 'Mebrat Hayl'],
    startingPrice: 800,
    completedJobs: 135,
    yearsOfExperience: 5,
    responseRate: 99,
    responseTime: 'Within 20 mins',
    bio: 'Eco-conscious professional residential and commercial deep cleaning company using safe, hospital-grade cleaning agents.',
    about: 'Adama Clean & Shine brings European-standard hospitality cleaning to residential homes, business offices, and newly constructed villas. Our fully vetted team brings all necessary industrial vacuums and detergents.',
    languages: ['Amharic', 'Afaan Oromo', 'English'],
    phone: '+251 91 777 8899',
    email: 'adama.clean@gmail.com',
    workingHours: 'Mon - Sun: 7:00 AM - 6:00 PM',
    businessType: 'registered_company',
    joinedDate: 'August 2024',
    isFavorite: true,
    portfolio: [
      {
        id: 'port_c1',
        title: 'G+1 Villa Post-Construction Sparkle Clean',
        description: 'Complete cement dust removal, window polishing, and tile scrubbing for a newly constructed residence.',
        imageUrl: '/src/assets/images/hero_ethio_services_1790408452416.jpg',
        category: 'cleaning',
        dateCompleted: 'February 2026'
      }
    ],
    services: [
      {
        id: 'srv_cl_1',
        providerId: 'prov_adama_clean',
        name: 'Standard Home Deep Clean (2-3 Bedrooms)',
        description: 'Comprehensive sanitization of floors, kitchen surfaces, bathrooms, and dust removal.',
        category: 'cleaning',
        startingPrice: 1200,
        pricingType: 'fixed',
        estimatedDuration: '3 - 5 hours',
        active: true
      },
      {
        id: 'srv_cl_2',
        providerId: 'prov_adama_clean',
        name: 'Sofa & Upholstery Deep Steam Extraction',
        description: 'Hot water injection and dirt extraction for living room salon sets and dining chairs.',
        category: 'cleaning',
        startingPrice: 800,
        pricingType: 'fixed',
        estimatedDuration: '2 hours',
        active: true
      }
    ]
  },
  {
    id: 'prov_oromia_tech',
    userId: 'user_prov_4',
    businessName: 'Oromia Tech Clinic & Phone Lab',
    ownerName: 'Tariku Feyisa',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300',
    isVerified: true,
    category: 'phone-repair',
    specialties: ['OLED Screen Replacements', 'Micro-soldering Motherboards', 'Battery Swaps', 'Water Damage Recovery'],
    rating: 4.8,
    reviewCount: 156,
    city: 'Adama',
    address: 'Piazza Electronics Mall, 2nd Floor, Shop #24',
    serviceAreas: ['Kebele 02 (Center)', 'Posta Bet', 'ASTU Campus Zone', 'Bole Sub-city'],
    startingPrice: 350,
    completedJobs: 320,
    yearsOfExperience: 6,
    responseRate: 97,
    responseTime: 'Within 10 mins',
    bio: 'Precision electronics diagnostics and smartphone repair laboratory handling iPhone, Samsung, Tecno, Infinix, and iPads.',
    about: 'Equipped with anti-static workstations, digital microscopes, and genuine OEM display inventories. We serve students, professionals, and businesses across Adama with rapid same-day turnaround.',
    languages: ['Afaan Oromo', 'Amharic', 'English'],
    phone: '+251 92 888 1122',
    email: 'tariku.tech@gmail.com',
    workingHours: 'Mon - Sat: 8:30 AM - 7:30 PM',
    businessType: 'registered_company',
    joinedDate: 'July 2024',
    isFavorite: false,
    portfolio: [
      {
        id: 'port_tech1',
        title: 'Micro-soldering iPhone Audio IC',
        description: 'Board-level trace repair for microphone & speaker failure.',
        imageUrl: '/src/assets/images/service_electronics_1790408462371.jpg',
        category: 'phone-repair',
        dateCompleted: 'February 2026'
      }
    ],
    services: [
      {
        id: 'srv_ph_1',
        providerId: 'prov_oromia_tech',
        name: 'Screen / Display Replacement (Original Glass)',
        description: 'High-quality screen restoration with touch digitizer calibration and free screen protector.',
        category: 'phone-repair',
        startingPrice: 900,
        pricingType: 'quote',
        estimatedDuration: '45 mins',
        active: true
      },
      {
        id: 'srv_ph_2',
        providerId: 'prov_oromia_tech',
        name: 'Battery Replacement & Health Calibration',
        description: 'New high-capacity battery installation with 3-month replacement warranty.',
        category: 'phone-repair',
        startingPrice: 500,
        pricingType: 'fixed',
        estimatedDuration: '30 mins',
        active: true
      }
    ]
  },
  {
    id: 'prov_adama_auto',
    userId: 'user_prov_5',
    businessName: 'Addis-Adama Auto Masters',
    ownerName: 'Kassahun Worku',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=300',
    isVerified: true,
    category: 'automotive',
    specialties: ['Computerized OBD2 Diagnostics', 'Brake Pad Servicing', 'Suspension Overhaul', 'Roadside Jumpstart'],
    rating: 4.7,
    reviewCount: 64,
    city: 'Adama',
    address: 'Expressway Exit, Wonji Road Bypass',
    serviceAreas: ['Wonji Road', 'Melka Adama', 'Hospital Area', 'Posta Bet'],
    startingPrice: 600,
    completedJobs: 98,
    yearsOfExperience: 11,
    responseRate: 92,
    responseTime: 'Within 25 mins',
    bio: 'Automotive mechanical technician with expertise in Toyota, Hyundai, Suzuki, and Isuzu vehicles.',
    about: 'Experienced in highway breakdown rescue and preventive maintenance. We carry mobile diagnostic scanners and quick repair parts directly to your location in Adama.',
    languages: ['Amharic', 'Afaan Oromo'],
    phone: '+251 91 333 4455',
    email: 'adama.automasters@gmail.com',
    workingHours: 'Mon - Sun: 7:00 AM - 9:00 PM',
    businessType: 'registered_company',
    joinedDate: 'September 2024',
    isFavorite: false,
    portfolio: [
      {
        id: 'port_auto1',
        title: 'Toyota Corolla Suspension & Shock Absorber Rebuild',
        description: 'Complete replacement of worn front bushings, link rods, and shock absorbers for rough road durability.',
        imageUrl: '/src/assets/images/hero_ethio_services_1790408452416.jpg',
        category: 'automotive',
        dateCompleted: 'January 2026'
      }
    ],
    services: [
      {
        id: 'srv_au_1',
        providerId: 'prov_adama_auto',
        name: 'OBD2 Computer Engine Diagnostic Scan',
        description: 'Complete readout of check-engine codes, sensor data, and immediate diagnostic guidance report.',
        category: 'automotive',
        startingPrice: 600,
        pricingType: 'fixed',
        estimatedDuration: '45 mins',
        active: true
      },
      {
        id: 'srv_au_2',
        providerId: 'prov_adama_auto',
        name: 'Emergency Roadside Assistance & Jumpstart',
        description: 'Rapid dispatch anywhere within Adama for flat tires, dead battery jumpstarts, and coolant leaks.',
        category: 'automotive',
        startingPrice: 800,
        pricingType: 'fixed',
        estimatedDuration: '1 hour',
        active: true
      }
    ]
  },
  {
    id: 'prov_wonji_carpentry',
    userId: 'user_prov_6',
    businessName: 'Wonji Custom Woodcraft',
    ownerName: 'Tolosa Hundessa',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=300',
    isVerified: false,
    category: 'carpentry',
    specialties: ['Custom Kitchen Cabinets', 'Modern Wardrobes', 'Door Frame Fitting', 'Hardwood Furniture'],
    rating: 4.6,
    reviewCount: 38,
    city: 'Adama',
    address: 'Wonji Road, Near Wood Mill Workshop',
    serviceAreas: ['Wonji Road', 'Boku Shenen', 'Melka Adama'],
    startingPrice: 1200,
    completedJobs: 54,
    yearsOfExperience: 8,
    responseRate: 91,
    responseTime: 'Within 45 mins',
    bio: 'Custom artisan carpenter and furniture manufacturer creating durable, modern timber furnishings.',
    about: 'Crafting premium wanza, tidh, and MDF furniture with immaculate edge-banding, soft-close hinges, and water-resistant finishes.',
    languages: ['Afaan Oromo', 'Amharic'],
    phone: '+251 93 444 7788',
    email: 'tolosa.carpenter@gmail.com',
    workingHours: 'Mon - Sat: 8:00 AM - 6:00 PM',
    businessType: 'individual',
    joinedDate: 'November 2024',
    isFavorite: false,
    portfolio: [
      {
        id: 'port_w1',
        title: 'Modular Acrylic Kitchen Cabinetry',
        description: 'Contemporary white & wood grain kitchen unit with quartz top preparation area.',
        imageUrl: '/src/assets/images/service_electrician_1790408472374.jpg',
        category: 'carpentry',
        dateCompleted: 'January 2026'
      }
    ],
    services: [
      {
        id: 'srv_w_1',
        providerId: 'prov_wonji_carpentry',
        name: 'Door & Lock Installation / Wood Trimming',
        description: 'Precision hanging of internal wooden doors, lock mortising, and architectural architrave fitting.',
        category: 'carpentry',
        startingPrice: 750,
        pricingType: 'fixed',
        estimatedDuration: '2 - 3 hours',
        active: true
      },
      {
        id: 'srv_w_2',
        providerId: 'prov_wonji_carpentry',
        name: 'Custom Sliding 3-Door Wardrobe',
        description: 'Design, cutting, delivery, and assembly of floor-to-ceiling bedroom storage wardrobe.',
        category: 'carpentry',
        startingPrice: 8500,
        pricingType: 'quote',
        estimatedDuration: '4 - 7 days',
        active: true
      }
    ]
  },
  {
    id: 'prov_habesha_tailor',
    userId: 'user_prov_7',
    businessName: 'Aster Habesha Kemis & Tailoring',
    ownerName: 'Aster Mengistu',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300',
    isVerified: true,
    category: 'tailoring',
    specialties: ['Traditional Habesha Kemis', 'Oromo Traditional Uffata', 'Custom Men Suits', 'Alterations'],
    rating: 4.9,
    reviewCount: 112,
    city: 'Adama',
    address: 'Kebele 02, Behind Central Market',
    serviceAreas: ['Kebele 02 (Center)', 'Posta Bet', 'Bole Sub-city'],
    startingPrice: 650,
    completedJobs: 178,
    yearsOfExperience: 12,
    responseRate: 96,
    responseTime: 'Within 20 mins',
    bio: 'Master tailor with 12+ years of creating handwoven traditional embroidery and modern contemporary evening dresses.',
    about: 'Aster Tailoring celebrates Ethiopian weaving traditions with precision modern cuts. We design wedding outfits, graduation gowns, and everyday bespoke apparel.',
    languages: ['Amharic', 'Afaan Oromo'],
    phone: '+251 91 999 2233',
    email: 'aster.tailoring@gmail.com',
    workingHours: 'Mon - Sat: 9:00 AM - 6:30 PM',
    businessType: 'registered_company',
    joinedDate: 'April 2024',
    isFavorite: false,
    portfolio: [
      {
        id: 'port_ast1',
        title: 'Hand-Embroidered Golden Thread Bridal Habesha Dress',
        description: 'Custom woven pure shemma fabric with ornate tibeb embroidery for wedding celebration.',
        imageUrl: '/src/assets/images/service_electronics_1790408462371.jpg',
        category: 'tailoring',
        dateCompleted: 'December 2025'
      }
    ],
    services: [
      {
        id: 'srv_as_1',
        providerId: 'prov_habesha_tailor',
        name: 'Garment Fitting & Alterations',
        description: 'Trousers hemming, waist adjustments, sleeve tapering, and zipper replacements.',
        category: 'tailoring',
        startingPrice: 300,
        pricingType: 'fixed',
        estimatedDuration: '1 - 2 days',
        active: true
      },
      {
        id: 'srv_as_2',
        providerId: 'prov_habesha_tailor',
        name: 'Custom Traditional Habesha Kemis Design',
        description: 'Tailored dress crafted to client measurements with custom neck and hem tibeb embroidery pattern.',
        category: 'tailoring',
        startingPrice: 3800,
        pricingType: 'quote',
        estimatedDuration: '7 - 14 days',
        active: true
      }
    ]
  },
  {
    id: 'prov_astu_tutors',
    userId: 'user_prov_8',
    businessName: 'Adama STEM Scholars Academy',
    ownerName: 'Dr. Eyob Assefa',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=300',
    isVerified: true,
    category: 'tutoring',
    specialties: ['Mathematics', 'Physics', 'Coding / Python', 'Grade 12 National Exam Prep'],
    rating: 4.9,
    reviewCount: 47,
    city: 'Adama',
    address: 'ASTU University North Gate, Innovation Zone',
    serviceAreas: ['ASTU Campus Zone', 'Bole Sub-city', 'Posta Bet', 'Hospital Area'],
    startingPrice: 300,
    completedJobs: 89,
    yearsOfExperience: 6,
    responseRate: 98,
    responseTime: 'Within 15 mins',
    bio: 'ASTU engineering lecturers and top graduate tutors offering home and hybrid STEM coaching for students.',
    about: 'Dedicated to inspiring Ethiopian youth into technology, engineering, and mathematics. We customize individual learning plans to build rock-solid conceptual mastery and high test scores.',
    languages: ['English', 'Amharic', 'Afaan Oromo'],
    phone: '+251 92 666 4433',
    email: 'eyob.stem@gmail.com',
    workingHours: 'Mon - Sun: 9:00 AM - 8:00 PM',
    businessType: 'registered_company',
    joinedDate: 'May 2024',
    isFavorite: false,
    portfolio: [
      {
        id: 'port_stem1',
        title: 'Grade 12 National Exam STEM Bootcamp',
        description: 'Intensive 6-week problem-solving workshop resulting in 95% pass rates for participants.',
        imageUrl: '/src/assets/images/hero_ethio_services_1790408452416.jpg',
        category: 'tutoring',
        dateCompleted: 'July 2025'
      }
    ],
    services: [
      {
        id: 'srv_tu_1',
        providerId: 'prov_astu_tutors',
        name: 'Private In-Home STEM Tutoring (Math / Physics)',
        description: 'One-on-one personalized coaching session with homework assistance and practice problem reviews.',
        category: 'tutoring',
        startingPrice: 400,
        pricingType: 'hourly',
        estimatedDuration: '2 hours / session',
        active: true
      },
      {
        id: 'srv_tu_2',
        providerId: 'prov_astu_tutors',
        name: 'Beginner Python & Web Development Coaching',
        description: 'Hands-on programming fundamentals, building practical web pages and automated scripts.',
        category: 'tutoring',
        startingPrice: 600,
        pricingType: 'hourly',
        estimatedDuration: '2 hours / session',
        active: true
      }
    ]
  }
];
