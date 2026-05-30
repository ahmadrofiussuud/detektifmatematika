// Bartle Type Detector for Ekspedisi Nusantara (Multi-profile scoped)

export const INITIAL_SCORES = {
  achiever: 0,
  explorer: 0,
  competitor: 0
};

function getActiveProfileName() {
  try {
    const rawActive = localStorage.getItem('ekspedisi_active_profile');
    if (rawActive) {
      const active = JSON.parse(rawActive);
      if (active && active.name) {
        return active.name;
      }
    }
  } catch (e) {
    // Fail silently
  }
  return 'global';
}

function getScoresKey() {
  return `ekspedisi_bartle_scores_${getActiveProfileName()}`;
}

function getTypeKey() {
  return `ekspedisi_bartle_type_${getActiveProfileName()}`;
}

export function getBartleScores() {
  try {
    const key = getScoresKey();
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(INITIAL_SCORES));
      return { ...INITIAL_SCORES };
    }
    return JSON.parse(raw);
  } catch (e) {
    return { ...INITIAL_SCORES };
  }
}

export function saveBartleScores(scores) {
  try {
    localStorage.setItem(getScoresKey(), JSON.stringify(scores));
  } catch (e) {
    console.error('Error saving Bartle scores:', e);
  }
}

export function getDominantType(scores) {
  const totalActions = scores.achiever + scores.explorer + scores.competitor;
  // Rule: Profile badge only displays after at least 5 actions are recorded
  if (totalActions < 5) return null;

  const max = Math.max(scores.achiever, scores.explorer, scores.competitor);
  if (max === 0) return null;
  if (scores.achiever === max) return 'achiever';
  if (scores.explorer === max) return 'explorer';
  return 'competitor';
}

export function trackBehavior(action, data = {}) {
  const scores = getBartleScores();
  
  switch(action) {
    case 'RETRY_FOR_MORE_STARS':
      scores.achiever += 2;
      break;
    case 'REREAD_MATERIAL':
      scores.explorer += 2;
      break;
    case 'FAST_COMPLETION':
      scores.competitor += 2;
      break;
    case 'MISSION_COMPLETED':
      scores.achiever += 1;
      break;
    case 'HINT_IGNORED':
      scores.competitor += 1;
      break;
  }
  
  saveBartleScores(scores);
  const dominantType = getDominantType(scores);
  const typeKey = getTypeKey();
  if (dominantType) {
    localStorage.setItem(typeKey, dominantType);
  } else {
    localStorage.removeItem(typeKey);
  }
  return dominantType;
}

export function getCurrentBartleType() {
  const scores = getBartleScores();
  return getDominantType(scores);
}
