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
import { CLASS_CONFIG } from './data/classConfig';
import { getAdaptiveQuestion } from './utils/getAdaptiveQuestion';
import { triggerConfetti } from './components/ui/ConfettiEffect';

import { useGameTimer } from './hooks/useGameTimer';
import { usePlayerProgress } from './hooks/usePlayerProgress';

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

  // Game session states (not saved persistently)
  const [solvedNodes, setSolvedNodes] = useState([]);
  const [activeNode, setActiveNode] = useState(null);
  const [showEscape, setShowEscape] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [extractionCode, setExtractionCode] = useState(['', '', '']);

  // 2. CUSTOM HOOKS INTEGRATION
  const { progress, updateProgress, resetProgress } = usePlayerProgress();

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
    transitionToScreen('gameover');
  };

  const timer = useGameTimer(handleTimeUp);

  // 3. DERIVED MISSION STATE
  const missionsList = selectedWorld ? MISSIONS_BY_WORLD[selectedWorld] : [];
  const activeMission = (selectedWorld !== null && selectedMission !== null) 
    ? missionsList[selectedMission] 
    : null;

  // 4. ACTION HANDLERS
  const startMission = (missionIdx) => {
    setSelectedMission(missionIdx);
    const missionObj = missionsList[missionIdx];
    
    // Reset session states
    setSolvedNodes([]);
    setCollectedFragments(['?', '?', '?']);
    setExtractionCode(['', '', '']);
    setErrorMsg('');
    setActiveNode(null);
    setShowEscape(false);
    setInputValue('');
    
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
      const classConfig = CLASS_CONFIG[selectedClass];
      const multiplier = classConfig ? classConfig.timeMultiplier : 1.0;
      const finalTimeLimit = Math.round(activeMission.timeLimit * multiplier);
      timer.start(finalTimeLimit);
      transitionToScreen('game');
    }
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

      // Update Player Progress (localStorage automatic)
      updateProgress(
        selectedWorld, 
        activeMission.id, 
        earnedStars, 
        activeMission.rewardXP
      );

      // Save badge name in player badges
      if (!progress.completedMissions[activeMission.id] && !progress.totalXP) {
        // Safe check or let it sync
      }
      
      transitionToScreen('victory');
      setShowEscape(false);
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
              onResetClass={() => {
                localStorage.removeItem('ekspedisi_kelas');
                setSelectedClass(null);
                transitionToScreen('classSelect');
              }}
              onSelectWorld={(worldId) => {
                setSelectedWorld(worldId);
                // Immediately start the first unlocked mission of that world!
                const savedProgress = progress.completedMissions;
                let nextToPlay = 0;
                if (savedProgress[`${worldId}-0`]) nextToPlay = 1;
                if (savedProgress[`${worldId}-1`]) nextToPlay = 2;
                if (savedProgress[`${worldId}-2`]) nextToPlay = 0; // Repeat first one if all done
                
                setSelectedWorld(worldId);
                setTimeout(() => {
                  const worldMissions = MISSIONS_BY_WORLD[worldId];
                  if (worldMissions) {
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
                    const finalTimeLimit = Math.round(worldMissions[nextToPlay].timeLimit * multiplier);
                    timer.reset(finalTimeLimit);
                    
                    transitionToScreen('material');
                  }
                }, 50);
              }}
              onBack={() => transitionToScreen('welcome')}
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
              onRetry={() => startMission(selectedMission)}
              onLobby={() => transitionToScreen('worldMap')}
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
