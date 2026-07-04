/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  HelpCircle, 
  HelpCircle as QuestionIcon,
  Play, 
  RefreshCw, 
  LockKeyhole,
  Compass
} from 'lucide-react';
import { GamePhase, VoteData } from './types';
import BriefingScreen from './components/BriefingScreen';
import InvestigationScreen from './components/InvestigationScreen';
import VoteScreen from './components/VoteScreen';
import RevealScreen from './components/RevealScreen';
import DebriefScreen from './components/DebriefScreen';

// SAFE PERSISTENCE ADAPTER WITH IFRAME SAFETY FALLBACK (FR11)
const STORAGE_PREFIX = 'sinofa_mystery_';

const safeStorage = {
  getItem: (key: string): string | null => {
    try {
      return localStorage.getItem(STORAGE_PREFIX + key);
    } catch (e) {
      // restricted sandbox or disabled storage fallback
      return null;
    }
  },
  setItem: (key: string, value: string): void => {
    try {
      localStorage.setItem(STORAGE_PREFIX + key, value);
    } catch (e) {
      // silent fail-safe in iframe sandbox
    }
  },
  removeItem: (key: string): void => {
    try {
      localStorage.removeItem(STORAGE_PREFIX + key);
    } catch (e) {
      // silent fail-safe
    }
  },
  clear: (): void => {
    try {
      const keysToRemove: string[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith(STORAGE_PREFIX)) {
          keysToRemove.push(key);
        }
      }
      keysToRemove.forEach(k => localStorage.removeItem(k));
    } catch (e) {
      // silent fail-safe
    }
  }
};

