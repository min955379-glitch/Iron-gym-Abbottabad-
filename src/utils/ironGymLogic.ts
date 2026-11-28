import type {
  FitnessGoalKey,
  IronGymReview,
  IronGymZone,
  LiteEnvironmentInput,
  NewIronGymReviewInput,
  NewIronGymTrialInput,
  ZoneCategory,
} from '../types/ironGym';

export interface GoalPlanSummary {
  goalTitle: string;
  splitLabel: string;
  stations: string[];
  nutritionFocus: string;
  recommendedZoneTitle: string;
}

export function filterZones(
  zones: IronGymZone[],
  category: ZoneCategory,
  search: string
): IronGymZone[] {
  const q = search.trim().toLowerCase();
  return zones.filter((zone) => {
    if (category !== 'All' && zone.category !== category) {
      return false;
    }
    if (!q) return true;
    const text = [zone.title, zone.category, zone.equipmentFocus, zone.summary]
      .join(' ')
      .toLowerCase();
    return text.includes(q);
  });
}

export function buildGoalPlan(goal: FitnessGoalKey): GoalPlanSummary {
  switch (goal) {
    case 'fat-loss':
      return {
        goalTitle: 'Fat Loss & Stamina Conditioning',
        splitLabel: '4 Days Strength Circuit + 2 Days Treadmill / Cycling Intervals',
        stations: ['Treadmill & Upright Cycling', 'Precor Cable Circuit', 'Roman Chair Core Station'],
        nutritionFocus:
          'Calorie-controlled high-protein local meals included in Coach Jahangir’s free diet sheet.',
        recommendedZoneTitle: 'Treadmill & Indoor Cycling Zone',
      };
    case 'beginner-strength':
      return {
        goalTitle: 'Beginner Form & Full-Body Foundation',
        splitLabel: '3–4 Days Full-Body Guided Floor Sessions (Sat – Thu)',
        stations: ['Precor Cable Pulldown', 'Light EZ-Bar Preacher Curl', 'Cardio Warm-Up Bike'],
        nutritionFocus:
          'Balanced maintenance protein + hydration habits tailored for students & working adults.',
        recommendedZoneTitle: 'Free Coaching & Diet Plans (Jahangir Bhai)',
      };
    case 'muscle':
    default:
      return {
        goalTitle: 'Muscle Building & Hypertrophy',
        splitLabel: '5 Days Push / Pull / Legs + Arms Specialization',
        stations: ['Precor Cable Crossover', 'Preacher Curl & EZ Barbell', 'Braided Rope & Grip Plates'],
        nutritionFocus:
          'Progressive overload paired with protein-rich daily meal timing at zero extra coaching fee.',
        recommendedZoneTitle: 'Free Weights & Bicep Preacher Floor',
      };
  }
}

export function validatePakistaniPhone(rawPhone: string): { valid: boolean; normalized: string } {
  const cleaned = rawPhone.replace(/[\s\-()]/g, '');
  const match = cleaned.match(/^(?:\+92|92|0)?(3\d{9})$/);
  if (!match) {
    return { valid: false, normalized: rawPhone.trim() };
  }
  const mobile = match[1];
  return {
    valid: true,
    normalized: `+92 ${mobile.slice(0, 3)} ${mobile.slice(3)}`,
  };
}

export function maskPakistaniPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 10) return '+92 3XX XXXXXXX';
  const last10 = digits.slice(-10);
  return `+92 ${last10.slice(0, 3)} ***${last10.slice(-4)}`;
}

