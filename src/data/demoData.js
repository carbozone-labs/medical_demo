export const DEMO_LAB_INFO = {
  name: 'Demo Pathology Lab',
  location: 'Your Area, City (Demo Location)',
  tagline: 'Accurate blood tests & home sample collection near you.',
  phoneDisplay: '+91 99999 99999 (Demo)',
  phoneHref: 'tel:+919999999999',
  whatsappNumber: '919999999999',
  address: 'Shop No. X, Main Road, Your Area, City (To be updated)',
  mapsEmbedUrl: 'https://www.google.com/maps?q=Pune,Maharashtra&output=embed',
  mapsDirectionsUrl: 'https://www.google.com/maps/search/?api=1&query=Diagnostic+Center',
  timingsNote: 'Confirm timings',
  timings: [
    { day: 'Mon – Sat', hours: '7:00 AM – 8:00 PM' },
    { day: 'Sunday', hours: '7:00 AM – 1:00 PM' },
  ],
  disclaimer:
    'Demo Preview — All names, prices, timings, FAQs, phone numbers, and reports shown are sample placeholders for demonstration.',
};

export const TEST_CATEGORIES = [
  'All',
  'Blood Tests',
  'Diabetes & Thyroid',
  'Heart & Liver',
  'Packages',
];

export const DEMO_TESTS_AND_PACKAGES = [
  {
    id: 'cbc',
    name: 'CBC (Complete Blood Count)',
    category: 'Blood Tests',
    description: 'Checks hemoglobin, RBC, WBC, and platelet count for overall blood health.',
    fasting: 'No fasting',
    price: '₹300',
    featured: true,
    popular: false,
  },
  {
    id: 'blood-sugar',
    name: 'Blood Sugar (Fasting / PP)',
    category: 'Diabetes & Thyroid',
    description: 'Measures fasting and post-meal glucose levels for diabetes screening.',
    fasting: 'Fasting needed',
    price: '₹150',
    featured: true,
    popular: false,
  },
  {
    id: 'thyroid-profile',
    name: 'Thyroid Profile (T3, T4, TSH)',
    category: 'Diabetes & Thyroid',
    description: 'Evaluates thyroid gland function, metabolism, and hormone balance.',
    fasting: 'No fasting',
    price: '₹550',
    featured: true,
    popular: false,
  },
  {
    id: 'lipid-profile',
    name: 'Lipid Profile',
    category: 'Heart & Liver',
    description: 'Measures total cholesterol, HDL, LDL, and triglycerides for heart health.',
    fasting: 'Fasting needed',
    price: '₹600',
    featured: true,
    popular: false,
  },
  {
    id: 'full-body-basic',
    name: 'Basic Full Body Checkup',
    category: 'Packages',
    description: 'Includes CBC, Blood Sugar, Lipid Profile, Liver & Kidney screening.',
    fasting: 'Fasting needed',
    price: '₹1,199',
    featured: true,
    popular: true,
  },
  {
    id: 'hba1c',
    name: 'HbA1c (3-Month Sugar)',
    category: 'Diabetes & Thyroid',
    description: 'Shows your average blood sugar control over the past 2–3 months.',
    fasting: 'No fasting',
    price: '₹450',
    featured: false,
    popular: false,
  },
  {
    id: 'lft',
    name: 'Liver Function Test (LFT)',
    category: 'Heart & Liver',
    description: 'Checks SGOT, SGPT, bilirubin, and liver protein levels.',
    fasting: 'Fasting preferred',
    price: '₹550',
    featured: false,
    popular: false,
  },
  {
    id: 'kft',
    name: 'Kidney Function Test (KFT)',
    category: 'Heart & Liver',
    description: 'Monitors creatinine, blood urea, uric acid, and electrolytes.',
    fasting: 'No fasting',
    price: '₹600',
    featured: false,
    popular: false,
  },
  {
    id: 'vitamin-combo',
    name: 'Vitamin D & B12 Combo',
    category: 'Blood Tests',
    description: 'Screens for common fatigue, bone strength, and nerve health deficiencies.',
    fasting: 'No fasting',
    price: '₹1,100',
    featured: false,
    popular: false,
  },
  {
    id: 'fever-panel',
    name: 'Fever Panel (Basic Screening)',
    category: 'Blood Tests',
    description: 'Quick screening for common seasonal fever markers along with CBC.',
    fasting: 'No fasting',
    price: '₹850',
    featured: false,
    popular: false,
  },
  {
    id: 'full-body-advanced',
    name: 'Advanced Full Body Package',
    category: 'Packages',
    description: 'Basic Full Body + Thyroid Profile, HbA1c, Vitamin D, and Vitamin B12.',
    fasting: 'Fasting needed',
    price: '₹2,199',
    featured: false,
    popular: true,
  },
];

export const TIME_SLOTS = [
  'Morning 7–9 AM',
  '9–11 AM',
  'Afternoon 12–4 PM',
  'Evening 5–8 PM',
];

export const REPORT_STEPS = [
  {
    step: 1,
    title: 'Sample Collection',
    description: 'Lab par ya ghar se (Visit the lab or book home sample collection)',
    icon: 'testTube',
  },
  {
    step: 2,
    title: 'Lab Processing',
    description: 'Trusted & hygienic testing with quality checks',
    icon: 'shield',
  },
  {
    step: 3,
    title: 'Get Reports',
    description: 'WhatsApp par digital PDF ya lab se hard copy',
    icon: 'fileText',
  },
];

export const DEMO_FAQS = [
  {
    id: 'fasting',
    question: 'Kya test se pehle fasting (khali pet) zaroori hai?',
    answer:
      'Fasting sugar aur lipid profile ke liye aamtaur par 10–12 ghante fasting ki zaroorat hoti hai. Confirm with lab before visit.',
  },
  {
    id: 'home-charge',
    question: 'Home collection ka extra charge lagta hai?',
    answer:
      'Area aur test amount ke hisaab se charges depend karte hain. WhatsApp par confirm karein.',
  },
  {
    id: 'report-time',
    question: 'Report kitne time mein milti hai?',
    answer:
      'Zyadatar routine blood tests ki report same day evening tak WhatsApp par mil jaati hai.',
  },
  {
    id: 'whatsapp-valid',
    question: 'Kya report WhatsApp par valid hoti hai?',
    answer:
      'Haan, doctor ko dikhane ke liye digital PDF WhatsApp par bheji jaati hai, aur hard copy lab se le sakte hain.',
  },
];