export default function App() {
  // STATE DEFINITIONS with storage initializer fallbacks
  const [phase, setPhase] = useState<GamePhase>(() => {
    const saved = safeStorage.getItem('phase');
    return (saved as GamePhase) || GamePhase.LANDING;
  });

  const [remainingTime, setRemainingTime] = useState<number>(() => {
    const saved = safeStorage.getItem('remainingTime');
    return saved ? parseInt(saved, 10) : 1200; // 20 minutes default (1200 seconds)
  });

  const [isLockedDocUnlocked, setLockedDocUnlocked] = useState<boolean>(() => {
    const saved = safeStorage.getItem('isLockedDocUnlocked');
    return saved === 'true';
  });

  const [userVote, setUserVote] = useState<VoteData | null>(() => {
    const saved = safeStorage.getItem('userVote');
    return saved ? JSON.parse(saved) : null;
  });

  const [isVoteSubmitted, setIsVoteSubmitted] = useState<boolean>(() => {
    const saved = safeStorage.getItem('isVoteSubmitted');
    return saved === 'true';
  });

  // PERSISTENCE EFFECTS
  useEffect(() => {
    safeStorage.setItem('phase', phase);
  }, [phase]);

  useEffect(() => {
    safeStorage.setItem('remainingTime', remainingTime.toString());
  }, [remainingTime]);

  useEffect(() => {
    safeStorage.setItem('isLockedDocUnlocked', isLockedDocUnlocked.toString());
  }, [isLockedDocUnlocked]);

  useEffect(() => {
    if (userVote) {
      safeStorage.setItem('userVote', JSON.stringify(userVote));
    } else {
      safeStorage.removeItem('userVote');
    }
  }, [userVote]);

  useEffect(() => {
    safeStorage.setItem('isVoteSubmitted', isVoteSubmitted.toString());
  }, [isVoteSubmitted]);

  // TIMER EFFECT: Only runs during S3 Investigation phase (FR3)
  useEffect(() => {
    let intervalId: NodeJS.Timeout | null = null;
    
    if (phase === GamePhase.INVESTIGATION && remainingTime > 0) {
      intervalId = setInterval(() => {
        setRemainingTime((prev) => {
          const nextVal = prev - 1;
          return nextVal > 0 ? nextVal : 0;
        });
      }, 1000);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [phase, remainingTime]);

  // ACTION HANDLERS
  const startBriefing = () => {
    setPhase(GamePhase.BRIEFING);
  };

  const startInvestigation = () => {
    setPhase(GamePhase.INVESTIGATION);
  };

  const goToVote = () => {
    setPhase(GamePhase.VOTE);
  };

  const handleSubmitVote = (vote: VoteData) => {
    setUserVote(vote);
    setIsVoteSubmitted(true);
  };

  const advanceToReveal = () => {
    setPhase(GamePhase.REVEAL);
  };

  const advanceToDebrief = () => {
    setPhase(GamePhase.DEBRIEF);
  };

  const handleRestartGame = () => {
    // Clear storage cache and reset defaults (FR10)
    safeStorage.clear();
    setPhase(GamePhase.LANDING);
    setRemainingTime(1200);
    setLockedDocUnlocked(false);
    setUserVote(null);
    setIsVoteSubmitted(false);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#e0e0e0] font-sans flex flex-col justify-between">
      
      {/* BACKGROUND DECORATIVE GLOWS (No visual telemetry, purely abstract ambient layout) */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-[#a38cf4] rounded-full filter blur-[120px] opacity-10"></div>
        <div className="absolute -bottom-[20%] -right-[10%] w-[50%] h-[50%] bg-[#6366f1] rounded-full filter blur-[120px] opacity-10"></div>
      </div>

      {/* DYNAMIC SCREEN ROUTER */}
      <main className="flex-grow relative z-10">
        <AnimatePresence mode="wait">
          
          {/* S1: LANDING SCREEN */}
          {phase === GamePhase.LANDING && (
            <motion.div
              key="landing"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="min-h-[85vh] flex flex-col items-center justify-center text-center px-4 max-w-2xl mx-auto space-y-8"
            >
              {/* Gold Abstract Badge */}
              <div className="flex justify-center">
                <div className="p-4 bg-primary-light border-2 border-accent/40 rounded-full shadow-lg relative">
                  <LockKeyhole className="w-12 h-12 text-accent" />
                  <div className="absolute inset-0 rounded-full border border-accent animate-ping opacity-30"></div>
                </div>
              </div>

              {/* Title & Slogan */}
              <div className="space-y-3">
                <span className="text-xs font-mono uppercase tracking-widest text-accent">
                  HỒ SƠ ĐIỀU TRA SỐ HÓA • VỤ ÁN CHUYÊN ĐỀ
                </span>
                <h1 className="text-4xl md:text-6xl font-serif font-extrabold text-[#f2ede3] tracking-tight leading-none">
                  Vụ án cuối tuần <br />
                  <span className="text-accent font-serif font-bold italic">tại Villa Sinofa</span>
                </h1>
                <p className="text-sm md:text-base text-text-muted max-w-lg mx-auto font-serif leading-relaxed italic">
                  "Một đêm tiệc. Một chai whisky. Bảy nghi phạm. Dữ liệu biết sự thật."
                </p>
              </div>

              {/* Action Button */}
              <div className="pt-4">
                <button
                  onClick={startBriefing}
                  className="group flex items-center gap-2.5 bg-accent text-primary font-serif font-bold px-8 py-4 rounded-xl text-sm md:text-base tracking-wide hover:bg-[#bfaeff] hover:shadow-2xl hover:shadow-accent/20 transition-all duration-300 active:scale-95 cursor-pointer shadow-lg"
                >
                  <Play className="w-4 h-4 fill-primary" /> Bắt đầu cuộc điều tra &rarr;
                </button>
              </div>

              {/* Footnote */}
              <p className="text-[10px] text-text-muted font-mono uppercase tracking-wider">
                Phiên bản playtest v6.0 • Knowledge Exchange Data Literacy
              </p>
            </motion.div>
          )}

          {/* S2: BRIEFING SCREEN */}
          {phase === GamePhase.BRIEFING && (
            <motion.div
              key="briefing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <BriefingScreen onStartInvestigation={startInvestigation} />
            </motion.div>
          )}

          {/* S3: INVESTIGATION SCREEN */}
          {phase === GamePhase.INVESTIGATION && (
            <motion.div
              key="investigation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <InvestigationScreen
                remainingTime={remainingTime}
                isLockedDocUnlocked={isLockedDocUnlocked}
                setLockedDocUnlocked={setLockedDocUnlocked}
                onGoToVote={goToVote}
              />
            </motion.div>
          )}

          {/* S4: VOTE SCREEN */}
          {phase === GamePhase.VOTE && (
            <motion.div
              key="vote"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <VoteScreen
                onSubmitVote={handleSubmitVote}
                isVoteSubmitted={isVoteSubmitted}
                userVote={userVote}
                onAdvanceToReveal={advanceToReveal}
              />
            </motion.div>
          )}

          {/* S5: REVEAL SCREEN */}
          {phase === GamePhase.REVEAL && (
            <motion.div
              key="reveal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <RevealScreen
                userVote={userVote}
                onAdvanceToDebrief={advanceToDebrief}
              />
            </motion.div>
          )}

          {/* S6: DEBRIEF SCREEN */}
          {phase === GamePhase.DEBRIEF && (
            <motion.div
              key="debrief"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <DebriefScreen onRestartGame={handleRestartGame} />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* FOOTER AREA */}
      <footer className="relative z-10 border-t border-primary-lighter py-4 text-center text-[10px] text-text-muted font-mono tracking-wider bg-[#080808]">
        VỤ ÁN CUỐI TUẦN TẠI VILLA SINOFA © 2026 • KNOWLEDGE EXCHANGE SERIES
      </footer>
    </div>
  );
}