export function validateTrialInput(input: Partial<NewIronGymTrialInput>): Record<string, string> {
  const errors: Record<string, string> = {};

  const name = typeof input.fullName === 'string' ? input.fullName.trim() : '';
  if (name.length < 2 || name.length > 80) {
    errors.fullName = 'Enter your full name (2 to 80 characters).';
  }

  const phoneCheck = validatePakistaniPhone(typeof input.phone === 'string' ? input.phone : '');
  if (!phoneCheck.valid) {
    errors.phone = 'Enter a valid Pakistani mobile number (e.g. 0310 9809394 or +92 310 9809394).';
  }

  if (!input.preferredShift) {
    errors.preferredShift = 'Select your preferred training shift.';
  }

  const preferredDate = typeof input.preferredDate === 'string' ? input.preferredDate.trim() : '';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)) {
    errors.preferredDate = 'Choose a valid visit date.';
  } else {
    const dt = new Date(`${preferredDate}T12:00:00Z`);
    if (!Number.isNaN(dt.getTime()) && dt.getUTCDay() === 5) {
      errors.preferredDate = 'Iron Gym is closed on Fridays. Please choose Saturday through Thursday.';
    }
  }

  const goal = typeof input.goal === 'string' ? input.goal.trim() : '';
  if (goal.length < 3 || goal.length > 160) {
    errors.goal = 'Share a short fitness goal (e.g. Muscle gain, fat loss, beginner workout).';
  }

  return errors;
}

export function validateReviewInput(input: Partial<NewIronGymReviewInput>): Record<string, string> {
  const errors: Record<string, string> = {};

  const authorName = typeof input.authorName === 'string' ? input.authorName.trim() : '';
  if (authorName.length < 2 || authorName.length > 60) {
    errors.authorName = 'Enter your name (2 to 60 characters).';
  }

  const title = typeof input.title === 'string' ? input.title.trim() : '';
  if (title.length < 4 || title.length > 90) {
    errors.title = 'Add a short headline (4 to 90 characters).';
  }

  const rating = Number(input.rating);
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    errors.rating = 'Select a star rating from 1 to 5.';
  }

  const comment = typeof input.comment === 'string' ? input.comment.trim() : '';
  if (comment.length < 10 || comment.length > 500) {
    errors.comment = 'Write a brief review (10 to 500 characters).';
  }

  return errors;
}

export function computeRatingSummary(reviews: IronGymReview[]): {
  averageRating: number;
  totalReviews: number;
} {
  const additionalUserReviews = reviews.filter((r) => r.source === 'Community Member');
  const baseCount = 12;
  const baseSum = 12 * 5.0;
  const userSum = additionalUserReviews.reduce((sum, r) => sum + r.rating, 0);
  const totalReviews = baseCount + additionalUserReviews.length;

  return {
    averageRating: Number(((baseSum + userSum) / totalReviews).toFixed(2)),
    totalReviews,
  };
}

export function shouldShowScrollToTop(heroBottomPx: number, stickyOffsetPx = 64): boolean {
  if (!Number.isFinite(heroBottomPx) || !Number.isFinite(stickyOffsetPx)) {
    return false;
  }
  return heroBottomPx <= stickyOffsetPx;
}

export function toggleFaqItem(openIds: string[], id: string): string[] {
  return openIds.includes(id) ? openIds.filter((item) => item !== id) : [...openIds, id];
}

export function shouldRevealSection(elementTopPx: number, viewportHeightPx: number): boolean {
  if (!Number.isFinite(elementTopPx) || !Number.isFinite(viewportHeightPx) || viewportHeightPx <= 0) {
    return true;
  }
  return elementTopPx <= viewportHeightPx * 0.88;
}

export function isLiteModeEnvironment(input: LiteEnvironmentInput): boolean {
  if (input.prefersReducedMotion) return true;
  if (input.coarsePointer || !input.canHover) return true;
  if (input.saveData) return true;
  if (typeof input.deviceMemory === 'number' && input.deviceMemory <= 2) return true;
  if (input.effectiveType === '2g' || input.effectiveType === 'slow-2g') return true;
  return false;
}

export function getActiveSectionId(
  sections: Array<{ id: string; topPx: number }>,
  offsetPx = 140
): string {
  let active = '';
  for (const section of sections) {
    if (section.topPx <= offsetPx) {
      active = section.id;
    }
  }
  return active;
}

export function splitWordsForWrap(text: string): string[] {
  return text
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 0);
}
