import type {
  BillingCycle,
  DayHours,
  DayKey,
  FacilityItem,
  FaqItem,
  FitnessTip,
  GalleryItem,
  MembershipPlan,
  PlanComparisonRow,
  ProgramItem,
  ReviewItem,
  StatMetric,
  TimeSlotOption,
  TimetableSession,
  TrainerProfile,
  TransformationEntry,
} from '../types/site';

/**
 * JAIN HEALTH CLUB — MASTER SITE CONFIGURATION
 * Edit any brand detail, image path, pricing tier, review, trainer, or timetable here.
 */
export const siteConfig = {
  brand: {
    name: 'JAIN HEALTH CLUB',
    shortName: 'JHC',
    tagline: 'Strength, Conditioning & Personal Coaching in Kamla Nagar, Agra',
    establishedNote: 'Kamla Nagar · Agra',
    hindiTouch: 'Chalo, shuru karein.',
  },

  contact: {
    // Editable building / street / landmark line
    addressLine: 'Near Kaveri Kunj Main Market Lane (Exact Building / Floor — edit here)',
    neighbourhood: 'Kaveri Kunj, Rashmi Nagar, Kamla Nagar',
    cityStateCountry: 'Agra, Uttar Pradesh, India',
    fullDisplayAddress:
      'Kaveri Kunj, Rashmi Nagar, Kamla Nagar, Agra, Uttar Pradesh, India',
    // Separate phone & WhatsApp so they can diverge later if needed
    phoneRaw: '+919870843870',
    phoneDisplay: '+91 98708 43870',
    whatsappNumber: '919870843870',
    // Unconfirmed placeholders — replace with real email & social links
    email: 'info@jainhealthclub.example',
    emailIsPlaceholder: true,
    instagramUrl: 'https://instagram.com/jainhealthclub_sample',
    instagramHandle: '@jainhealthclub_sample',
    instagramIsPlaceholder: true,
    facebookUrl: 'https://facebook.com/jainhealthclub_sample',
    googleReviewsUrl:
      'https://www.google.com/maps/place/Jain+health+club/@27.2236542,78.0143231,17z/data=!4m8!3m7!1s0x39747917126fd87b:0xeccf1226a67d6d87!8m2!3d27.2236495!4d78.016898!9m1!1b1!16s%2Fg%2F11n5w6kv5r?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D',
    coordinates: {
      lat: 27.2236495,
      lng: 78.016898,
    },
    get directionsUrl() {
      return `https://www.google.com/maps/dir/?api=1&destination=${this.coordinates.lat},${this.coordinates.lng}`;
    },
    get mapEmbedUrl() {
      return `https://maps.google.com/maps?q=${this.coordinates.lat},${this.coordinates.lng}&z=16&output=embed`;
    },
  },

  analytics: {
    // Replace with your GA4 Measurement ID (e.g. "G-XXXXXXXXXX") when ready
    googleAnalyticsId: '',
  },

  /**
   * OPENING HOURS (Asia/Kolkata IST)
   * Mon–Sat: 6:00 AM – 10:40 PM | Sunday: Closed
   */
  openingHours: [
    {
      day: 'monday',
      label: 'Monday',
      shortLabel: 'Mon',
      closed: false,
      openTime: '06:00',
      closeTime: '22:40',
      display: '6:00 AM – 10:40 PM',
    },
    {
      day: 'tuesday',
      label: 'Tuesday',
      shortLabel: 'Tue',
      closed: false,
      openTime: '06:00',
      closeTime: '22:40',
      display: '6:00 AM – 10:40 PM',
    },
    {
      day: 'wednesday',
      label: 'Wednesday',
      shortLabel: 'Wed',
      closed: false,
      openTime: '06:00',
      closeTime: '22:40',
      display: '6:00 AM – 10:40 PM',
    },
    {
      day: 'thursday',
      label: 'Thursday',
      shortLabel: 'Thu',
      closed: false,
      openTime: '06:00',
      closeTime: '22:40',
      display: '6:00 AM – 10:40 PM',
    },
    {
      day: 'friday',
      label: 'Friday',
      shortLabel: 'Fri',
      closed: false,
      openTime: '06:00',
      closeTime: '22:40',
      display: '6:00 AM – 10:40 PM',
    },
    {
      day: 'saturday',
      label: 'Saturday',
      shortLabel: 'Sat',
      closed: false,
      openTime: '06:00',
      closeTime: '22:40',
      display: '6:00 AM – 10:40 PM',
    },
    {
      day: 'sunday',
      label: 'Sunday',
      shortLabel: 'Sun',
      closed: true,
      display: 'Closed',
    },
  ] satisfies DayHours[],

  enquiryTimeSlots: [
    {
      id: 'early-morning',
      label: '6:00 AM – 9:00 AM (Morning Rush)',
      startMinutes: 6 * 60,
      endMinutes: 9 * 60,
    },
    {
      id: 'mid-morning',
      label: '9:00 AM – 12:00 PM (Mid-Morning)',
      startMinutes: 9 * 60,
      endMinutes: 12 * 60,
    },
    {
      id: 'afternoon',
      label: '12:00 PM – 4:00 PM (Quiet Floor)',
      startMinutes: 12 * 60,
      endMinutes: 16 * 60,
    },
    {
      id: 'evening',
      label: '4:00 PM – 7:30 PM (Evening Peak)',
      startMinutes: 16 * 60,
      endMinutes: 19 * 60 + 30,
    },
    {
      id: 'night',
      label: '7:30 PM – 10:15 PM (Late Session)',
      startMinutes: 19 * 60 + 30,
      endMinutes: 22 * 60 + 15,
    },
  ] satisfies TimeSlotOption[],

  hero: {
    eyebrow: 'Kaveri Kunj · Rashmi Nagar · Kamla Nagar, Agra',
    headline: 'BUILD A STRONGER YOU.',
    subheadline:
      'Kamla Nagar’s neighbourhood performance club—combining commercial biomechanics, disciplined coaching, and spotless training floors from 6:00 AM to 10:40 PM.',
    primaryCta: 'Book Free Trial',
    secondaryCta: 'View Plans',
    image: '/src/assets/images/hero_gym_floor_1797268737657.jpg',
    imageAlt:
      'Jain Health Club luxury midnight and rose-gold strength training floor in Kamla Nagar, Agra',
    stats: [
      {
        id: 'members',
        value: 450,
        suffix: '+',
        label: 'Active Members (SAMPLE)',
        isSample: true,
      },
      {
        id: 'rating',
        value: 4.9,
        suffix: '★',
        decimals: 1,
        label: 'Google Rating (SAMPLE)',
        isSample: true,
      },
      {
        id: 'years',
        value: 8,
        suffix: '+',
        label: 'Years in Agra (SAMPLE)',
        isSample: true,
      },
      {
        id: 'machines',
        value: 45,
        suffix: '+',
        label: 'Pro Stations (SAMPLE)',
        isSample: true,
      },
    ] satisfies StatMetric[],
  },

  trustBar: {
    googleRating: '4.9',
    reviewCount: '180+ Google Reviews (SAMPLE)',
    highlights: [
      { title: 'Certified Trainers', detail: 'Floor guidance & form checks' },
      { title: 'Modern Equipment', detail: 'Commercial biomechanics' },
      { title: 'Clean & Hygienic', detail: 'Sanitised every session' },
    ],
  },

  about: {
    kicker: 'Our Philosophy',
    title: 'SERIOUS TRAINING. ZERO CHAOS.',
    lead: 'Built for residents of Kamla Nagar, Kaveri Kunj, and Rashmi Nagar who want a calm, impeccably maintained space to lift heavy, move well, and stay consistent all year.',
    story:
      'Jain Health Club brings luxury performance-studio standards to Agra without the overcrowding or gimmicks. From calibrated free weights and plate-loaded machines to coaches who actually watch your technique, every detail is engineered so you walk in focused and walk out stronger. Chalo, shuru karein.',
    pillars: [
      {
        number: '01',
        title: 'Precision Equipment',
        description:
          'Biomechanically sound strength stations, Olympic barbells, and dedicated cardio rows kept calibrated and spotless.',
      },
      {
        number: '02',
        title: 'Attentive Coaching',
        description:
          'Structured onboarding for beginners and progressive overload programming for lifters chasing new personal records.',
      },
      {
        number: '03',
        title: 'Disciplined Community',
        description:
          'Respectful gym etiquette, re-racked plates, crisp air-conditioning, and neighbours who motivate you to show up.',
      },
    ],
    collageImages: [
      {
        src: '/src/assets/images/weights_zone_interior_1797268737754.jpg',
        alt: 'Free weights and dumbbell zone inside Jain Health Club Kamla Nagar',
        label: 'Free-Weights Bay',
      },
      {
        src: '/src/assets/images/cardio_turf_interior_1797268738909.jpg',
        alt: 'Cardio machines and functional turf floor at Jain Health Club Agra',
        label: 'Cardio & Turf Floor',
      },
    ],
  },

  programs: [
    {
      id: 'strength',
      number: '01',
      title: 'Strength & Muscle Building',
      focus: 'Hypertrophy & Power',
      description:
        'Progressive compound lifts, machine isolation, and structured volume splits tailored for lean muscle gain.',
      duration: '60–75 min',
      level: 'All Levels',
      featured: true,
    },
    {
      id: 'fat-loss',
      number: '02',
      title: 'Sustainable Fat Loss',
      focus: 'Metabolic Recomposition',
      description:
        'High-output resistance circuits paired with realistic calorie targets so you drop body fat while keeping strength.',
      duration: '45–60 min',
      level: 'Beginner – Int.',
    },
    {
      id: 'cardio',
      number: '03',
      title: 'Cardio & Conditioning',
      focus: 'Stamina & Heart Health',
      description:
        'Zone-2 endurance blocks, incline treadmill intervals, and rowing conditioning to build daily work capacity.',
      duration: '35–45 min',
      level: 'All Levels',
    },
    {
      id: 'functional',
      number: '04',
      title: 'Functional Training',
      focus: 'Mobility & Athletic Core',
      description:
        'Kettlebell flows, sled drives, and multi-planar stability work for pain-free joints and athletic movement.',
      duration: '45 min',
      level: 'All Levels',
    },
    {
      id: 'personal-training',
      number: '05',
      title: '1-on-1 Personal Training',
      focus: 'Dedicated Coaching',
      description:
        'Private accountability with an experienced Agra personal trainer tracking every rep, tempo, and weekly check-in.',
      duration: '60 min',
      level: 'Customised',
      featured: true,
    },
    {
      id: 'nutrition',
      number: '06',
      title: 'Diet & Nutrition Guidance',
      focus: 'Indian Home-Cooked Plans',
      description:
        'Practical vegetarian and non-vegetarian macro blueprints built around dal, roti, paneer, eggs, and local Agra meals.',
      duration: 'Bi-weekly review',
      level: 'Included / Add-on',
    },
    {
      id: 'onboarding',
      number: '07',
      title: 'Beginner Onboarding',
      focus: 'First 14 Days Guided',
      description:
        'Step-by-step machine orientation, posture screening, and confidence building for first-time gym members.',
      duration: '45 min',
      level: 'First-Timers',
    },
    {
      id: 'transformation',
      number: '08',
      title: 'Body Transformation Challenges',
      focus: '12-Week Cohorts',
      description:
        'Milestone-driven 90-day accountability tracks with baseline measurements, coach check-ins, and clear targets.',
      duration: '12 Weeks',
      level: 'Goal-Focused',
    },
  ] satisfies ProgramItem[],

  facilities: [
    {
      id: 'machines',
      name: 'Commercial Strength Machines',
      detail: 'Smooth cable towers, plate-loaded presses, and leg stations.',
      icon: 'dumbbell',
      enabled: true,
    },
    {
      id: 'free-weights',
      name: 'Calibrated Free-Weights Zone',
      detail: 'Olympic barbells, power racks, and full dumbbell run.',
      icon: 'weight',
      enabled: true,
    },
    {
      id: 'cardio-zone',
      name: 'Dedicated Cardio Bay',
      detail: 'Commercial treadmills, ellipticals, and spin bikes.',
      icon: 'activity',
      enabled: true,
    },
    {
      id: 'lockers',
      name: 'Secure Member Lockers',
      detail: 'Personal storage compartments for bags, belts, and keys.',
      icon: 'lock',
      enabled: true,
    },
    {
      id: 'washrooms',
      name: 'Clean Washrooms & Changing',
      detail: 'Sanitised regularly with fresh ventilation and mirrors.',
      icon: 'sparkles',
      enabled: true,
    },
    {
      id: 'water',
      name: 'Chilled RO Water Cooler',
      detail: 'Filtered cold hydration station right on the gym floor.',
      icon: 'droplets',
      enabled: true,
    },
    {
      id: 'ac',
      name: 'Climate-Controlled AC',
      detail: 'Consistent cooling across peak Agra summer afternoons and evenings.',
      icon: 'wind',
      enabled: true,
    },
    {
      id: 'parking',
      name: 'Two-Wheeler & Car Parking',
      detail: 'Convenient access outside the club in Kaveri Kunj.',
      icon: 'car',
      enabled: true,
    },
    {
      id: 'music',
      name: 'Curated Music & Ambience',
      detail: 'Balanced acoustics and warm architectural lighting.',
      icon: 'music',
      enabled: true,
    },
    {
      id: 'wifi',
      name: 'Member Wi-Fi Access',
      detail: 'Stay connected for workout logs and tracking apps.',
      icon: 'wifi',
      enabled: true,
    },
  ] satisfies FacilityItem[],

  timetable: {
    note: 'Sample floor schedule – edit hours & sessions in siteConfig.ts. General gym floor stays open 6:00 AM – 10:40 PM Mon–Sat.',
    schedule: {
      monday: [
        {
          id: 'mon-1',
          time: '6:30 AM',
          title: 'Early Bird Strength Foundations',
          category: 'Strength',
          coach: 'Coach Arjun (SAMPLE)',
          duration: '60 min',
          zone: 'Free-Weights Bay',
        },
        {
          id: 'mon-2',
          time: '8:00 AM',
          title: 'Beginner Machine Onboarding',
          category: 'Onboarding',
          coach: 'Coach Meera (SAMPLE)',
          duration: '45 min',
          zone: 'Main Floor',
        },
        {
          id: 'mon-3',
          time: '5:30 PM',
          title: 'Upper Body Push & Pull',
          category: 'Strength',
          coach: 'Coach Rohit (SAMPLE)',
          duration: '60 min',
          zone: 'Racks & Cables',
        },
        {
          id: 'mon-4',
          time: '7:00 PM',
          title: 'Metabolic Fat-Burn Circuit',
          category: 'Fat Loss',
          coach: 'Coach Meera (SAMPLE)',
          duration: '45 min',
          zone: 'Turf Zone',
        },
        {
          id: 'mon-5',
          time: '8:30 PM',
          title: 'Late-Evening Conditioning',
          category: 'Conditioning',
          coach: 'Coach Arjun (SAMPLE)',
          duration: '45 min',
          zone: 'Cardio & Turf',
        },
      ],
      tuesday: [
        {
          id: 'tue-1',
          time: '6:30 AM',
          title: 'Functional Core & Mobility',
          category: 'Functional',
          coach: 'Coach Meera (SAMPLE)',
          duration: '45 min',
          zone: 'Turf Zone',
        },
        {
          id: 'tue-2',
          time: '9:30 AM',
          title: 'Ladies Morning Conditioning',
          category: 'Fat Loss',
          coach: 'Coach Meera (SAMPLE)',
          duration: '50 min',
          zone: 'Studio Floor',
        },
        {
          id: 'tue-3',
          time: '6:00 PM',
          title: 'Lower Body Squat & Hinge',
          category: 'Strength',
          coach: 'Coach Arjun (SAMPLE)',
          duration: '60 min',
          zone: 'Power Racks',
        },
        {
          id: 'tue-4',
          time: '7:45 PM',
          title: 'HIIT Sled & Row Intervals',
          category: 'Conditioning',
          coach: 'Coach Rohit (SAMPLE)',
          duration: '40 min',
          zone: 'Cardio & Turf',
        },
      ],
      wednesday: [
        {
          id: 'wed-1',
          time: '6:30 AM',
          title: 'Fat Loss Kettlebell Flow',
          category: 'Fat Loss',
          coach: 'Coach Meera (SAMPLE)',
          duration: '45 min',
          zone: 'Turf Zone',
        },
        {
          id: 'wed-2',
          time: '10:30 AM',
          title: 'New Member Form Clinic',
          category: 'Onboarding',
          coach: 'Coach Arjun (SAMPLE)',
          duration: '45 min',
          zone: 'Main Floor',
        },
        {
          id: 'wed-3',
          time: '6:00 PM',
          title: 'Hypertrophy Back & Shoulders',
          category: 'Strength',
          coach: 'Coach Rohit (SAMPLE)',
          duration: '60 min',
          zone: 'Free-Weights Bay',
        },
        {
          id: 'wed-4',
          time: '8:00 PM',
          title: 'Athletic Core & Mobility Reset',
          category: 'Functional',
          coach: 'Coach Meera (SAMPLE)',
          duration: '45 min',
          zone: 'Turf Zone',
        },
      ],
      thursday: [
        {
          id: 'thu-1',
          time: '6:30 AM',
          title: 'Zone-2 Cardio & Endurance',
          category: 'Conditioning',
          coach: 'Coach Arjun (SAMPLE)',
          duration: '45 min',
          zone: 'Cardio Bay',
        },
        {
          id: 'thu-2',
          time: '5:30 PM',
          title: 'Beginner Strength Blueprint',
          category: 'Onboarding',
          coach: 'Coach Meera (SAMPLE)',
          duration: '50 min',
          zone: 'Main Floor',
        },
        {
          id: 'thu-3',
          time: '7:00 PM',
          title: 'Chest, Arms & Core Volume',
          category: 'Strength',
          coach: 'Coach Rohit (SAMPLE)',
          duration: '60 min',
          zone: 'Free-Weights Bay',
        },
      ],
      friday: [
        {
          id: 'fri-1',
          time: '6:30 AM',
          title: 'Full-Body Barbell Technique',
          category: 'Strength',
          coach: 'Coach Arjun (SAMPLE)',
          duration: '60 min',
          zone: 'Power Racks',
        },
        {
          id: 'fri-2',
          time: '6:00 PM',
          title: 'Friday Finisher: Metabolic Burn',
          category: 'Fat Loss',
          coach: 'Coach Meera (SAMPLE)',
          duration: '45 min',
          zone: 'Turf Zone',
        },
        {
          id: 'fri-3',
          time: '7:30 PM',
          title: 'Functional Agility & Core',
          category: 'Functional',
          coach: 'Coach Rohit (SAMPLE)',
          duration: '45 min',
          zone: 'Turf Zone',
        },
      ],
      saturday: [
        {
          id: 'sat-1',
          time: '7:00 AM',
          title: 'Weekend Strength & Conditioning',
          category: 'Conditioning',
          coach: 'All Coaches (SAMPLE)',
          duration: '60 min',
          zone: 'Full Floor',
        },
        {
          id: 'sat-2',
          time: '9:30 AM',
          title: 'Body Composition & Diet Check-In',
          category: 'Onboarding',
          coach: 'Coach Meera (SAMPLE)',
          duration: '60 min',
          zone: 'Consultation Desk',
        },
        {
          id: 'sat-3',
          time: '6:00 PM',
          title: 'Saturday Heavy Compound Hour',
          category: 'Strength',
          coach: 'Coach Rohit (SAMPLE)',
          duration: '60 min',
          zone: 'Free-Weights Bay',
        },
      ],
      sunday: [],
    } satisfies Record<DayKey, TimetableSession[]>,
  },

  plans: {
    sampleDisclaimer: 'Placeholder prices (XXX) – edit in siteConfig.ts',
    cycles: [
      { id: 'monthly', label: 'Monthly', badge: 'Standard' },
      { id: 'quarterly', label: 'Quarterly', badge: 'Save 12%' },
      { id: 'halfYearly', label: 'Half-Yearly', badge: 'Save 20%' },
      { id: 'annual', label: 'Annual', badge: 'Best Value · Save 30%' },
    ] satisfies Array<{ id: BillingCycle; label: string; badge: string }>,
    tiers: [
      {
        id: 'essential',
        name: 'Essential Floor',
        tagline: 'Full gym access for independent daily training',
        pricing: {
          monthly: 'XXX',
          quarterly: 'XXX',
          halfYearly: 'XXX',
          annual: 'XXX',
        },
        features: [
          'Unlimited Mon–Sat access (6:00 AM – 10:40 PM)',
          'Free-weights, machines & cardio bay',
          'Initial 2-day beginner machine orientation',
          'Locker, chilled RO water & AC floor',
        ],
      },
      {
        id: 'performance',
        name: 'Performance Plus',
        tagline: 'Structured workout split + nutrition blueprint',
        popular: true,
        pricing: {
          monthly: 'XXX',
          quarterly: 'XXX',
          halfYearly: 'XXX',
          annual: 'XXX',
        },
        features: [
          'Everything in Essential Floor',
          'Custom 8-week progressive workout plan',
          'Indian home-cooked diet & macro guide',
          'Monthly body-measurement & form check-in',
          'Priority evening floor coach assistance',
        ],
      },
      {
        id: 'elite',
        name: 'Elite Coaching',
        tagline: 'Dedicated personal trainer + rapid transformation',
        pricing: {
          monthly: 'XXX',
          quarterly: 'XXX',
          halfYearly: 'XXX',
          annual: 'XXX',
        },
        features: [
          'Everything in Performance Plus',
          '12 one-on-one PT sessions per month',
          'Weekly WhatsApp accountability & diet tweaks',
          'Mobility & posture corrective warm-ups',
          'Membership freeze flexibility (up to 21 days/yr)',
        ],
      },
    ] satisfies MembershipPlan[],
    comparison: [
      {
        feature: 'Full Gym Floor (Mon–Sat, 6 AM – 10:40 PM)',
        essential: true,
        performance: true,
        elite: true,
      },
      {
        feature: 'Beginner Onboarding Orientation',
        essential: true,
        performance: true,
        elite: true,
      },
      {
        feature: 'Custom Written Workout Split',
        essential: false,
        performance: true,
        elite: true,
      },
      {
        feature: 'Personalised Indian Diet Blueprint',
        essential: false,
        performance: true,
        elite: true,
      },
      {
        feature: 'Monthly Progress & Form Review',
        essential: false,
        performance: 'Monthly',
        elite: 'Weekly',
      },
      {
        feature: 'Dedicated 1-on-1 Personal Trainer',
        essential: false,
        performance: false,
        elite: '12 sessions / mo',
      },
      {
        feature: 'Annual Membership Freeze Allowance',
        essential: '7 days',
        performance: '14 days',
        elite: '21 days',
      },
    ] satisfies PlanComparisonRow[],
  },

  // SAMPLE – replace with real trainer profiles & portraits
  trainers: [
    {
      id: 'trainer-1',
      name: 'Arjun Verma (SAMPLE)',
      role: 'Head Strength Coach',
      specialization: 'Barbell Strength & Hypertrophy',
      certifications: ['K11 Certified', 'CPR & First Aid'],
      experience: '7+ Years Experience',
      instagram: '@arjun_coach_sample',
      image: '/src/assets/images/coach_arjun_portrait_1797268739217.jpg',
      isSample: true,
    },
    {
      id: 'trainer-2',
      name: 'Meera Rathore (SAMPLE)',
      role: 'Fat Loss & Nutrition Coach',
      specialization: 'Body Recomposition & Functional Conditioning',
      certifications: ['ACE CPT', 'Sports Nutritionist'],
      experience: '6+ Years Experience',
      instagram: '@meera_fit_sample',
      image: '/src/assets/images/coach_meera_portrait_1797268739748.jpg',
      isSample: true,
    },
    {
      id: 'trainer-3',
      name: 'Rohit Sharma (SAMPLE)',
      role: 'Senior Physique Coach',
      specialization: 'Muscle Building & Transformation Prep',
      certifications: ['EREPS Level 4', 'Mobility Specialist'],
      experience: '9+ Years Experience',
      instagram: '@rohit_lifts_sample',
      image: '/src/assets/images/coach_rohit_portrait_1797268740168.jpg',
      isSample: true,
    },
  ] satisfies TrainerProfile[],

  // SAMPLE – replace with real member before/after photos ONLY with explicit written member consent
  transformations: [
    {
      id: 'trans-1',
      memberName: 'Raghav K. (SAMPLE)',
      program: '12-Week Fat Loss & Strength',
      duration: '12 Weeks',
      summary:
        'Dropped 11 kg of body fat while increasing compound squat and bench numbers with 5 AM/7 PM consistency.',
      beforeMetric: '88 kg · 28% BF',
      afterMetric: '77 kg · 17% BF',
      beforeImage: '/src/assets/images/coach_rohit_portrait_1797268740168.jpg',
      afterImage: '/src/assets/images/coach_rohit_portrait_1797268740168.jpg',
      beforeCaption: 'Week 1 Baseline (SAMPLE – replace with consented member photo)',
      afterCaption: 'Week 12 Milestone (SAMPLE – replace with consented member photo)',
      isSample: true,
    },
    {
      id: 'trans-2',
      memberName: 'Ananya S. (SAMPLE)',
      program: 'Functional Core & Recomposition',
      duration: '16 Weeks',
      summary:
        'Built upper-body strength from zero push-ups to 15 clean reps while relieving desk-related lower-back stiffness.',
      beforeMetric: '67 kg · Low Energy',
      afterMetric: '60 kg · Lean & Strong',
      beforeImage: '/src/assets/images/coach_meera_portrait_1797268739748.jpg',
      afterImage: '/src/assets/images/coach_meera_portrait_1797268739748.jpg',
      beforeCaption: 'Day 1 Onboarding (SAMPLE – replace with consented member photo)',
      afterCaption: 'Week 16 Result (SAMPLE – replace with consented member photo)',
      isSample: true,
    },
    {
      id: 'trans-3',
      memberName: 'Devansh M. (SAMPLE)',
      program: 'Lean Muscle Hypertrophy',
      duration: '20 Weeks',
      summary:
        'Added 6.5 kg of lean mass through progressive overload tracking and high-protein vegetarian meal planning.',
      beforeMetric: '61 kg · Beginner',
      afterMetric: '67.5 kg · Athletic',
      beforeImage: '/src/assets/images/coach_arjun_portrait_1797268739217.jpg',
      afterImage: '/src/assets/images/coach_arjun_portrait_1797268739217.jpg',
      beforeCaption: 'Month 1 Start (SAMPLE – replace with consented member photo)',
      afterCaption: 'Month 5 Progress (SAMPLE – replace with consented member photo)',
      isSample: true,
    },
  ] satisfies TransformationEntry[],

  // PASTE REAL GOOGLE REVIEWS HERE
  reviews: {
    averageRating: 4.9,
    totalReviewsCount: 184,
    breakdown: [
      { stars: 5, percent: 88 },
      { stars: 4, percent: 9 },
      { stars: 3, percent: 2 },
      { stars: 2, percent: 1 },
      { stars: 1, percent: 0 },
    ],
    items: [
      {
        id: 'rev-1',
        name: 'Siddharth Agarwal (SAMPLE)',
        rating: 5,
        text: 'Hands down the cleanest gym in Kamla Nagar. Machines feel super smooth and the trainers actually check your squat depth instead of staring at their phones.',
        date: '2 weeks ago · SAMPLE',
        tag: 'Equipment',
        isSample: true,
      },
      {
        id: 'rev-2',
        name: 'Priya Bansal (SAMPLE)',
        rating: 5,
        text: 'I joined as a complete beginner from Rashmi Nagar. The evening atmosphere feels safe, respectful, and motivating. AC works great even in June.',
        date: '1 month ago · SAMPLE',
        tag: 'Ambience',
        isSample: true,
      },
      {
        id: 'rev-3',
        name: 'Karan Jindal (SAMPLE)',
        rating: 5,
        text: 'Opening at 6 AM sharp lets me finish my lift before office. Plate racks are always organised and washrooms are spotless.',
        date: '1 month ago · SAMPLE',
        tag: 'Cleanliness',
        isSample: true,
      },
      {
        id: 'rev-4',
        name: 'Neha Chaturvedi (SAMPLE)',
        rating: 5,
        text: 'My personal trainer tailored a vegetarian diet around home food and helped me drop 7 kg in three months without crash dieting.',
        date: '2 months ago · SAMPLE',
        tag: 'Trainer',
        isSample: true,
      },
      {
        id: 'rev-5',
        name: 'Vikram Tomar (SAMPLE)',
        rating: 5,
        text: 'Love that it stays open until 10:40 PM on weekdays—perfect for business owners in Agra who wrap up late.',
        date: '2 months ago · SAMPLE',
        tag: 'Community',
        isSample: true,
      },
      {
        id: 'rev-6',
        name: 'Aditi Garg (SAMPLE)',
        rating: 4,
        text: 'Great lighting, zero loud chaos, and quality dumbbells. Best fitness club near Kaveri Kunj by far.',
        date: '3 months ago · SAMPLE',
        tag: 'Equipment',
        isSample: true,
      },
    ] satisfies ReviewItem[],
  },

  gallery: [
    {
      id: 'gal-1',
      title: 'Main Olympic Strength Floor',
      category: 'Strength Bay',
      image: '/src/assets/images/hero_gym_floor_1797268737657.jpg',
      aspect: 'wide',
      alt: 'Main Olympic racks and lifting platforms at Jain Health Club Agra',
    },
    {
      id: 'gal-2',
      title: 'Precision Dumbbell Row',
      category: 'Free Weights',
      image: '/src/assets/images/weights_zone_interior_1797268737754.jpg',
      aspect: 'square',
      alt: 'Chrome and matte black dumbbells racked neatly in the free weights zone',
    },
    {
      id: 'gal-3',
      title: 'Cardio & Turf Conditioning Lane',
      category: 'Conditioning',
      image: '/src/assets/images/cardio_turf_interior_1797268738909.jpg',
      aspect: 'wide',
      alt: 'Treadmills, rowers, and turf conditioning lane inside Jain Health Club',
    },
    {
      id: 'gal-4',
      title: 'Strength Coaching Support',
      category: 'Coaching',
      image: '/src/assets/images/coach_arjun_portrait_1797268739217.jpg',
      aspect: 'tall',
      alt: 'Strength coach standing by Olympic racks at Jain Health Club',
    },
    {
      id: 'gal-5',
      title: 'Functional & Mobility Guidance',
      category: 'Studio',
      image: '/src/assets/images/coach_meera_portrait_1797268739748.jpg',
      aspect: 'tall',
      alt: 'Conditioning and nutrition coach in the functional training area',
    },
    {
      id: 'gal-6',
      title: 'Physique & Hypertrophy Zone',
      category: 'Training',
      image: '/src/assets/images/coach_rohit_portrait_1797268740168.jpg',
      aspect: 'square',
      alt: 'Physique coach on the main training floor in Kamla Nagar',
    },
  ] satisfies GalleryItem[],

  faqs: [
    {
      id: 'faq-hours',
      question: 'What are Jain Health Club’s opening hours and is it open on Sunday?',
      answer:
        'We are open Monday to Saturday from 6:00 AM to 10:40 PM (IST). The club is closed on Sundays for deep sanitisation, equipment calibration, and weekly recovery.',
    },
    {
      id: 'faq-trial',
      question: 'How does the Free Trial session work?',
      answer:
        'Click "Book Free Trial", choose a convenient Monday–Saturday time slot, and submit your details. You get a guided floor tour, machine orientation, and one full workout session with zero obligation.',
    },
    {
      id: 'faq-plans',
      question: 'Which membership durations are available?',
      answer:
        'We offer Monthly, Quarterly, Half-Yearly, and Annual memberships across Essential Floor, Performance Plus, and Elite Personal Coaching tiers. Exact current offers are shared at the front desk or on WhatsApp.',
    },
    {
      id: 'faq-trainers',
      question: 'Are floor trainers included, or do I need Personal Training?',
      answer:
        'Basic floor guidance, exercise form checks, and beginner machine onboarding are always included. If you want daily rep-by-rep coaching, custom macro adjustments, and dedicated accountability, you can add 1-on-1 Personal Training.',
    },
    {
      id: 'faq-payment',
      question: 'What payment methods do you accept?',
      answer:
        'We accept UPI (GPay, PhonePe, Paytm), debit/credit cards, bank transfer, and cash at the reception desk in Kaveri Kunj, Kamla Nagar.',
    },
    {
      id: 'faq-freeze',
      question: 'Can I pause or freeze my membership when travelling?',
      answer:
        'Yes. Quarterly, Half-Yearly, and Annual plans include scheduled membership freeze days for travel or medical rest—just inform the front desk in advance.',
    },
    {
      id: 'faq-bring',
      question: 'What should I bring for my first workout?',
      answer:
        'Carry clean indoor gym shoes (non-marking soles), a small sweat towel, and a water bottle—we provide chilled RO water on the floor and personal lockers.',
    },
    {
      id: 'faq-parking',
      question: 'Is parking available near the gym in Kaveri Kunj?',
      answer:
        'Yes, convenient two-wheeler and car parking space is available right outside the club in Kaveri Kunj, Rashmi Nagar, Kamla Nagar.',
    },
  ] satisfies FaqItem[],

  tips: [
    {
      id: 'tip-1',
      category: 'Strength Principle',
      readTime: '2 min read',
      title: 'Track Three Numbers, Not Twenty Exercises',
      summary:
        'Pick one squat pattern, one press, and one pull each week. Adding 2.5 kg or one clean rep every fortnight beats random high-fatigue circuits every single time.',
    },
    {
      id: 'tip-2',
      category: 'Indian Nutrition',
      readTime: '3 min read',
      title: 'Hit 1.6g Protein Per Kg Using Home Staples',
      summary:
        'Anchor every meal around paneer, soya chunks, roasted chana, Greek curd, eggs, or chicken breast before counting carbs—satiety rises and fat loss stops feeling like punishment.',
    },
    {
      id: 'tip-3',
      category: 'Recovery Habit',
      readTime: '2 min read',
      title: 'Why We Close Every Sunday',
      summary:
        'Muscle repairs outside the gym. Six disciplined sessions from Monday to Saturday paired with Sunday sleep, hydration, and 8,000 steps keeps joints healthy for years.',
    },
  ] satisfies FitnessTip[],
};
