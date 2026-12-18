/**
 * Daily Challenge Screen - QUIZMASTER
 * Phase 1: Product Foundation
 */

import React from 'react';
import { Calendar as CalendarIcon, Zap, Flame, Award, CheckCircle2, ArrowRight } from 'lucide-react';
import { UserProgress } from '../../domain/models';

interface DailyScreenProps {
  progress: UserProgress;
  onStartDaily: () => void;
}

export const DailyScreen: React.FC<DailyScreenProps> = ({ progress, onStartDaily }) => {
  const days = [
    { day: 'Seg', date: '14', completed: true },
    { day: 'Ter', date: '15', completed: true },
    { day: 'Qua', date: '16', completed: true },
    { day: 'Qui', date: '17', completed: progress.dailyChallengeCompletedToday },
    { day: 'Sex', date: '18', completed: false, today: !progress.dailyChallengeCompletedToday },
    { day: 'Sáb', date: '19', completed: false },
    { day: 'Dom', date: '20', completed: false },
  ];

  return (
    <div className="pb-24 pt-6 px-4 max-w-md mx-auto space-y-6">
      {/* Header */}
      <div>
        <span className="text-[11px] font-mono text-[#D6AD55] uppercase tracking-wider">Compromisso Diário</span>
        <h1 className="text-xl font-bold text-[#F4F2EC] mt-0.5">Desafio & Sequência</h1>
        <p className="text-xs text-[#9AA6B8] mt-1">Mantenha a sua sequência ativa todos os dias para acumular bónus de XP extraordinários.</p>
      </div>

      {/* Streak Status Card */}
      <div className="bg-gradient-to-br from-[#1C2C49] to-[#101A30] border border-[#D6AD55]/40 rounded-2xl p-5 shadow-xl flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-14 h-14 rounded-2xl bg-[#D6AD55]/15 border border-[#D6AD55]/30 flex items-center justify-center text-[#D6AD55]">
            <Flame className="w-8 h-8 fill-amber-500 text-amber-500" />
          </div>
          <div>
            <div className="text-2xl font-extrabold text-[#F4F2EC] font-mono">{progress.winStreak} Dias</div>
            <div className="text-xs text-[#9AA6B8] mt-0.5">Sequência Atual de Vitórias</div>
          </div>
        </div>
        <div className="text-right">
          <span className="text-[10px] font-mono bg-[#101A30] text-[#D6AD55] px-2.5 py-1 rounded-lg border border-[#D6AD55]/20">
            Recorde: {progress.bestStreak}
          </span>
        </div>
      </div>

      {/* Week Calendar */}
      <div className="bg-[#1C2C49]/40 border border-[#9AA6B8]/15 rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-[#F4F2EC] tracking-wider uppercase">Calendário da Semana</h3>
          <CalendarIcon className="w-4 h-4 text-[#D6AD55]" />
        </div>

        <div className="grid grid-cols-7 gap-2 pt-1">
          {days.map((d, i) => (
            <div
              key={i}
              className={`flex flex-col items-center justify-center py-3 rounded-xl border ${
                d.completed
                  ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-300'
                  : d.today
                  ? 'bg-[#1C2C49] border-[#D6AD55] text-[#D6AD55]'
                  : 'bg-[#101A30]/50 border-[#9AA6B8]/10 text-[#9AA6B8]'
              }`}
            >
              <span className="text-[10px] font-mono uppercase">{d.day}</span>
              <span className="text-sm font-bold my-1 font-mono">{d.date}</span>
              {d.completed ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <div className="w-1.5 h-1.5 rounded-full bg-current opacity-40 mt-1" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Today's Special Challenge Card */}
      <div className="bg-[#1C2C49]/60 border border-[#D6AD55]/40 rounded-2xl p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Zap className="w-5 h-5 text-[#D6AD55]" />
            <h3 className="text-sm font-bold text-[#F4F2EC]">Missão Diária de Hoje</h3>
          </div>
          <span className="text-xs font-mono text-[#D6AD55] bg-[#D6AD55]/15 px-2.5 py-0.5 rounded-full">
            +150 XP Bónus
          </span>
        </div>

        <p className="text-xs text-[#9AA6B8] leading-relaxed">
          Responda a 5 perguntas cronometradas de conhecimentos gerais e geografia mundial para validar o seu estatuto diário.
        </p>

        <button
          onClick={onStartDaily}
          className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#D6AD55] to-[#C29842] text-[#101A30] font-bold text-xs tracking-wide shadow-lg shadow-[#D6AD55]/20 flex items-center justify-center space-x-2 hover:opacity-95 transition-all"
        >
          <span>{progress.dailyChallengeCompletedToday ? 'Repetir Desafio Diário' : 'Jogar Desafio Diário'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
