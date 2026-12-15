export type DayKey =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday';

export interface DayHours {
  day: DayKey;
  label: string;
  shortLabel: string;
  closed: boolean;
  /** 24-hour HH:MM in Asia/Kolkata */
  openTime?: string;
  /** 24-hour HH:MM in Asia/Kolkata */
  closeTime?: string;
  display: string;
}

export interface StatMetric {
  id: string;
  value: number;
  suffix: string;
  decimals?: number;
  label: string;
  isSample?: boolean;
}

export interface ProgramItem {
  id: string;
  number: string;
  title: string;
  focus: string;
  description: string;
  duration: string;
  level: string;
  featured?: boolean;
}

export interface FacilityItem {
  id: string;
  name: string;
  detail: string;
  icon:
    | 'dumbbell'
    | 'weight'
    | 'activity'
    | 'lock'
    | 'sparkles'
    | 'droplets'
    | 'wind'
    | 'car'
    | 'music'
    | 'wifi';
  enabled: boolean;
}

export type TimetableCategory =
  | 'All'
  | 'Strength'
  | 'Fat Loss'
  | 'Conditioning'
  | 'Functional'
  | 'Onboarding';

export interface TimetableSession {
  id: string;
  time: string;
  title: string;
  category: Exclude<TimetableCategory, 'All'>;
  coach: string;
  duration: string;
  zone: string;
}

export type BillingCycle = 'monthly' | 'quarterly' | 'halfYearly' | 'annual';

export interface PlanPricing {
  monthly: number | string;
  quarterly: number | string;
  halfYearly: number | string;
  annual: number | string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  tagline: string;
  popular?: boolean;
  pricing: PlanPricing;
  features: string[];
}

export interface PlanComparisonRow {
  feature: string;
  essential: string | boolean;
  performance: string | boolean;
  elite: string | boolean;
}

export interface TrainerProfile {
  id: string;
  name: string;
  role: string;
  specialization: string;
  certifications: string[];
  experience: string;
  instagram: string;
  image: string;
  isSample?: boolean;
}

export interface TransformationEntry {
  id: string;
  memberName: string;
  program: string;
  duration: string;
  summary: string;
  beforeMetric: string;
  afterMetric: string;
  beforeImage: string;
  afterImage: string;
  beforeCaption: string;
  afterCaption: string;
  isSample?: boolean;
}

export interface ReviewItem {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
  tag: 'Equipment' | 'Trainer' | 'Ambience' | 'Cleanliness' | 'Community';
  isSample?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  aspect: 'tall' | 'wide' | 'square';
  alt: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FitnessTip {
  id: string;
  category: string;
  readTime: string;
  title: string;
  summary: string;
}

export interface LeadRecord {
  id: string;
  createdAt: string;
  name: string;
  phone: string;
  email?: string;
  goal: string;
  preferredPlan: string;
  preferredDay: DayKey;
  preferredTimeSlot: string;
  message?: string;
  source: 'modal' | 'contact_form';
}

export interface TimeSlotOption {
  id: string;
  label: string;
  startMinutes: number;
  endMinutes: number;
}
