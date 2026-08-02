import { useState, useEffect } from 'react';
import { supabase } from '../utils/supabaseClient';
import { MISSIONS_BY_WORLD } from '../data/missions';

const DEFAULT_PROGRESS = {
  totalXP: 0,
  unlockedWorlds: [1],      // World 1 always unlocked
  completedMissions: {},    // format: { "1-0": { stars: 3, xp: 100 } }
};

const isSupabaseConfigured = () => {
  return !!(supabase && import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY);
};

export const usePlayerProgress = () => {
  // --- Profile Management ---
  const [profilesList, setProfilesList] = useState(() => {
    try {
      const saved = localStorage.getItem('ekspedisi_profiles_list');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [activeProfile, setActiveProfile] = useState(() => {
    try {
      const saved = localStorage.getItem('ekspedisi_active_profile');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // --- Dynamic Progress State based on active profile ---
  const [progress, setProgress] = useState(() => {
    if (!activeProfile) return DEFAULT_PROGRESS;
    try {
      const saved = localStorage.getItem(`ekspedisi_progress_${activeProfile.name}`);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (!parsed.unlockedWorlds || parsed.unlockedWorlds.length === 0) {
          parsed.unlockedWorlds = [1];
        }
        return parsed;
      }
    } catch (e) {
      console.error('Failed to load progress:', e);
    }
    return DEFAULT_PROGRESS;
  });

  // Pull profiles list from Supabase on mount
  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    const fetchProfiles = async () => {
      try {
        const { data, error } = await supabase.from('ekspedisi_profiles').select('*');
        if (data && !error) {
          // Normalize column naming: map emoji_pin to emojiPin
          const normalized = data.map(p => ({
            name: p.name,
            color: p.color,
            animal: p.animal,
            emojiPin: p.emoji_pin || p.emojiPin
          }));
          setProfilesList(normalized);
          localStorage.setItem('ekspedisi_profiles_list', JSON.stringify(normalized));
        }
      } catch (e) {
        console.warn('Supabase fetch profiles error:', e);
      }
    };
    fetchProfiles();
  }, []);

  // Keep progress in sync when active profile changes
  useEffect(() => {
    if (!activeProfile) {
      setProgress(DEFAULT_PROGRESS);
      return;
    }
    try {
      const saved = localStorage.getItem(`ekspedisi_progress_${activeProfile.name}`);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (!parsed.unlockedWorlds || parsed.unlockedWorlds.length === 0) {
          parsed.unlockedWorlds = [1];
        }
        setProgress(parsed);
      } else {
        setProgress(DEFAULT_PROGRESS);
      }
    } catch (e) {
      setProgress(DEFAULT_PROGRESS);
    }
  }, [activeProfile]);

  // Save progress dynamically based on active profile and sync with Supabase
  useEffect(() => {
    if (!activeProfile) return;
    try {
      localStorage.setItem(`ekspedisi_progress_${activeProfile.name}`, JSON.stringify(progress));
      
      // Async background upsert to Supabase
      if (isSupabaseConfigured()) {
        const syncProgress = async () => {
          try {
            await supabase.from('ekspedisi_progress').upsert({
              profile_name: activeProfile.name,
              total_xp: progress.totalXP,
              unlocked_worlds: progress.unlockedWorlds,
              completed_missions: progress.completedMissions,
              updated_at: new Date().toISOString()
            });
          } catch (e) {
            console.warn('Supabase sync progress error:', e);
          }
        };
        syncProgress();
      }
    } catch (e) {
      console.error('Failed to save progress:', e);
    }
  }, [progress, activeProfile]);

  // Sync Bartle Scores & Records dynamically in background
  useEffect(() => {
    if (!activeProfile || !isSupabaseConfigured()) return;
    
    const syncBartle = async () => {
      try {
        const scoresKey = `ekspedisi_bartle_scores_${activeProfile.name}`;
        const typeKey = `ekspedisi_bartle_type_${activeProfile.name}`;
        const rawScores = localStorage.getItem(scoresKey);
        const scores = rawScores ? JSON.parse(rawScores) : { achiever: 0, explorer: 0, competitor: 0 };
        const dominantType = localStorage.getItem(typeKey) || null;

        // Gather all rekor waktu
        const rekor_waktu = {};
        Object.keys(localStorage).forEach(key => {
          if (key.startsWith('rekor_waktu_')) {
            const mId = key.replace('rekor_waktu_', '');
            rekor_waktu[mId] = parseInt(localStorage.getItem(key) || '0', 10);
          }
        });

        await supabase.from('ekspedisi_bartle').upsert({
          profile_name: activeProfile.name,
          achiever: scores.achiever,
          explorer: scores.explorer,
          competitor: scores.competitor,
          dominant_type: dominantType,
          rekor_waktu,
          updated_at: new Date().toISOString()
        });
      } catch (e) {
        console.warn('Supabase sync Bartle error:', e);
      }
    };
    syncBartle();
  }, [progress, activeProfile]);

  // Sync profile lists and active profile to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('ekspedisi_profiles_list', JSON.stringify(profilesList));
    } catch (e) {
      console.error('Failed to save profile list:', e);
    }
  }, [profilesList]);

  useEffect(() => {
    try {
      if (activeProfile) {
        localStorage.setItem('ekspedisi_active_profile', JSON.stringify(activeProfile));
      } else {
        localStorage.removeItem('ekspedisi_active_profile');
      }
    } catch (e) {
      console.error('Failed to save active profile:', e);
    }
  }, [activeProfile]);

  // --- Profile Actions ---
  const createProfile = (name, color, animal, emojiPin) => {
    // Check if name already exists
    const exists = profilesList.some(p => p.name.toLowerCase() === name.toLowerCase());
    if (exists) {
      return { success: false, message: 'Nama profil sudah terpakai!' };
    }

    const newProfile = { name, color, animal, emojiPin };
    const updatedList = [...profilesList, newProfile];
    setProfilesList(updatedList);
    setActiveProfile(newProfile);
    
    // Initialize empty progress for this profile
    localStorage.setItem(`ekspedisi_progress_${name}`, JSON.stringify(DEFAULT_PROGRESS));
    setProgress(DEFAULT_PROGRESS);

    // Sync to Supabase in background
    if (isSupabaseConfigured()) {
      const syncNewProfile = async () => {
        try {
          await supabase.from('ekspedisi_profiles').insert([{ name, color, animal, emoji_pin: emojiPin }]);
          await supabase.from('ekspedisi_progress').insert([{ profile_name: name, total_xp: 0, unlocked_worlds: [1], completed_missions: {} }]);
          await supabase.from('ekspedisi_bartle').insert([{ profile_name: name, achiever: 0, explorer: 0, competitor: 0, dominant_type: null, rekor_waktu: {} }]);
        } catch (e) {
          console.warn('Supabase profile creation sync error:', e);
        }
      };
      syncNewProfile();
    }

    return { success: true };
  };

  const loginProfile = (profileName, emojiPin) => {
    const profile = profilesList.find(p => p.name.toLowerCase() === profileName.toLowerCase());
    if (!profile) {
      return { success: false, message: 'Profil tidak ditemukan!' };
    }
    // Verify emoji pin (array of strings)
    if (JSON.stringify(profile.emojiPin) !== JSON.stringify(emojiPin)) {
      return { success: false, message: 'Kunci emoji tidak tepat!' };
    }
    
    setActiveProfile(profile);

    // If online, pull latest progress and Bartle stats in background
    if (isSupabaseConfigured()) {
      const pullUserData = async () => {
        try {
          const { data: progressData } = await supabase
            .from('ekspedisi_progress')
            .select('*')
            .eq('profile_name', profile.name)
            .single();
          if (progressData) {
            const parsedProgress = {
              totalXP: progressData.total_xp,
              unlockedWorlds: progressData.unlocked_worlds,
              completedMissions: progressData.completed_missions,
            };
            setProgress(parsedProgress);
            localStorage.setItem(`ekspedisi_progress_${profile.name}`, JSON.stringify(parsedProgress));
          }

          // Pull Bartle
          const { data: bartleData } = await supabase
            .from('ekspedisi_bartle')
            .select('*')
            .eq('profile_name', profile.name)
            .single();
          if (bartleData) {
            const keyScores = `ekspedisi_bartle_scores_${profile.name}`;
            const keyType = `ekspedisi_bartle_type_${profile.name}`;
            localStorage.setItem(keyScores, JSON.stringify({
              achiever: bartleData.achiever,
              explorer: bartleData.explorer,
              competitor: bartleData.competitor,
            }));
            if (bartleData.dominant_type) {
              localStorage.setItem(keyType, bartleData.dominant_type);
            }
            // Restore rekor waktu
            if (bartleData.rekor_waktu) {
              Object.keys(bartleData.rekor_waktu).forEach(mId => {
                localStorage.setItem(`rekor_waktu_${mId}`, String(bartleData.rekor_waktu[mId]));
              });
            }
          }
        } catch (e) {
          console.warn('Supabase sync pull on login error:', e);
        }
      };
      pullUserData();
    }

    return { success: true };
  };

  const logoutProfile = () => {
    setActiveProfile(null);
  };

  const updateProgress = (worldId, missionId, stars, xpGained) => {
    if (!activeProfile) return;

    setProgress((prev) => {
      const completedMissions = { ...prev.completedMissions };
      const currentXP = prev.totalXP;
      
      const previousMissionData = completedMissions[missionId];
      const previousXP = previousMissionData ? previousMissionData.xp : 0;
      const previousStars = previousMissionData ? previousMissionData.stars : 0;
      
      let xpDiff = 0;
      let starsToSave = stars;
      
      if (previousMissionData) {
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

      const missionsForCurrentWorld = MISSIONS_BY_WORLD[worldId] || [];
      const lastMissionIndex = missionsForCurrentWorld.length - 1;
      if (missionId.endsWith(`-${lastMissionIndex}`)) {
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
    if (activeProfile) {
      localStorage.setItem(`ekspedisi_progress_${activeProfile.name}`, JSON.stringify(DEFAULT_PROGRESS));
      // Reset attempt counters for this profile
      Object.keys(localStorage).forEach(key => {
        if (key.startsWith(`attempt_${activeProfile.name}_`)) {
          localStorage.removeItem(key);
        }
      });
    }
  };

  // --- Attempt Tracking (Scoped by Active Profile) ---
  const getAttemptCount = (missionId) => {
    if (!activeProfile) return 0;
    try {
      return parseInt(localStorage.getItem(`attempt_${activeProfile.name}_${missionId}`) || '0', 10);
    } catch {
      return 0;
    }
  };

  const incrementAttempt = (missionId) => {
    if (!activeProfile) return;
    try {
      const current = getAttemptCount(missionId);
      localStorage.setItem(`attempt_${activeProfile.name}_${missionId}`, String(current + 1));
    } catch (e) {
      console.warn('Failed to increment attempt count:', e);
    }
  };

  const resetAttempt = (missionId) => {
    if (!activeProfile) return;
    try {
      localStorage.removeItem(`attempt_${activeProfile.name}_${missionId}`);
    } catch (e) {
      console.warn('Failed to reset attempt count:', e);
    }
  };

  return {
    progress,
    updateProgress,
    resetProgress,
    getAttemptCount,
    incrementAttempt,
    resetAttempt,
    profilesList,
    activeProfile,
    createProfile,
    loginProfile,
    logoutProfile,
  };
};
