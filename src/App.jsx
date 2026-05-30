import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MISSIONS_BY_WORLD } from './data/missions';
import { WORLDS } from './data/worlds';
import { WelcomeScreen } from './components/screens/WelcomeScreen';
import { WorldMapScreen } from './components/screens/WorldMapScreen';
import { MaterialScreen } from './components/screens/MaterialScreen';
import { GameScreen } from './components/screens/GameScreen';
import { VictoryScreen } from './components/screens/VictoryScreen';
import { GameOverScreen } from './components/screens/GameOverScreen';
import { ClassSelectScreen } from './components/screens/ClassSelectScreen';
import { MissionPathScreen, PATH_CONFIG } from './components/screens/MissionPathScreen';
import { BossFightIntroScreen } from './components/screens/BossFightIntroScreen';
import { LoginProfileScreen } from './components/screens/LoginProfileScreen';
import { CLASS_CONFIG } from './data/classConfig';
import { getAdaptiveQuestion } from './utils/getAdaptiveQuestion';
import { triggerConfetti } from './components/ui/ConfettiEffect';

import { useGameTimer } from './hooks/useGameTimer';
import { usePlayerProgress } from './hooks/usePlayerProgress';
import { trackBehavior } from './utils/bartleDetector';

export default function App() {
  // 1. STATE GLOBAL UTAMA
  const [currentScreen, setCurrentScreen] = useState('welcome'); // welcome, worldMap, material, game, victory, gameover
  const [selectedClass, setSelectedClass] = useState(() => {
    const saved = localStorage.getItem('ekspedisi_kelas');
    return saved ? parseInt(saved) : null;
  });
  const [selectedWorld, setSelectedWorld] = useState(null); // 1, 2, or 3
  const [selectedMission, setSelectedMission] = useState(null); // index of mission in world (0, 1, 2)
  const [currentNodeIndex, setCurrentNodeIndex] = useState(0); // active node index (0, 1, 2)
  const [collectedFragments, setCollectedFragments] = useState(['?', '?', '?']); // pieces of clues e.g. ['7', '?', '?']
  
  const [selectedCharacter, setSelectedCharacter] = useState('sena'); // sena, rara

  // Path selection state (A or B)
  const [selectedPath, setSelectedPath] = useState(() => {
    return localStorage.getItem('ekspedisi_selected_path') || null;
  });

  // Game session states (not saved persistently)
  const [solvedNodes, setSolvedNodes] = useState([]);
  const [activeNode, setActiveNode] = useState(null);
  const [showEscape, setShowEscape] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [extractionCode, setExtractionCode] = useState(['', '', '']);
  const [isFromGame, setIsFromGame] = useState(false);

  // 2. CUSTOM HOOKS INTEGRATION
  const { 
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
    logoutProfile
  } = usePlayerProgress();

  // Redirect to login if no profile is active
  React.useEffect(() => {
    if (!activeProfile) {
      setCurrentScreen('loginProfile');
    } else if (currentScreen === 'loginProfile') {
      setCurrentScreen('welcome');
    }
  }, [activeProfile]);

  const [isLoading, setIsLoading] = useState(false);

  const transitionToScreen = (screenName) => {
    setIsLoading(true);
    setTimeout(() => {
      setCurrentScreen(screenName);
      setIsLoading(false);
    }, 300);
  };

  const handleTimeUp = () => {
    timer.stop();
    // Track attempt count for contextual fail messages
    if (activeMission) incrementAttempt(activeMission.id);
    transitionToScreen('gameover');
  };

  const timer = useGameTimer(handleTimeUp);

  // 3. DERIVED MISSION STATE
  // Reorder missions based on chosen path
  const getRawMissionsList = (worldId) => {
    if (!worldId) return [];
    const raw = MISSIONS_BY_WORLD[worldId];
    if (!raw) return [];
    const pathCfg = selectedPath && PATH_CONFIG[worldId]?.[selectedPath];
    if (!pathCfg) return raw;
    return pathCfg.order.map(idx => raw[idx]);
  };

  const missionsList = getRawMissionsList(selectedWorld);
  const activeMission = (selectedWorld !== null && selectedMission !== null)
    ? missionsList[selectedMission]
    : null;

  // 4. ACTION HANDLERS
  const startMission = (missionIdx) => {
    setSelectedMission(missionIdx);
    const missionObj = missionsList[missionIdx];
    
    // Track retry for achievers if mission was already completed
    if (progress.completedMissions[missionObj.id]) {
      trackBehavior('RETRY_FOR_MORE_STARS');
    }

    // Reset session states
    setSolvedNodes([]);
    setCollectedFragments(['?', '?', '?']);
    setExtractionCode(['', '', '']);
    setErrorMsg('');
    setActiveNode(null);
    setShowEscape(false);
    setInputValue('');
    setIsFromGame(false);
    
    // Reset timer to preparing state with adaptive time multiplier
    const classConfig = CLASS_CONFIG[selectedClass];
    const multiplier = classConfig ? classConfig.timeMultiplier : 1.0;
    const finalTimeLimit = Math.round(missionObj.timeLimit * multiplier);
    timer.reset(finalTimeLimit);
    
    // Go to material learning screen first
    transitionToScreen('material');
  };

  const handleStartGameFromMaterial = () => {
    if (activeMission) {
      if (isFromGame) {
        // Resume game timer
        timer.start(timer.seconds);
        transitionToScreen('game');
      } else {
        const classConfig = CLASS_CONFIG[selectedClass];
        const multiplier = classConfig ? classConfig.timeMultiplier : 1.0;
        const finalTimeLimit = Math.round(activeMission.timeLimit * multiplier);
        timer.start(finalTimeLimit);
        // If boss fight → show dramatic intro first, else go straight to game
        if (activeMission.isBossFight) {
          transitionToScreen('bossFightIntro');
        } else {
          transitionToScreen('game');
        }
      }
    }
  };

  const handleReadMaterialAgain = () => {
    timer.pause();
    setIsFromGame(true);
    trackBehavior('REREAD_MATERIAL');
    transitionToScreen('material');
  };

  const handleBackToGame = () => {
    timer.start(timer.seconds);
    transitionToScreen('game');
  };

  const handleSolveNode = (e) => {
    e.preventDefault();
    if (!activeNode) return;

    const classConfig = CLASS_CONFIG[selectedClass] || CLASS_CONFIG[1];
    const { answer } = getAdaptiveQuestion(activeNode, classConfig.phase);

    if (inputValue.trim().toUpperCase() === answer.toString().toUpperCase()) {
      // Mark as solved
      const newSolved = [...solvedNodes, activeNode.id];
      setSolvedNodes(newSolved);

      // Add fragment clue dynamically based on index in nodes array
      const nodeIndex = activeMission.nodes.findIndex(n => n.id === activeNode.id);
      const newFragments = [...collectedFragments];
      newFragments[nodeIndex] = activeNode.fragment;
      setCollectedFragments(newFragments);

      // Close modal
      setActiveNode(null);
      setInputValue('');
      setErrorMsg('');
    } else {
      setErrorMsg('❌ JAWABAN KURANG TEPAT! COBA BACA LAGI PANDUAN.');
      setTimeout(() => setErrorMsg(''), 3000);
    }
  };

  const handleExtraction = (e) => {
    e.preventDefault();
    const code = extractionCode.join('').toUpperCase();
    if (code === activeMission.extractionCode.toUpperCase()) {
      // Success! Stop timer
      timer.pause();
      triggerConfetti(40);
      
      // Calculate star rating
      const percentageLeft = (timer.seconds / activeMission.timeLimit) * 100;
      let earnedStars = 1;
      if (percentageLeft > 60) earnedStars = 3;
      else if (percentageLeft > 30) earnedStars = 2;

      // Track Bartle behaviors
      trackBehavior('MISSION_COMPLETED');
      if (percentageLeft > 70) {
        trackBehavior('FAST_COMPLETION');
      }

      // Save best time record
      const previousBestTime = parseInt(localStorage.getItem(`rekor_waktu_${activeMission.id}`) || '0', 10);
      if (timer.seconds > previousBestTime) {
        localStorage.setItem(`rekor_waktu_${activeMission.id}`, String(timer.seconds));
      }

      // Update Player Progress — boss fight gets ×1.5 XP bonus
      const finalXP = activeMission.isBossFight
        ? Math.round(activeMission.rewardXP * 1.5)
        : activeMission.rewardXP;
      updateProgress(
        selectedWorld, 
        activeMission.id, 
        earnedStars, 
        finalXP
      );

      // Save badge name in player badges
      if (!progress.completedMissions[activeMission.id] && !progress.totalXP) {
        // Safe check or let it sync
      }
      
      transitionToScreen('victory');
      setShowEscape(false);
      // Reset attempt counter on success
      if (activeMission) resetAttempt(activeMission.id);
    } else {
      setErrorMsg('❌ SANDI KUNCI SALAH! PERIKSA KEMBALI JURNAL EKSPEDISIMU.');
      setTimeout(() => setErrorMsg(''), 3000);
    }
  };

  // Synchronize badge list dynamically from completedMissions to prevent stale arrays
  const getPlayerBadgesList = () => {
    const badges = [];
    Object.keys(progress.completedMissions).forEach(mId => {
      // mId is like "1-0", "1-1" etc. Find that mission globally
      const parts = mId.split('-');
      const wId = parseInt(parts[0]);
      const mIdx = parseInt(parts[1]);
      const mList = MISSIONS_BY_WORLD[wId];
      if (mList && mList[mIdx]) {
        const bName = mList[mIdx].badge.name;
        if (!badges.includes(bName)) {
          badges.push(bName);
        }
      }
    });
    return badges;
  };

  const handleNextMission = () => {
    if (selectedMission < missionsList.length - 1) {
      startMission(selectedMission + 1);
    } else {
      transitionToScreen('worldMap');
    }
  };

  const handleAbort = () => {
    timer.stop();
    transitionToScreen('worldMap');
  };

  // Calculate stars for active mission in Victory Screen based on current timer
  const calculateActiveStars = () => {
    if (!activeMission) return 3;
    const percentageLeft = (timer.seconds / activeMission.timeLimit) * 100;
    if (percentageLeft > 60) return 3;
    if (percentageLeft > 30) return 2;
    return 1;
  };

  return (
    <div className="bg-[#f0fdf4] min-h-screen text-slate-800 font-sans selection:bg-amber-100 overflow-x-hidden">
      <AnimatePresence mode="wait">
        
        {/* WELCOME SCREEN */}
        {currentScreen === 'welcome' && (
          <motion.div 
            key="welcome"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
          >
            <WelcomeScreen 
              selectedCharacter={selectedCharacter}
              setSelectedCharacter={setSelectedCharacter}
              onStart={() => {
                if (selectedClass === null) {
                  transitionToScreen('classSelect');
                } else {
                  transitionToScreen('worldMap');
                }
              }}
            />
          </motion.div>
        )}

        {/* CLASS SELECTION SCREEN */}
        {currentScreen === 'classSelect' && (
          <motion.div 
            key="classSelect"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
          >
            <ClassSelectScreen 
              onSelectClass={(classId) => {
                setSelectedClass(classId);
                transitionToScreen('worldMap');
              }}
            />
          </motion.div>
        )}

        {/* WORLD MAP SCREEN */}
        {currentScreen === 'worldMap' && (
          <motion.div 
            key="worldMap"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4 }}
            className="min-h-screen flex flex-col justify-between"
          >
            <WorldMapScreen 
              unlockedWorlds={progress.unlockedWorlds}
              playerXP={progress.totalXP}
              completedMissions={progress.completedMissions}
              onResetProgress={resetProgress}
              selectedClass={selectedClass}
              selectedPath={selectedPath}
              activeProfile={activeProfile}
              onLogoutProfile={logoutProfile}
              onResetClass={() => {
                localStorage.removeItem('ekspedisi_kelas');
                setSelectedClass(null);
                transitionToScreen('classSelect');
              }}
              onSelectWorld={(worldId) => {
                setSelectedWorld(worldId);
                // Navigate to path selection screen first
                transitionToScreen('missionPath');
              }}
              onBack={() => transitionToScreen('welcome')}
            />
          </motion.div>
        )}

        {/* MISSION PATH SELECTION SCREEN */}
        {currentScreen === 'missionPath' && selectedWorld && (
          <motion.div
            key="missionPath"
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -60 }}
            transition={{ duration: 0.4 }}
          >
            <MissionPathScreen
              worldId={selectedWorld}
              selectedCharacter={selectedCharacter}
              savedPath={selectedPath}
              onSelectPath={(pathKey) => {
                // Persist chosen path
                setSelectedPath(pathKey);
                localStorage.setItem('ekspedisi_selected_path', pathKey);

                // Calculate next mission to play (based on reordered list)
                const savedProgress = progress.completedMissions;
                const rawMissions = MISSIONS_BY_WORLD[selectedWorld];
                const pathCfg = PATH_CONFIG[selectedWorld]?.[pathKey];
                const orderedIndices = pathCfg ? pathCfg.order : [0, 1, 2];

                // Find the first mission in the ordered list not yet completed
                let nextToPlay = 0;
                for (let i = 0; i < orderedIndices.length; i++) {
                  const origIdx = orderedIndices[i];
                  const mId = `${selectedWorld}-${origIdx}`;
                  if (!savedProgress[mId]) { nextToPlay = i; break; }
                  if (i === orderedIndices.length - 1) nextToPlay = 0; // all done, replay first
                }

                setTimeout(() => {
                  if (rawMissions) {
                    setSelectedMission(nextToPlay);
                    setSolvedNodes([]);
                    setCollectedFragments(['?', '?', '?']);
                    setExtractionCode(['', '', '']);
                    setErrorMsg('');
                    setActiveNode(null);
                    setShowEscape(false);
                    setInputValue('');

                    const classConfig = CLASS_CONFIG[selectedClass];
                    const multiplier = classConfig ? classConfig.timeMultiplier : 1.0;
                    const orderedMission = rawMissions[orderedIndices[nextToPlay]];
                    const finalTimeLimit = Math.round(orderedMission.timeLimit * multiplier);
                    timer.reset(finalTimeLimit);

                    transitionToScreen('material');
                  }
                }, 50);
              }}
              onBack={() => transitionToScreen('worldMap')}
            />
          </motion.div>
        )}

        {/* MATERIAL LEARNING SCREEN */}
        {currentScreen === 'material' && activeMission && (
          <motion.div 
            key="material"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
          >
            <MaterialScreen 
              mission={activeMission}
              character={selectedCharacter}
              selectedClass={selectedClass}
              onStartGame={handleStartGameFromMaterial}
              onBack={() => transitionToScreen('worldMap')}
              onBackToGame={handleBackToGame}
              isFromGame={isFromGame}
            />
          </motion.div>
        )}

        {/* GAME PLAY SCREEN */}
        {currentScreen === 'game' && activeMission && (
          <motion.div 
            key="game"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
          >
            <GameScreen 
              mission={activeMission}
              character={selectedCharacter}
              selectedClass={selectedClass}
              timeLeft={timer.seconds}
              solvedNodes={solvedNodes}
              intelCodes={collectedFragments}
              activeNode={activeNode}
              setActiveNode={setActiveNode}
              handleSolveNode={handleSolveNode}
              showEscape={showEscape}
              setShowEscape={setShowEscape}
              handleExtraction={handleExtraction}
              errorMsg={errorMsg}
              inputValue={inputValue}
              setInputValue={setInputValue}
              extractionCode={extractionCode}
              setExtractionCode={setExtractionCode}
              currentMissionIdx={selectedMission}
              onAbort={handleAbort}
              onReadMaterialAgain={handleReadMaterialAgain}
            />
          </motion.div>
        )}

        {/* BOSS FIGHT INTRO SCREEN */}
        {currentScreen === 'bossFightIntro' && activeMission && (
          <motion.div
            key="bossFightIntro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <BossFightIntroScreen
              mission={activeMission}
              character={selectedCharacter}
              onEnterGame={() => transitionToScreen('game')}
            />
          </motion.div>
        )}

        {/* VICTORY CELEBRATION SCREEN */}
        {currentScreen === 'victory' && activeMission && (
          <motion.div 
            key="victory"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <VictoryScreen 
              mission={activeMission}
              playerXP={progress.totalXP}
              character={selectedCharacter}
              selectedClass={selectedClass}
              stars={calculateActiveStars()}
              isBossFight={!!activeMission.isBossFight}
              bonusXP={Math.round(activeMission.rewardXP * 1.5)}
              onNext={selectedMission < missionsList.length - 1 ? handleNextMission : null}
              onLobby={() => transitionToScreen('worldMap')}
            />
          </motion.div>
        )}

        {/* GAME OVER SCREEN */}
        {currentScreen === 'gameover' && (
          <motion.div 
            key="gameover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <GameOverScreen 
              character={selectedCharacter}
              completedNodes={solvedNodes.length}
              missionId={activeMission?.id ?? null}
              attemptCount={activeMission ? getAttemptCount(activeMission.id) : 0}
              onRetry={() => startMission(selectedMission)}
              onLobby={() => transitionToScreen('worldMap')}
            />
          </motion.div>
        )}

        {/* LOGIN PROFILE SCREEN */}
        {currentScreen === 'loginProfile' && (
          <motion.div 
            key="loginProfile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <LoginProfileScreen 
              profilesList={profilesList}
              createProfile={createProfile}
              loginProfile={loginProfile}
              onLoginSuccess={() => transitionToScreen('welcome')}
            />
          </motion.div>
        )}

      </AnimatePresence>

      {/* Playful Loading Screen Overlay */}
      <AnimatePresence>
        {isLoading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#FFFDE7] flex flex-col items-center justify-center gap-4"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1.0, ease: 'linear' }}
              className="w-16 h-16 border-4 border-black bg-yellow-300 rounded-full flex items-center justify-center shadow-[4px_4px_0px_#000]"
            >
              <span className="text-3xl">🧭</span>
            </motion.div>
            <p className="font-black text-slate-800 text-xs uppercase tracking-widest animate-pulse">
              Menjelajahi Nusantara... 🇮🇩
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
