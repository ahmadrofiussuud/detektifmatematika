import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MISSIONS } from './data/missions';
import { Lobby } from './components/screens/Lobby';
import { MissionControl } from './components/screens/MissionControl';
import { Victory } from './components/screens/Victory';
import { GameOver } from './components/screens/GameOver';

export default function App() {
  // PERSISTENT STATES
  const [gameState, setGameState] = useState('lobby'); // lobby, playing, victory, gameover
  const [currentMissionIdx, setCurrentMissionIdx] = useState(0);
  const [unlockedLevels, setUnlockedLevels] = useState(1);
  const [playerXP, setPlayerXP] = useState(0);
  const [playerBadges, setPlayerBadges] = useState([]);
  
  // SESSION STATES
  const mission = MISSIONS[currentMissionIdx];
  const [timeLeft, setTimeLeft] = useState(mission.timeLimit);
  const [solvedNodes, setSolvedNodes] = useState([]);
  const [intelCodes, setIntelCodes] = useState(['?', '?', '?']);
  const [activeNode, setActiveNode] = useState(null);
  const [showEscape, setShowEscape] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [extractionCode, setExtractionCode] = useState(['', '', '']);

  // TIMER LOGIC
  useEffect(() => {
    let interval = null;
    if (gameState === 'playing' && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    } else if (timeLeft === 0 && gameState === 'playing') {
      setGameState('gameover');
    }
    return () => clearInterval(interval);
  }, [gameState, timeLeft]);

  // ACTIONS
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const startMission = (idx) => {
    setCurrentMissionIdx(idx);
    const selectedMission = MISSIONS[idx];
    setTimeLeft(selectedMission.timeLimit);
    setSolvedNodes([]);
    setIntelCodes(['?', '?', '?']);
    setExtractionCode(['', '', '']);
    setErrorMsg('');
    setGameState('playing');
  };

  const handleSolveNode = (e) => {
    e.preventDefault();
    if (inputValue.trim() === activeNode.answer) {
      setSolvedNodes([...solvedNodes, activeNode.id]);
      const newIntel = [...intelCodes];
      newIntel[activeNode.clueIndex] = activeNode.clueValue;
      setIntelCodes(newIntel);
      setActiveNode(null);
      setInputValue('');
      setErrorMsg('');
    } else {
      setErrorMsg('CRITICAL ERROR: ACCESS DENIED');
      setTimeout(() => setErrorMsg(''), 2000);
    }
  };

  const handleExtraction = (e) => {
    e.preventDefault();
    const code = extractionCode.join('').toUpperCase();
    if (code === mission.finalCode) {
      setPlayerXP(prev => prev + mission.xpReward);
      if (!playerBadges.includes(mission.badge)) {
        setPlayerBadges(prev => [...prev, mission.badge]);
      }
      if (unlockedLevels <= currentMissionIdx + 1) {
        setUnlockedLevels(currentMissionIdx + 2);
      }
      setGameState('victory');
      setShowEscape(false);
    } else {
      setErrorMsg('AUTH FAILURE: INVALID KEYCODE');
      setTimeout(() => setErrorMsg(''), 2000);
    }
  };

  const returnToLobby = () => setGameState('lobby');

  return (
    <div className="bg-black min-h-screen">
      <AnimatePresence mode="wait">
        {gameState === 'lobby' && (
          <motion.div 
            key="lobby"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
          >
            <Lobby 
              startMission={startMission} 
              unlockedLevels={unlockedLevels} 
              playerXP={playerXP} 
              playerBadges={playerBadges} 
            />
          </motion.div>
        )}

        {gameState === 'playing' && (
          <motion.div 
            key="playing"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5, type: 'spring', damping: 20 }}
          >
            <MissionControl 
              mission={mission}
              timeLeft={timeLeft}
              formatTime={formatTime}
              solvedNodes={solvedNodes}
              intelCodes={intelCodes}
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
              currentMissionIdx={currentMissionIdx}
            />
          </motion.div>
        )}

        {gameState === 'victory' && (
          <motion.div 
            key="victory"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Victory 
              mission={mission} 
              playerXP={playerXP} 
              nextMission={unlockedLevels > currentMissionIdx + 1 && currentMissionIdx < MISSIONS.length - 1 ? () => startMission(currentMissionIdx + 1) : null}
              lobby={returnToLobby} 
            />
          </motion.div>
        )}

        {gameState === 'gameover' && (
          <motion.div 
            key="gameover"
            initial={{ opacity: 0, filter: 'blur(10px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <GameOver retry={() => startMission(currentMissionIdx)} lobby={returnToLobby} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
