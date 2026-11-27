export interface Profile {
  id: string;
  name: string;
  age: number;
  photo: string;
  bio: string;
  college: string;
  city: string;
  major?: string;
  interests: string[];
  distance?: string;
}

export interface InternalProfile extends Profile {
  hasLikedUser: boolean;
}

export type SwipeAction = 'like' | 'pass';

export interface SwipeRecord {
  profileId: string;
  action: SwipeAction;
  timestamp: number;
  isMatch: boolean;
}

export interface MatchRecord {
  id: string;
  profileId: string;
  profile: Profile;
  matchedAt: number;
  lastMessage?: string;
}

export interface DatabaseState {
  profiles: InternalProfile[];
  swipes: Record<string, SwipeRecord>; // keyed by profileId
  matches: MatchRecord[];
}

export interface SwipeResponse {
  success: boolean;
  action: SwipeAction;
  matched: boolean;
  match?: MatchRecord;
  remainingCount: number;
}
