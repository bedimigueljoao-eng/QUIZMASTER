/**
 * Quiz Result Screen - QUIZMASTER
 * Phase 1: Product Foundation
 */

import React from 'react';
import { Trophy, Award, Sparkles, ArrowRight, RotateCcw, Home } from 'lucide-react';
import { QuizResult } from '../../domain/models';

interface QuizResultScreenProps {
  result: QuizResult;
  onHome: () => void;
  onPlayAgain: () => void;
}

export const QuizResultScreen: React.FC<QuizResultScreenProps> = ({ result, onHome, onPlayAgain }) => {
  const isExcellent = result.accuracyPercentage >= 80;

  return (
    <div className="fixed inset-0 bg-[#101A30] z-50 flex flex-col justify-between px-6 py-10 max-w-md mx-auto overflow-y-auto">
      {/* Top Header */}
      <div className="text-center pt-2">
        <span className="text-xs font-mono text-[#D6AD55] uppercase tracking-widest">Partida Concluída</span>
        <h1 className="text-2xl font-bold text-[#F4F2EC] mt-1">
          {isExcellent ? 'Vitória Magistral!' : 'Bom Desempenho!'}
        </h1>
        <p className="text-xs text-[#9AA6B8] mt-1">O seu conhecimento foi registado no sistema local e XP atribuído.</p>
      </div>

      {/* Center Trophy & Stats Card */}
      <div className="my-auto py-4 space-y-6">
        <div className="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-br from-[#1C2C49] to-[#101A30] border-2 border-[#D6AD55] flex items-center justify-center shadow-2xl shadow-[#D6AD55]/20 relative">
          <Trophy className="w-12 h-12 text-[#D6AD55]" />
          <div className="absolute -bottom-2 bg-[#D6AD55] text-[#101A30] text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full shadow">
            +{result.xpEarned} XP
          </div>
        </div>

        {/* Stats Grid */}
        <div className="bg-[#1C2C49]/60 border border-[#D6AD55]/30 rounded-2xl p-5 grid grid-cols-2 gap-4 text-center">
          <div className="bg-[#101A30]/50 p-3 rounded-xl border border-[#9AA6B8]/10">
            <span className="text-xs text-[#9AA6B8]">Acertos</span>
            <div className="text-xl font-extrabold text-[#F4F2EC] font-mono mt-0.5">
              {result.correctAnswers} / {result.totalQuestions}
            </div>
          </div>
          <div className="bg-[#101A30]/50 p-3 rounded-xl border border-[#9AA6B8]/10">
            <span className="text-xs text-[#9AA6B8]">Precisão</span>
            <div className="text-xl font-extrabold text-[#D6AD55] font-mono mt-0.5">
              {result.accuracyPercentage}%
            </div>
          </div>
          <div className="bg-[#101A30]/50 p-3 rounded-xl border border-[#9AA6B8]/10">
            <span className="text-xs text-[#9AA6B8]">Pontuação</span>
            <div className="text-xl font-extrabold text-[#F4F2EC] font-mono mt-0.5">
              {result.scoreEarned} pts
            </div>
          </div>
          <div className="bg-[#101A30]/50 p-3 rounded-xl border border-[#9AA6B8]/10">
            <span className="text-xs text-[#9AA6B8]">Tempo</span>
            <div className="text-xl font-extrabold text-[#D6AD55] font-mono mt-0.5">
              {result.timeTakenSeconds}s
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="space-y-3">
        <button
          onClick={onPlayAgain}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#D6AD55] to-[#C29842] text-[#101A30] font-bold text-sm tracking-wide shadow-lg shadow-[#D6AD55]/20 flex items-center justify-center space-x-2 hover:opacity-95 transition-all"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Jogar Novamente</span>
        </button>

        <button
          onClick={onHome}
          className="w-full py-4 rounded-2xl bg-[#1C2C49] border border-[#9AA6B8]/20 text-[#F4F2EC] font-bold text-sm tracking-wide flex items-center justify-center space-x-2 hover:border-[#D6AD55] transition-all"
        >
          <Home className="w-4 h-4 text-[#9AA6B8]" />
          <span>Voltar ao Início</span>
        </button>
      </div>
    </div>
  );
};
