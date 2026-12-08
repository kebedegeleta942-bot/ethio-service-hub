import { ServiceType, PlatformRules } from '../types';

export const mockServiceTypes: ServiceType[] = [
  // Electrical
  {
    id: 'st_elec_inst',
    categoryId: 'electrical',
    name: 'Installation',
    nameAm: 'አዲስ የኤሌክትሪክ ዝርጋታ',
    nameOm: 'Elektirikii Dhaabuu',
    description: 'Conduit piping, 3-phase wiring, main distribution board, sockets & fixtures',
    active: true,
    estimatedPriceRange: 'ETB 800 – 2,500',
    suggestedPricingUnit: 'per_job'
  },
  {
    id: 'st_elec_rep',
    categoryId: 'electrical',
    name: 'Repair & Fault Finding',
    nameAm: 'ብልሽት ፍለጋ እና ጥገና',
    nameOm: 'Suphaa Badii',
    description: 'Diagnosing short circuits, breaker tripping, faulty switches, voltage surge protection',
    active: true,
    estimatedPriceRange: 'ETB 500 – 1,500',
    suggestedPricingUnit: 'per_job'
  },
  {
    id: 'st_elec_maint',
    categoryId: 'electrical',
    name: 'Maintenance & Upgrades',
    nameAm: 'የኤሌክትሪክ እድሳትና ቁጥጥር',
    nameOm: 'Haromsiisa Elektirikii',
    description: 'Earthing rod testing, wire rewiring, transformer & breaker preventive upkeep',
    active: true,
    estimatedPriceRange: 'ETB 600 – 1,800',
    suggestedPricingUnit: 'per_job'
  },
  {
    id: 'st_elec_insp',
    categoryId: 'electrical',
    name: 'Safety Inspection',
    nameAm: 'የኤሌክትሪክ ደህንነት ፍተሻ',
    nameOm: 'Qorannoo Nageenyaa',
    description: 'Full residential or commercial building electrical audit, fire risk inspection',
    active: true,
    estimatedPriceRange: 'ETB 400 – 1,000',
    suggestedPricingUnit: 'assessment_based'
  },
  {
    id: 'st_elec_solar',
    categoryId: 'electrical',
    name: 'Solar & Backup Systems',
    nameAm: 'የፀሐይ ብርሃን ኃይል እና ኢንቨርተር',
    nameOm: 'Sooleeraa fi Invertarii',
    description: 'Solar PV mounting, battery storage wiring, automated transfer switch (ATS)',
    active: true,
    estimatedPriceRange: 'ETB 2,000 – 6,000',
    suggestedPricingUnit: 'per_job'
  },

  // Plumbing
  {
    id: 'st_plumb_inst',
    categoryId: 'plumbing',
    name: 'Piping & Fixture Installation',
    nameAm: 'አዲስ የቧንቧ ዝርጋታ',
    nameOm: 'Ujummoo Dhaabuu',
    description: 'PPR and PVC water pipelines, sink fitting, water meter, shower heads',
    active: true,
    estimatedPriceRange: 'ETB 700 – 2,200',
    suggestedPricingUnit: 'per_job'
  },
  {
    id: 'st_plumb_rep',
    categoryId: 'plumbing',
    name: 'Leak Repair & Unclogging',
    nameAm: 'ፍሳሽ እና የቧንቧ ፍሳሽ ጥገና',
    nameOm: 'Ujummoo Dhangala\'aa Suphuu',
    description: 'Fixing burst pipes, high-pressure unclogging, toilet flapper & valve repair',
    active: true,
    estimatedPriceRange: 'ETB 500 – 1,400',
    suggestedPricingUnit: 'per_job'
  },
  {
    id: 'st_plumb_maint',
    categoryId: 'plumbing',
    name: 'Tank & Pump Maintenance',
    nameAm: 'የውሃ ታንከር እና ፓምፕ ጥገና',
    nameOm: 'Bishaan Taankii fi Paampii',
    description: 'Water pressure booster pumps, float valve replacements, tank sterilization',
    active: true,
    estimatedPriceRange: 'ETB 800 – 2,500',
    suggestedPricingUnit: 'per_job'
  },

  // Computer & IT
  {
    id: 'st_it_laptop',
    categoryId: 'computer-it',
    name: 'Laptop Hardware Repair',
    nameAm: 'የላፕቶፕ ሀርድዌር ጥገና',
    nameOm: 'Suphaa Laaptooppii',
    description: 'Motherboard microsoldering, broken hinges, screen panels, keyboards & fans',
    active: true,
    estimatedPriceRange: 'ETB 400 – 1,800',
    suggestedPricingUnit: 'per_job'
  },
  {
    id: 'st_it_desktop',
    categoryId: 'computer-it',
    name: 'Desktop Servicing & Assembly',
    nameAm: 'ዴስክቶፕ ኮምፒውተር ሰርቪስ',
    nameOm: 'Kompitara Taablee Suphuu',
    description: 'Power supply units, thermal paste renewal, GPU upgrades, RAM & SSD cloning',
    active: true,
    estimatedPriceRange: 'ETB 300 – 1,200',
    suggestedPricingUnit: 'per_job'
  },
  {
    id: 'st_it_soft',
    categoryId: 'computer-it',
    name: 'Software Installation & OS',
    nameAm: 'ኦፕሬቲንግ ሲስተም እና ሶፍትዌር',
    nameOm: 'Dhaabbata Sooftiweerii',
    description: 'Clean Windows/Linux OS install, driver configurations, antivirus, office software',
    active: true,
    estimatedPriceRange: 'ETB 250 – 700',
    suggestedPricingUnit: 'per_job'
  },
  {
    id: 'st_it_net',
    categoryId: 'computer-it',
    name: 'Network & WiFi Setup',
    nameAm: 'ኔትወርክ እና ዋይፋይ ዝርጋታ',
    nameOm: 'Neetwoorkii fi WiFi',
    description: 'Office LAN cabling, router & access point mesh, printer sharing, bandwidth limiting',
    active: true,
    estimatedPriceRange: 'ETB 800 – 3,000',
    suggestedPricingUnit: 'per_job'
  },

  // Phone Repair
  {
    id: 'st_ph_screen',
    categoryId: 'phone-repair',
    name: 'Screen & Touch Replacement',
    nameAm: 'የስክሪን እና ንክኪ ጥገና',
    nameOm: 'Iskiriinii Jijjiiruu',
    description: 'AMOLED/LCD screen replacement for Samsung, iPhone, Tecno, Infinix, Xiaomi',
    active: true,
    estimatedPriceRange: 'ETB 600 – 2,500',
    suggestedPricingUnit: 'per_job'
  },
  {
    id: 'st_ph_bat',
    categoryId: 'phone-repair',
    name: 'Battery & Charging Port',
    nameAm: 'ባትሪ እና ቻርጀር ፖርት',
    nameOm: 'Baatrii fi Chaarjara',
    description: 'Type-C / Lightning port micro-soldering, authentic battery swap, power IC check',
    active: true,
    estimatedPriceRange: 'ETB 300 – 900',
    suggestedPricingUnit: 'per_job'
  },

  // Cleaning
  {
    id: 'st_clean_deep',
    categoryId: 'cleaning',
    name: 'Deep Home Cleaning',
    nameAm: 'የሙሉ ቤት ጥልቅ ጽዳት',
    nameOm: 'Qulqullina Manaa Gad-fagoo',
    description: 'Kitchen degreasing, bathroom scrubbing, windows, dust removal, floor polish',
    active: true,
    estimatedPriceRange: 'ETB 800 – 2,500',
    suggestedPricingUnit: 'per_job'
  },
  {
    id: 'st_clean_sofa',
    categoryId: 'cleaning',
    name: 'Sofa & Carpet Wash',
    nameAm: 'የሶፋ እና ምንጣፍ እጥበት',
    nameOm: 'Soofaa fi Afata Dhiqsuu',
    description: 'Steam extraction cleaning, stain removal, fabric sanitization',
    active: true,
    estimatedPriceRange: 'ETB 400 – 1,500',
    suggestedPricingUnit: 'per_job'
  },

  // Home Repair
  {
    id: 'st_app_fridge',
    categoryId: 'home-repair',
    name: 'Refrigerator & Freezer Repair',
    nameAm: 'የፍሪጅ እና ማቀዝቀዣ ጥገና',
    nameOm: 'Firijii Suphuu',
    description: 'Gas refilling, thermostat replacement, compressor diagnostics',
    active: true,
    estimatedPriceRange: 'ETB 500 – 1,800',
    suggestedPricingUnit: 'per_job'
  },
  {
    id: 'st_app_mitad',
    categoryId: 'home-repair',
    name: 'Injera Mitad & Electric Stoves',
    nameAm: 'የእንጀራ ምጣድ እና ኤሌክትሪክ ምድጃ',
    nameOm: 'Eelee fi Isteevii Suphuu',
    description: 'Clay element replacement, thermostat wiring, ceramic insulator upgrades',
    active: true,
    estimatedPriceRange: 'ETB 300 – 850',
    suggestedPricingUnit: 'per_job'
  },

  // Painting
  {
    id: 'st_paint_int',
    categoryId: 'painting',
    name: 'Interior Wall Painting',
    nameAm: 'የውስጥ ግድግዳ ቀለም ቅብ',
    nameOm: 'Halluu Mana Keessaa',
    description: 'Wall putty preparation, primer coat, double emulsion or super-washable paint',
    active: true,
    estimatedPriceRange: 'ETB 80 – 150 per m²',
    suggestedPricingUnit: 'per_sqm'
  },

  // Carpentry
  {
    id: 'st_carp_furn',
    categoryId: 'carpentry',
    name: 'Custom Furniture & Cabinets',
    nameAm: 'የእንጨት እቃዎች እና ቁምሳጥን',
    nameOm: 'Hojii Minjaala fi Saanduqaa',
    description: 'MDF / solid wood wardrobes, kitchen base and hanging cabinets, TV display units',
    active: true,
    estimatedPriceRange: 'ETB 1,500 – 8,000',
    suggestedPricingUnit: 'per_job'
  },

  // Automotive
  {
    id: 'st_auto_diag',
    categoryId: 'automotive',
    name: 'Engine Diagnostic & Tune-up',
    nameAm: 'የመኪና ሞተር ኮምፒውተር ፍተሻ',
    nameOm: 'Qorannoo Makkinaa',
    description: 'OBD-II computer scanner, spark plug replacement, fuel injector cleaning',
    active: true,
    estimatedPriceRange: 'ETB 500 – 2,000',
    suggestedPricingUnit: 'per_job'
  }
];

export const defaultPlatformRules: PlatformRules = {
  allowedPricingUnits: [
    'per_job',
    'per_hour',
    'per_sqm',
    'per_day',
    'per_point',
    'assessment_based'
  ],
  allowPriceRanges: true,
  minAllowedEstimate: 50,
  maxAllowedEstimate: 250000,
  allowNegotiable: true,
  requireServiceApproval: true,
  providerSubscriptions: {
    free: 0,
    pro: 499,
    business: 999
  },
  featuredListingFeeWeekly: 250,
  searchBoostFee3Days: 150
};
