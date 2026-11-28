export type ZoneCategory =
  | 'All'
  | 'Strength & Iron'
  | 'Cardio & Conditioning'
  | 'Coaching & Plans'
  | 'Amenities';

export type VisitShift =
  | "Men's Morning (09:00 AM – 11:30 AM)"
  | "Ladies' Separate Batch (Afternoon)"
  | "Men's Evening (04:30 PM – 11:00 PM)";

export type FitnessGoalKey = 'muscle' | 'fat-loss' | 'beginner-strength';

export interface IronGymZone {
  id: string;
  title: string;
  category: Exclude<ZoneCategory, 'All'>;
  level: string;
  equipmentFocus: string;
  coachingNote: string;
  summary: string;
  imageUrl: string;
  width: number;
  height: number;
  imagePosition?: string;
}

export interface IronGymGalleryItem {
  id: string;
  title: string;
  caption: string;
  imageUrl: string;
  width: number;
  height: number;
  imagePosition?: string;
}

export interface IronGymReview {
  id: string;
  authorName: string;
  memberSince?: string;
  rating: number;
  title: string;
  comment: string;
  source: 'Hazara.pk Verified' | 'Community Member';
  createdAt: string;
}

export interface IronGymTrialBooking {
  id: string;
  referenceCode: string;
  fullName: string;
  phone: string;
  zoneTitle: string;
  preferredShift: VisitShift;
  preferredDate: string;
  goal: string;
  status: 'Confirmed';
  createdAt: string;
}

export interface NewIronGymTrialInput {
  fullName: string;
  phone: string;
  zoneTitle: string;
  preferredShift: VisitShift;
  preferredDate: string;
  goal: string;
}

export interface NewIronGymReviewInput {
  authorName: string;
  rating: number;
  title: string;
  comment: string;
}

export interface IronGymFaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface LiteEnvironmentInput {
  prefersReducedMotion: boolean;
  coarsePointer: boolean;
  canHover: boolean;
  saveData?: boolean;
  deviceMemory?: number;
  effectiveType?: string;
}
