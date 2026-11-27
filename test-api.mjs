import { getFeedProfiles, recordSwipe, getMatches, resetDatabase } from './src/lib/db.ts';

async function runTests() {
  console.log('🧪 Starting Coy Backend & API Verification Tests...\n');
  let passed = 0;
  let failed = 0;

  function assert(condition, message) {
    if (condition) {
      console.log(`✅ PASS: ${message}`);
      passed++;
    } else {
      console.error(`❌ FAIL: ${message}`);
      failed++;
    }
  }

  // 1. Reset database to clean slate
  resetDatabase();
  console.log('1. Database initialized and reset.');

  // 2. Test Feed retrieval
  const feed = getFeedProfiles();
  assert(feed.length >= 30, `Feed contains ${feed.length} profiles (>= 30 required)`);

  const firstProfile = feed[0];
  assert(
    firstProfile.id &&
      firstProfile.name &&
      firstProfile.age &&
      firstProfile.photo &&
      firstProfile.bio &&
      firstProfile.college &&
      Array.isArray(firstProfile.interests),
    'Feed profiles have all required fields (name, age, photo, bio, college, interests)'
  );

  // 3. Test Privacy Guardrail: hasLikedUser must NEVER leak in feed
  const hasLeakedPrivacy = feed.some((p) => 'hasLikedUser' in p);
  assert(!hasLeakedPrivacy, 'Zero-Leak Privacy: hasLikedUser is never exposed in feed output');

  // 4. Test Swipe on Julian (coy_user_02 - seeded to have liked user)
  const julian = feed.find((p) => p.id === 'coy_user_02');
  assert(Boolean(julian), 'Found Julian (coy_user_02)');

  const likeResult = recordSwipe('coy_user_02', 'like');
  assert(likeResult.matched === true, 'Mutual match detected when swiping like on coy_user_02');
  assert(Boolean(likeResult.match), 'Match object returned in response');

  // 5. Check Matches list
  const matches = getMatches();
  assert(matches.length === 1, `Matches list now contains 1 mutual match (actual: ${matches.length})`);
  assert(matches[0].profile.name === 'Julian', 'Matched profile name is Julian');

  // 6. Test No-Repeat Rule
  const feedAfterSwipe = getFeedProfiles();
  const julianInFeed = feedAfterSwipe.find((p) => p.id === 'coy_user_02');
  assert(!julianInFeed, 'Swiped profile (coy_user_02) never appears in feed again');
  assert(feedAfterSwipe.length === feed.length - 1, `Feed count decremented to ${feedAfterSwipe.length}`);

  // 7. Test Pass on a profile that liked user (Elena - coy_user_03)
  const passResult = recordSwipe('coy_user_03', 'pass');
  assert(passResult.matched === false, 'Passing on a profile does NOT create a match, even if they liked user');
  const matchesAfterPass = getMatches();
  assert(matchesAfterPass.length === 1, 'Match count remains 1 after pass');

  // 8. Test Pass on a profile that did not like user (Maya - coy_user_01)
  const passMaya = recordSwipe('coy_user_01', 'pass');
  assert(passMaya.matched === false, 'Passing on coy_user_01 returns matched: false');

  // 9. Test Like on a profile that did not like user (Noah - coy_user_04)
  const likeNoah = recordSwipe('coy_user_04', 'like');
  assert(likeNoah.matched === false, 'Liking a user who did not like back returns matched: false');

  // 10. Test Reset Database
  resetDatabase();
  const feedAfterReset = getFeedProfiles();
  const matchesAfterReset = getMatches();
  assert(feedAfterReset.length === feed.length, `Reset restored feed to ${feedAfterReset.length} profiles`);
  assert(matchesAfterReset.length === 0, 'Reset cleared matches to 0');

  console.log(`\n================================`);
  console.log(`Test Summary: ${passed} passed, ${failed} failed`);
  console.log(`================================\n`);

  if (failed > 0) process.exit(1);
}

runTests().catch((e) => {
  console.error(e);
  process.exit(1);
});
