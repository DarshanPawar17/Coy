import fs from 'fs';
import path from 'path';
import { DatabaseState, Profile, SwipeAction, SwipeRecord, MatchRecord, SwipeResponse } from '@/types';
import { INITIAL_PROFILES } from '@/data/profiles';

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'coy_db.json');

// In-memory cache for synchronous fast reads
let memoryState: DatabaseState | null = null;

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function loadState(): DatabaseState {
  if (memoryState) {
    return memoryState;
  }

  ensureDataDir();

  if (fs.existsSync(DB_FILE)) {
    try {
      const content = fs.readFileSync(DB_FILE, 'utf-8');
      const parsed = JSON.parse(content) as DatabaseState;
      if (parsed && Array.isArray(parsed.profiles) && parsed.swipes && Array.isArray(parsed.matches)) {
        memoryState = parsed;
        return memoryState;
      }
    } catch (err) {
      console.error('[DB] Error parsing DB file, reinitializing:', err);
    }
  }

  // Initial state if file doesn't exist or is corrupted
  const initialState: DatabaseState = {
    profiles: [...INITIAL_PROFILES],
    swipes: {},
    matches: [],
  };

  saveState(initialState);
  memoryState = initialState;
  return memoryState;
}

function saveState(state: DatabaseState): void {
  ensureDataDir();
  memoryState = state;
  try {
    const tempFile = `${DB_FILE}.tmp.${Date.now()}`;
    fs.writeFileSync(tempFile, JSON.stringify(state, null, 2), 'utf-8');
    fs.renameSync(tempFile, DB_FILE);
  } catch (err) {
    console.error('[DB] Error writing DB file, falling back to direct write:', err);
    fs.writeFileSync(DB_FILE, JSON.stringify(state, null, 2), 'utf-8');
  }
}

/**
 * Public profile sanitize: strips out internal fields like `hasLikedUser`
 * to uphold Coy's core promise: never leak who liked you until mutual match!
 */
export function sanitizeProfile(profile: Profile & { hasLikedUser?: boolean }): Profile {
  const { hasLikedUser, ...publicProfile } = profile;
  return publicProfile;
}

/**
 * GET /feed profiles: returns profiles the user has not swiped on yet.
 */
export function getFeedProfiles(): Profile[] {
  const state = loadState();
  const swipedIds = new Set(Object.keys(state.swipes));

  return state.profiles
    .filter((profile) => !swipedIds.has(profile.id))
    .map(sanitizeProfile);
}

/**
 * POST /swipe: records a like or pass and returns whether it created a match.
 */
export function recordSwipe(profileId: string, action: SwipeAction): SwipeResponse {
  const state = loadState();
  const profile = state.profiles.find((p) => p.id === profileId);

  if (!profile) {
    throw new Error(`Profile with id "${profileId}" not found`);
  }

  // If already swiped, return existing status
  const existingSwipe = state.swipes[profileId];
  if (existingSwipe) {
    const existingMatch = state.matches.find((m) => m.profileId === profileId);
    const remainingCount = getFeedProfiles().length;
    return {
      success: true,
      action: existingSwipe.action,
      matched: existingSwipe.isMatch,
      match: existingMatch,
      remainingCount,
    };
  }

  // Core Coy logic:
  // Match happens ONLY when both users like each other.
  // Profile must have already liked the logged-in user (profile.hasLikedUser === true)
  // and the current user's swipe action must be 'like'.
  const isMatch = action === 'like' && Boolean(profile.hasLikedUser);

  const swipeRecord: SwipeRecord = {
    profileId,
    action,
    timestamp: Date.now(),
    isMatch,
  };

  state.swipes[profileId] = swipeRecord;

  let newMatch: MatchRecord | undefined = undefined;

  if (isMatch) {
    newMatch = {
      id: `match_${profile.id}_${Date.now()}`,
      profileId: profile.id,
      profile: sanitizeProfile(profile),
      matchedAt: Date.now(),
    };
    state.matches.unshift(newMatch);
  }

  saveState(state);

  const remaining = state.profiles.filter((p) => !state.swipes[p.id]).length;

  return {
    success: true,
    action,
    matched: isMatch,
    match: newMatch,
    remainingCount: remaining,
  };
}

/**
 * GET /matches: returns all mutual matches for the user.
 */
export function getMatches(): MatchRecord[] {
  const state = loadState();
  return state.matches;
}

/**
 * Resets database to fresh seeded state for demo testing.
 */
export function resetDatabase(): void {
  const freshState: DatabaseState = {
    profiles: [...INITIAL_PROFILES],
    swipes: {},
    matches: [],
  };
  saveState(freshState);
}
