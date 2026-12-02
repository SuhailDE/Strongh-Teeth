export interface Treatment {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  duration: string;
  startingPrice: string;
  numericPrice: number;
  visualKey:
    | 'cleaning'
    | 'whitening'
    | 'implants'
    | 'braces'
    | 'rootCanal'
    | 'cosmetic'
    | 'pediatric'
    | 'emergency';
  highlights: string[];
  idealFor: string;
}

export interface Dentist {
  id: string;
  name: string;
  specialization: string;
  experience: string;
  rating: number;
  reviewCount: number;
  image: string;
  consultationFee: number;
  education: string;
  languages: string[];
  availability: string;
  bio: string;
  specialties: string[];
}

export interface WhyFeature {
  id: string;
  title: string;
  description: string;
  iconName:
    | 'cpu'
    | 'award'
    | 'heart'
    | 'receipt'
    | 'calendar'
    | 'clock';
}

export interface Testimonial {
  id: string;
  name: string;
  initials: string;
  treatment: string;
  rating: number;
  quote: string;
  outcome: string;
  visitDate: string;
}

export interface BeforeAfterCase {
  id: string;
  title: string;
  treatment: string;
  duration: string;
  summary: string;
  afterImage: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const TREATMENTS: Treatment[] = [
  {
    id: 'teeth-cleaning',
    title: 'Teeth Cleaning',
    shortDescription:
      'Ultrasonic plaque removal, gentle airflow polishing, and comprehensive gum health screening.',
    fullDescription:
      'Our Swiss Guided Biofilm Therapy gently lifts plaque and surface stains using warm micro-water jets without scraping sensitive enamel.',
    duration: '40 min',
    startingPrice: '$120',
    numericPrice: 120,
    visualKey: 'cleaning',
    highlights: [
      'Warm water ultrasonic scaling for sensitive teeth',
      'Enamel-safe airflow stain removal',
      'Digital cavity and gum pocket check',
    ],
    idealFor: 'Routine 6-month preventive wellness and fresh breath.',
  },
  {
    id: 'teeth-whitening',
    title: 'Teeth Whitening',
    shortDescription:
      'In-clinic LED enamel brightening engineered for up to 6 shades whiter results with zero sensitivity.',
    fullDescription:
      'Clinical-grade hydrogen peroxide gel paired with cold blue-spectrum LED light lifts deep discoloration while desensitizing minerals protect your enamel.',
    duration: '45–60 min',
    startingPrice: '$290',
    numericPrice: 290,
    visualKey: 'whitening',
    highlights: [
      'Desensitizing hydroxyapatite mineral barrier',
      'Up to 6 shades brighter in a single visit',
      'Dentist-supervised shade matching',
    ],
    idealFor: 'Coffee, tea, or age-related staining before major events.',
  },
  {
    id: 'dental-implants',
    title: 'Dental Implants',
    shortDescription:
      '3D-guided titanium root placement and custom ceramic crowns built to feel like natural teeth.',
    fullDescription:
      'Using 3D CBCT bone mapping, we place biocompatible titanium implants with computer-guided precision for rapid healing and lifelike aesthetics.',
    duration: '90 min',
    startingPrice: '$1,450',
    numericPrice: 1450,
    visualKey: 'implants',
    highlights: [
      '3D CBCT digital surgical planning',
      'Swiss medical-grade titanium & zirconia crown',
      'Lifetime structural implant warranty',
    ],
    idealFor: 'Permanent replacement of single or multiple missing teeth.',
  },
  {
    id: 'orthodontic-braces',
    title: 'Orthodontic Braces',
    shortDescription:
      'Virtually invisible clear aligners and low-profile ceramic braces mapped via 3D intraoral scanning.',
    fullDescription:
      'Skip messy putty impressions. We scan your bite in 90 seconds to preview your future smile alignment and craft precision aligners or ceramic brackets.',
    duration: '45 min scan',
    startingPrice: '$2,200',
    numericPrice: 2200,
    visualKey: 'braces',
    highlights: [
      'Digital 3D smile outcome preview before starting',
      'Clear aligner and ceramic bracket options',
      'Bi-monthly virtual or in-clinic progress checks',
    ],
    idealFor: 'Crowding, spacing, overbites, and adult smile alignment.',
  },
  {
    id: 'root-canal-treatment',
    title: 'Root Canal Treatment',
    shortDescription:
      'Microscope-assisted, pain-free endodontic therapy that preserves your natural tooth structure.',
    fullDescription:
      'Modern rotary instruments and local computer-assisted numbing turn root canal therapy into a calm, comfortable single-visit procedure.',
    duration: '60 min',
    startingPrice: '$580',
    numericPrice: 580,
    visualKey: 'rootCanal',
    highlights: [
      'Digital microscope precision cleaning',
      'Gentle buffered local anesthesia',
      'Same-day protective ceramic onlay option',
    ],
    idealFor: 'Deep decay, cracked teeth, or acute nerve sensitivity.',
  },
  {
    id: 'cosmetic-dentistry',
    title: 'Cosmetic Dentistry',
    shortDescription:
      'Ultra-thin porcelain veneers and composite bonding tailored to your facial symmetry.',
    fullDescription:
      'Hand-layered porcelain veneers and artistic composite edge bonding restore balance, proportion, and luminous translucency with minimal enamel prep.',
    duration: '60–90 min',
    startingPrice: '$650',
    numericPrice: 650,
    visualKey: 'cosmetic',
    highlights: [
      'Custom digital smile design mockups',
      'Stain-resistant translucent porcelain',
      'Minimally invasive tooth preparation',
    ],
    idealFor: 'Chipped edges, uneven tooth shapes, and full smile makeovers.',
  },
  {
    id: 'pediatric-dentistry',
    title: 'Pediatric Dentistry',
    shortDescription:
      'Gentle, anxiety-free checkups, fluoride sealants, and cavity prevention crafted for young smiles.',
    fullDescription:
      'Our calm, friendly specialists introduce children to dental care at their own pace with gentle explain-first techniques and protective molar sealants.',
    duration: '35 min',
    startingPrice: '$95',
    numericPrice: 95,
    visualKey: 'pediatric',
    highlights: [
      'Kid-friendly explain-and-show approach',
      'BPA-free protective molar sealants',
      'Early jaw growth & eruption monitoring',
    ],
    idealFor: 'Children and teens ages 2–17 building lifelong habits.',
  },
  {
    id: 'emergency-dental-care',
    title: 'Emergency Dental Care',
    shortDescription:
      'Same-day relief for severe toothaches, fractured crowns, knocked-out teeth, or swelling.',
    fullDescription:
      'Dedicated daily urgent slots ensure you are seen rapidly by a senior clinician for immediate pain relief, digital X-rays, and stabilization.',
    duration: '30–45 min',
    startingPrice: '$110',
    numericPrice: 110,
    visualKey: 'emergency',
    highlights: [
      'Priority same-day clinical triage',
      'Instant digital diagnostics & pain management',
      '24/7 direct on-call dentist phone line',
    ],
    idealFor: 'Sudden pain, dental trauma, lost fillings, or acute swelling.',
  },
];

export const DENTISTS: Dentist[] = [
  {
    id: 'dr-sophia-khanna',
    name: 'Dr. Sophia Khanna',
    specialization: 'Cosmetic Dentist',
    experience: '12 Years Experience',
    rating: 4.9,
    reviewCount: 318,
    image: '/src/assets/images/doctor_sophia_1796137538225.jpg',
    consultationFee: 85,
    education: 'DDS, University of California San Francisco',
    languages: ['English', 'Hindi'],
    availability: 'Mon – Fri · 9:00 AM – 6:00 PM',
    bio: 'Dr. Sophia Khanna specializes in minimally invasive porcelain veneers, digital smile design, and zero-sensitivity teeth whitening. Known for her unhurried chairside manner, she crafts natural smiles tailored to facial harmony.',
    specialties: ['Porcelain Veneers', 'LED Whitening', 'Composite Bonding'],
  },
  {
    id: 'dr-arjun-mehta',
    name: 'Dr. Arjun Mehta',
    specialization: 'Implantologist & Oral Surgeon',
    experience: '15 Years Experience',
    rating: 4.9,
    reviewCount: 274,
    image: '/src/assets/images/doctor_arjun_1796137540058.jpg',
    consultationFee: 95,
    education: 'DMD, Harvard School of Dental Medicine',
    languages: ['English', 'Gujarati'],
    availability: 'Tue – Sat · 8:30 AM – 5:30 PM',
    bio: 'Dr. Arjun Mehta leads ToothMate’s restorative implantology and micro-endodontic care. Using 3D CBCT surgical guides, he delivers predictable, comfortable tooth replacements and pain-free root canal procedures.',
    specialties: ['3D Guided Implants', 'Micro-Endodontics', 'Full-Arch Rehab'],
  },
  {
    id: 'dr-elena-bostova',
    name: 'Dr. Elena Bostova',
    specialization: 'Senior Orthodontist',
    experience: '10 Years Experience',
    rating: 5.0,
    reviewCount: 215,
    image: '/src/assets/images/doctor_elena_1796137540554.jpg',
    consultationFee: 80,
    education: 'DDS, MS Orthodontics, Columbia University',
    languages: ['English', 'Russian'],
    availability: 'Mon, Wed, Thu, Sat · 9:30 AM – 6:30 PM',
    bio: 'Dr. Elena Bostova designs precision clear aligner and ceramic orthodontic plans for adults and teens. Her digital 3D intraoral workflows eliminate messy molds and shorten overall alignment timelines.',
    specialties: ['Clear Aligners', 'Ceramic Braces', 'Pediatric Orthodontics'],
  },
];

export const WHY_TOOTHMATE: WhyFeature[] = [
  {
    id: 'advanced-tech',
    title: 'Advanced Technology',
    description:
      'Low-dose 3D CBCT imaging, painless laser diagnostics, and instant digital smile previews replace guesswork.',
    iconName: 'cpu',
  },
  {
    id: 'experienced-dentists',
    title: 'Experienced Dentists',
    description:
      'Board-certified specialists averaging 12+ years of clinical excellence across cosmetic, surgical, and pediatric care.',
    iconName: 'award',
  },
  {
    id: 'personalized-care',
    title: 'Personalized Care',
    description:
      'Unhurried appointments, noise-canceling comfort suites, and gentle buffered numbing built around anxious patients.',
    iconName: 'heart',
  },
  {
    id: 'transparent-pricing',
    title: 'Transparent Pricing',
    description:
      'Clear written estimates before any procedure starts, with zero hidden facility fees or surprise add-ons.',
    iconName: 'receipt',
  },
  {
    id: 'easy-booking',
    title: 'Easy Appointment Booking',
    description:
      'Reserve in-clinic or video consultations online in under 60 seconds with instant confirmation follow-ups.',
    iconName: 'calendar',
  },
  {
    id: 'emergency-support',
    title: '24/7 Emergency Support',
    description:
      'Round-the-clock on-call dentist triage and dedicated daily urgent care slots whenever sudden pain strikes.',
    iconName: 'clock',
  },
];

export const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Choose Treatment',
    description:
      'Select from preventive cleaning, whitening, aligners, implants, or urgent care with transparent starting rates.',
  },
  {
    step: '02',
    title: 'Select Dentist',
    description:
      'Match with a board-certified specialist based on your treatment goals, ratings, and availability.',
  },
  {
    step: '03',
    title: 'Pick Date & Time',
    description:
      'Choose an in-clinic visit or quick video consultation at a time slot that fits your schedule.',
  },
  {
    step: '04',
    title: 'Visit & Smile',
    description:
      'Arrive to a calm, glass-lit suite where every detail is prepared for a gentle, stress-free experience.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Nadia Lindqvist',
    initials: 'NL',
    treatment: 'Teeth Whitening',
    rating: 5,
    quote:
      'Dr. Sophia and her team made the entire experience comfortable and stress-free. My teeth brightened 5 shades in one lunch-hour visit with zero sensitivity.',
    outcome: '5 shades brighter in 50 minutes',
    visitDate: 'October 2026',
  },
  {
    id: 't2',
    name: 'Daniel Brooks',
    initials: 'DB',
    treatment: 'Dental Implants',
    rating: 5,
    quote:
      'After years of avoiding dental work from past anxiety, Dr. Arjun walked me through the 3D scan step by step. Recovery was remarkably smooth and painless.',
    outcome: 'Pain-free 3D guided implant',
    visitDate: 'September 2026',
  },
  {
    id: 't3',
    name: 'Priya Nair',
    initials: 'PN',
    treatment: 'Orthodontic Braces',
    rating: 5,
    quote:
      'Seeing the digital simulation of my teeth before starting clear aligners gave me total confidence. Eight months later, my bite feels effortless.',
    outcome: 'Aligned crowding in 8 months',
    visitDate: 'November 2026',
  },
  {
    id: 't4',
    name: 'Marcus Chen',
    initials: 'MC',
    treatment: 'Emergency Dental Care',
    rating: 5,
    quote:
      'I chipped a front tooth late Sunday evening and reached their urgent line within minutes. They saw me first thing Monday morning and repaired it seamlessly.',
    outcome: 'Same-morning seamless bonding',
    visitDate: 'November 2026',
  },
  {
    id: 't5',
    name: 'Hannah Alverez',
    initials: 'HA',
    treatment: 'Pediatric Dentistry',
    rating: 5,
    quote:
      'My six-year-old actually looks forward to going to ToothMate. The gentle explain-first routine completely removed any fear of dental checkups.',
    outcome: 'Zero anxiety pediatric checkup',
    visitDate: 'October 2026',
  },
];

