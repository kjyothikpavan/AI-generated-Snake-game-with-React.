import React, { useState } from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { Gamepad2, Music, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [globalScore, setGlobalScore] = useState(0);

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4 relative overflow-hidden font-pixel">
      {/* Background Decorative Elements */}
      <div className="static-noise" />
      <div className="crt-overlay" />
      
      {/* Header */}
      <motion.header 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="mb-8 text-center z-10"
      >
        <div className="flex flex-col items-center justify-center gap-3 mb-4">
          <Zap className="text-glitch-yellow w-12 h-12 animate-pulse" />
          <h1 className="text-4xl font-black tracking-tighter glitch-tear text-white" data-text="NEURAL_LINK_v2.0">
            NEURAL_LINK_v2.0
          </h1>
        </div>
        <p className="text-glitch-magenta text-[8px] tracking-[0.4em] uppercase">
          [ STATUS: UNSTABLE // CONNECTION: ENCRYPTED ]
        </p>
      </motion.header>

      <main className="flex flex-col lg:flex-row items-center justify-center gap-12 z-10 w-full max-w-6xl">
        {/* Left Panel: Info/Stats */}
        <motion.div 
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="hidden xl:flex flex-col gap-6 w-64"
        >
          <div className="p-4 pixel-border bg-black space-y-4">
            <div className="flex items-center gap-2 text-glitch-cyan">
              <Gamepad2 size={18} />
              <span className="text-[10px] font-bold uppercase tracking-wider">CMD_INPUT</span>
            </div>
            <div className="space-y-2 text-[8px] text-glitch-magenta">
              <div className="flex justify-between border-b border-glitch-magenta/30 pb-1">
                <span>V_NAV</span>
                <span className="text-white">ARROWS</span>
              </div>
              <div className="flex justify-between border-b border-glitch-magenta/30 pb-1">
                <span>HALT</span>
                <span className="text-white">SPACE</span>
              </div>
              <div className="flex justify-between border-b border-glitch-magenta/30 pb-1">
                <span>REBOOT</span>
                <span className="text-white">ENTER</span>
              </div>
            </div>
          </div>

          <div className="p-4 pixel-border bg-black space-y-4">
            <div className="flex items-center gap-2 text-glitch-magenta">
              <Music size={18} />
              <span className="text-[10px] font-bold uppercase tracking-wider">SYSTEM_LOG</span>
            </div>
            <div className="text-[8px] text-glitch-cyan/60 space-y-1">
              <p className="text-glitch-yellow/70">{`> KERNEL_INIT_SUCCESS`}</p>
              <p className="text-glitch-cyan/70">{`> SNAKE_CORE_LOADED`}</p>
              <p>{`> AWAITING_USER_INPUT`}</p>
              {globalScore > 0 && <p className="text-glitch-magenta/70">{`> DATA_HARVESTED: ${globalScore}`}</p>}
            </div>
          </div>
        </motion.div>

        {/* Center: Snake Game */}
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex-shrink-0"
        >
          <SnakeGame onScoreChange={setGlobalScore} />
        </motion.div>

        {/* Right Panel: Music Player */}
        <motion.div 
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="w-full max-w-md lg:w-auto"
        >
          <MusicPlayer />
          
          {/* Mobile Controls Info */}
          <div className="mt-6 xl:hidden grid grid-cols-2 gap-4">
             <div className="p-3 pixel-border bg-black text-[8px]">
                <span className="block text-glitch-magenta mb-1">CMD_INPUT</span>
                <span className="text-glitch-cyan">ARROWS / SPACE</span>
             </div>
             <div className="p-3 pixel-border bg-black text-[8px]">
                <span className="block text-glitch-magenta mb-1">SYS_STATE</span>
                <span className="text-glitch-yellow">UNSTABLE</span>
             </div>
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="mt-12 text-glitch-magenta/40 text-[8px] uppercase tracking-[0.5em] z-10">
        [ (C) 2026 // VOID_TECH_INDUSTRIES // NO_SURRENDER ]
      </footer>
    </div>
  );
}
