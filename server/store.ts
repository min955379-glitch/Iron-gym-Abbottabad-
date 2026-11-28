import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { IRON_GYM_INITIAL_REVIEWS } from '../src/data/ironGymData';
import {
  computeRatingSummary,
  maskPakistaniPhone,
  validatePakistaniPhone,
  validateReviewInput,
  validateTrialInput,
} from '../src/utils/ironGymLogic';
import type {
  IronGymReview,
  IronGymTrialBooking,
  NewIronGymReviewInput,
  NewIronGymTrialInput,
} from '../src/types/ironGym';

interface IronGymDatabaseState {
  userReviews: IronGymReview[];
  trials: IronGymTrialBooking[];
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_PATH = path.join(DATA_DIR, 'irongym-store.json');

let writeQueue: Promise<void> = Promise.resolve();

function getDefaultState(): IronGymDatabaseState {
  return {
    userReviews: [],
    trials: [],
  };
}

function readStateSync(): IronGymDatabaseState {
  try {
    if (!fs.existsSync(STORE_PATH)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
      const initial = getDefaultState();
      fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), 'utf8');
      return initial;
    }
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<IronGymDatabaseState>;
    return {
      userReviews: Array.isArray(parsed.userReviews) ? parsed.userReviews : [],
      trials: Array.isArray(parsed.trials) ? parsed.trials : [],
    };
  } catch {
    return getDefaultState();
  }
}

async function writeState(state: IronGymDatabaseState): Promise<void> {
  writeQueue = writeQueue.then(async () => {
    await fs.promises.mkdir(DATA_DIR, { recursive: true });
    const tempPath = `${STORE_PATH}.${crypto.randomBytes(6).toString('hex')}.tmp`;
    await fs.promises.writeFile(tempPath, JSON.stringify(state, null, 2), 'utf8');
    await fs.promises.rename(tempPath, STORE_PATH);
  });
  return writeQueue;
}

export function getIronGymOverview(): {
  reviews: IronGymReview[];
  ratingSummary: { averageRating: number; totalReviews: number };
} {
  const state = readStateSync();
  const reviews = [...state.userReviews, ...IRON_GYM_INITIAL_REVIEWS].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
  const ratingSummary = computeRatingSummary(reviews);
  return { reviews, ratingSummary };
}

export async function createIronGymReview(
  input: NewIronGymReviewInput
): Promise<{ review?: IronGymReview; errors?: Record<string, string> }> {
  const errors = validateReviewInput(input);
  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  const state = readStateSync();
  const review: IronGymReview = {
    id: `iron-rev-${crypto.randomUUID().slice(0, 8)}`,
    authorName: input.authorName.trim(),
    rating: Number(input.rating),
    title: input.title.trim(),
    comment: input.comment.trim(),
    source: 'Community Member',
    createdAt: new Date().toISOString(),
  };

  state.userReviews.unshift(review);
  await writeState(state);

  return { review };
}

export async function createIronGymTrial(
  input: NewIronGymTrialInput
): Promise<{ booking?: IronGymTrialBooking; errors?: Record<string, string> }> {
  const errors = validateTrialInput(input);
  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  const state = readStateSync();
  const phoneCheck = validatePakistaniPhone(input.phone);
  const codeNum = crypto.randomInt(1000, 9999);

  const booking: IronGymTrialBooking = {
    id: `iron-tr-${crypto.randomUUID().slice(0, 8)}`,
    referenceCode: `IRON-${codeNum}`,
    fullName: input.fullName.trim(),
    phone: phoneCheck.normalized,
    zoneTitle: input.zoneTitle?.trim() || 'Free Weights & Bicep Preacher Floor',
    preferredShift: input.preferredShift,
    preferredDate: input.preferredDate.trim(),
    goal: input.goal.trim(),
    status: 'Confirmed',
    createdAt: new Date().toISOString(),
  };

  state.trials.unshift(booking);
  await writeState(state);

  return { booking };
}

export function listIronGymTrials(
  referenceCode?: string
): Array<Omit<IronGymTrialBooking, 'phone'> & { maskedPhone: string }> {
  const state = readStateSync();
  let rows = state.trials;
  if (referenceCode && referenceCode.trim()) {
    const query = referenceCode.trim().toUpperCase();
    rows = rows.filter((t) => t.referenceCode.toUpperCase() === query);
  }
  return rows.slice(0, 12).map(({ phone, ...rest }) => ({
    ...rest,
    maskedPhone: maskPakistaniPhone(phone),
  }));
}