export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: 'whitening-veneers',
    title: 'LED Enamel Brightening & Edge Contouring',
    treatment: 'Teeth Whitening + Cosmetic Bonding',
    duration: 'Single 60-min Visit',
    summary:
      'Lifted deep coffee staining by 6 shades and balanced worn incisal edges without drilling natural enamel.',
    afterImage: '/src/assets/images/smile_after_showcase_1796137538064.jpg',
  },
  {
    id: 'aligner-polish',
    title: 'Clear Aligner Symmetry & Polishing',
    treatment: 'Orthodontic Braces + Airflow Cleaning',
    duration: '7 Months',
    summary:
      'Closed mild front spacing with ultra-clear aligners followed by mineral enamel polishing.',
    afterImage: '/src/assets/images/smile_after_showcase_1796137538064.jpg',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How do I book an appointment?',
    answer:
      'Use our online appointment form above to pick your treatment, preferred specialist, date, and time in under a minute. You can choose either an in-clinic visit or a video consultation, and our care coordinator will confirm your slot promptly.',
  },
  {
    id: 'faq-2',
    question: 'How much does a consultation cost?',
    answer:
      'Initial specialist consultations start at $80–$95 depending on your chosen doctor and include a comprehensive oral evaluation and digital treatment plan. Preventive cleanings start at $120 and emergency triage starts at $110.',
  },
  {
    id: 'faq-3',
    question: 'Do you accept emergency patients?',
    answer:
      'Yes. We reserve priority urgent-care windows every day for toothaches, broken restorations, swelling, or dental trauma. Call our emergency line at (800) 555-0199 or select Emergency Dental Care in the booking form for immediate triage.',
  },
  {
    id: 'faq-4',
    question: 'How long does teeth whitening take?',
    answer:
      'Our dentist-supervised LED whitening session takes 45 to 60 minutes from shade assessment to final desensitizing mineral finish, delivering immediate visible brightening in 1 to 2 visits.',
  },
  {
    id: 'faq-5',
    question: 'Do you offer video consultations?',
    answer:
      'Yes. Select "Video Consultation" inside the booking form to connect face-to-face with Dr. Sophia Khanna, Dr. Arjun Mehta, or Dr. Elena Bostova for cosmetic smile reviews, second opinions, or urgent triage before visiting.',
  },
  {
    id: 'faq-6',
    question: 'What payment methods are accepted?',
    answer:
      'We accept all major credit and debit cards, Apple Pay, HSA/FSA health cards, PPO dental insurance billing, and flexible 0% monthly installment plans on implants and orthodontic aligners.',
  },
];
