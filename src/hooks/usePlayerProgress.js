import { useState, useEffect } from 'react';

const LOCAL_STORAGE_KEY = 'ekspedisi_nusantara_progress';

const DEFAULT_PROGRESS = {
  totalXP: 0,
  unlockedWorlds: [1],      // World 1 always unlocked
  completedMissions: {},    // format: { "1-0": { stars: 3, xp: 100 } }
};

export const usePlayerProgress = () => {
  const [progress, setProgress] = useState(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        // Ensure unlockedWorlds contains at least [1]
        if (!parsed.unlockedWorlds || parsed.unlockedWorlds.length === 0) {
          parsed.unlockedWorlds = [1];
        }
        return parsed;
      }
    } catch (e) {
      console.error('Gagal memuat progress dari localStorage:', e);
    }
    return DEFAULT_PROGRESS;
  });

  // Save to localStorage when progress changes
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
      console.error('Gagal menyimpan progress ke localStorage:', e);
    }
  }, [progress]);

  const updateProgress = (worldId, missionId, stars, xpGained) => {
    setProgress((prev) => {
      const completedMissions = { ...prev.completedMissions };
      const currentXP = prev.totalXP;
      
      // Calculate XP difference if mission was already completed with lower score
      const previousMissionData = completedMissions[missionId];
      const previousXP = previousMissionData ? previousMissionData.xp : 0;
      const previousStars = previousMissionData ? previousMissionData.stars : 0;
      
      let xpDiff = 0;
      let starsToSave = stars;
      
      if (previousMissionData) {
        // Only update if stars earned are higher than before
        if (stars > previousStars) {
          starsToSave = stars;
          xpDiff = Math.max(0, xpGained - previousXP);
          completedMissions[missionId] = { stars: starsToSave, xp: Math.max(previousXP, xpGained) };
        }
      } else {
        xpDiff = xpGained;
        completedMissions[missionId] = { stars: stars, xp: xpGained };
      }
      
      const newTotalXP = currentXP + xpDiff;

      // Unlock system
      const unlockedWorlds = [...prev.unlockedWorlds];
      // Rule: if completing level 2 (missionId ends with "-2") in World 1 or 2, unlock next World
      if (missionId.endsWith('-2')) {
        const nextWorld = parseInt(worldId) + 1;
        if (nextWorld <= 3 && !unlockedWorlds.includes(nextWorld)) {
          unlockedWorlds.push(nextWorld);
        }
      }

      return {
        totalXP: newTotalXP,
        unlockedWorlds,
        completedMissions,
      };
    });
  };

  const resetProgress = () => {
    setProgress(DEFAULT_PROGRESS);
  };

  return {
    progress,
    updateProgress,
    resetProgress,
  };
};
