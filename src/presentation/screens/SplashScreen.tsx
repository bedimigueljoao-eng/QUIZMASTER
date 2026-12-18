/**
 * Splash Screen - QUIZMASTER
 * Phase 1: Product Foundation
 */

import React, { useEffect } from 'react';
import { Sparkles } from 'lucide-react';

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 2200);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 bg-[#101A30] flex flex-col items-center justify-center z-50 px-6">
      <div className="flex flex-col items-center animate-fade-in text-center">
        {/* Logo Mark */}
        <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-[#1C2C49] to-[#101A30] border-2 border-[#D6AD55]/40 flex items-center justify-center shadow-2xl shadow-[#D6AD55]/10 mb-6 relative group">
          <div className="absolute inset-0 rounded-3xl bg-[#D6AD55]/5 animate-pulse"></div>
          <Sparkles className="w-12 h-12 text-[#D6AD55]" />
        </div>

        {/* Title */}
        <h1 className="text-3xl font-extrabold tracking-widest text-[#F4F2EC] mb-2 font-sans">
          QUIZ<span className="text-[#D6AD55]">MASTER</span>
        </h1>

        {/* Slogan */}
        <p className="text-sm font-medium tracking-[0.2em] text-[#9AA6B8] uppercase">
          Think. Challenge. Conquer.
        </p>

        {/* Loading Bar */}
        <div className="w-36 h-1 bg-[#1C2C49] rounded-full mt-10 overflow-hidden">
          <div className="h-full bg-[#D6AD55] animate-[shimmer_1.5s_infinite]"></div>
        </div>
      </div>

      <div className="absolute bottom-10 text-xs text-[#9AA6B8]/60 font-mono tracking-wider">
        ANDROID NATIVE ARCHITECTURE • CLIAN v1.0
      </div>
    </div>
  );
};
