import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useGame } from './hooks/useGame.js';
import StartScreen from './components/StartScreen.jsx';
import GameScreen from './components/GameScreen.jsx';
import EndingScreen from './components/EndingScreen.jsx';

export default function App() {
  const game = useGame();

  return (
    <div className="min-h-screen bg-idol-bg text-gray-100">
      <AnimatePresence mode="wait">
        {game.gameState === 'START' && (
          <motion.div
            key="start"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <StartScreen onStart={game.startGame} />
          </motion.div>
        )}

        {game.gameState === 'PLAYING' && (
          <motion.div
            key="playing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <GameScreen
              turn={game.turn}
              stats={game.stats}
              tags={game.tags}
              currentEvent={game.currentEvent}
              onOptionClick={game.handleOptionClick}
              toast={game.toast}
            />
          </motion.div>
        )}

        {game.gameState === 'ENDING' && (
          <motion.div
            key="ending"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <EndingScreen ending={game.getEnding()} onRestart={game.startGame} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
