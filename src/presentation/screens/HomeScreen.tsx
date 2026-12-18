/**
 * Home Screen / Dashboard - QUIZMASTER
 * Phase 1: Product Foundation
 */

import React from 'react';
import { Play, Sparkles, Flame, Trophy, Award, Zap, ChevronRight, Globe, Landmark, Atom, Cpu, Calculator, BookOpen } from 'lucide-react';
import { UserProgress, Category } from '../../domain/models';
import { INITIAL_CATEGORIES } from '../../data/questionsData';

interface HomeScreenProps {
  progress: UserProgress;
  onStartGame: (categoryId?: string, isDaily?: boolean) => void;
  onNavigateTab: (tab: any) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ progress, onStartGame, onNavigateTab }) => {
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Globe': return Globe;
      case 'Landmark': return Landmark;
      case 'Atom': return Atom;
      case 'Trophy': return Trophy;
      case 'Cpu': return Cpu;
      case 'Calculator': return Calculator;
      case 'BookOpen': return BookOpen;
      default: return Sparkles;
    }
  };

  const xpPercentage = Math.min(100, Math.round((progress.currentXp / progress.nextLevelXp) * 100));

  return (
    <div className="pb-24 pt-6 px-4 max-w-md mx-auto space-y-6">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#1C2C49] to-[#101A30] border border-[#D6AD55]/40 flex items-center justify-center shadow-lg">
            <Sparkles className="w-6 h-6 text-[#D6AD55]" />
          </div>
          <div>
            <h1 className="text-base font-bold text-[#F4F2EC]">QUIZ<span className="text-[#D6AD55]">MASTER</span></h1>
            <p className="text-xs text-[#9AA6B8]">Olá, {progress.username}!</p>
          </div>
        </div>

        <button
          onClick={() => onNavigateTab('profile')}
          className="flex items-center space-x-1.5 bg-[#1C2C49]/80 border border-[#9AA6B8]/20 px-3 py-1.5 rounded-full text-xs text-[#F4F2EC] hover:border-[#D6AD55] transition-colors"
        >
          <Trophy className="w-3.5 h-3.5 text-[#D6AD55]" />
          <span className="font-semibold">Nível {progress.level}</span>
        </button>
      </div>

      {/* Level & XP Card */}
      <div className="bg-gradient-to-br from-[#1C2C49] to-[#101A30] border border-[#D6AD55]/30 rounded-2xl p-5 shadow-xl relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 opacity-10 pointer-events-none">
          <Award className="w-48 h-48 text-[#D6AD55]" />
        </div>
        
        <div className="flex justify-between items-start mb-3">
          <div>
            <span className="text-[11px] font-mono text-[#D6AD55] uppercase tracking-wider">Estatuto de Mestre</span>
            <h3 className="text-lg font-bold text-[#F4F2EC]">Mestre Sábio</h3>
          </div>
          <div className="flex items-center space-x-1 bg-[#101A30]/60 px-2.5 py-1 rounded-lg border border-[#D6AD55]/20">
            <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
            <span className="text-xs font-bold text-[#F4F2EC]">{progress.winStreak} Sequência</span>
          </div>
        </div>

        {/* XP Progress */}
        <div className="space-y-1.5 mt-4">
          <div className="flex justify-between text-xs">
            <span className="text-[#9AA6B8]">Progresso XP</span>
            <span className="font-mono text-[#F4F2EC]">{progress.currentXp} / {progress.nextLevelXp} XP</span>
          </div>
          <div className="w-full h-2 bg-[#101A30] rounded-full overflow-hidden border border-[#9AA6B8]/20">
            <div 
              className="h-full bg-gradient-to-r from-[#D6AD55] to-amber-300 rounded-full transition-all duration-500"
              style={{ width: `${xpPercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main Play CTA */}
      <button
        onClick={() => onStartGame()}
        className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#D6AD55] via-amber-400 to-[#C29842] text-[#101A30] font-extrabold text-base tracking-wide shadow-xl shadow-[#D6AD55]/20 flex items-center justify-between group hover:brightness-105 transition-all"
      >
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-[#101A30]/20 flex items-center justify-center">
            <Play className="w-5 h-5 fill-[#101A30] text-[#101A30]" />
          </div>
          <div className="text-left">
            <div className="tracking-tight">JOGAR AGORA</div>
            <div className="text-[11px] font-medium opacity-80">Desafio Rápido de Conhecimento</div>
          </div>
        </div>
        <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </button>

      {/* Daily Challenge Card */}
      <div 
        onClick={() => onStartGame(undefined, true)}
        className="bg-[#1C2C49]/60 border border-[#D6AD55]/40 rounded-2xl p-4 flex items-center justify-between cursor-pointer hover:border-[#D6AD55] transition-all group"
      >
        <div className="flex items-center space-x-3.5">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#D6AD55]/20 to-amber-600/10 border border-[#D6AD55]/30 flex items-center justify-center text-[#D6AD55]">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h4 className="text-sm font-bold text-[#F4F2EC]">Desafio Diário</h4>
              <span className="text-[10px] bg-[#D6AD55]/20 text-[#D6AD55] px-2 py-0.5 rounded-full font-mono">+150 XP</span>
            </div>
            <p className="text-xs text-[#9AA6B8] mt-0.5">Capital Oculta • 5 Perguntas Relâmpago</p>
          </div>
        </div>
        <ChevronRight className="w-5 h-5 text-[#9AA6B8] group-hover:text-[#D6AD55] transition-colors" />
      </div>

      {/* Featured Categories */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#F4F2EC] tracking-wide">Categorias em Destaque</h3>
          <button 
            onClick={() => onNavigateTab('play')}
            className="text-xs text-[#D6AD55] hover:underline"
          >
            Ver todas
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {INITIAL_CATEGORIES.slice(0, 4).map((cat) => {
            const CatIcon = getCategoryIcon(cat.iconName);
            return (
              <div
                key={cat.id}
                onClick={() => onStartGame(cat.id)}
                className="bg-[#1C2C49]/40 border border-[#9AA6B8]/15 hover:border-[#D6AD55]/50 rounded-2xl p-4 cursor-pointer transition-all group flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#101A30] border border-[#9AA6B8]/20 flex items-center justify-center text-[#D6AD55] group-hover:scale-105 transition-transform">
                    <CatIcon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono text-[#9AA6B8] bg-[#101A30] px-2 py-0.5 rounded-md">
                    {cat.questionCount}q
                  </span>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#F4F2EC] group-hover:text-[#D6AD55] transition-colors">{cat.name}</h4>
                  <p className="text-[11px] text-[#9AA6B8] line-clamp-1 mt-0.5">{cat.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Summarized Stats */}
      <div className="bg-[#1C2C49]/30 border border-[#9AA6B8]/15 rounded-2xl p-4 grid grid-cols-3 gap-2 text-center">
        <div>
          <div className="text-lg font-extrabold text-[#D6AD55] font-mono">{progress.totalGamesPlayed}</div>
          <div className="text-[11px] text-[#9AA6B8] mt-0.5">Partidas</div>
        </div>
        <div className="border-x border-[#9AA6B8]/15">
          <div className="text-lg font-extrabold text-[#F4F2EC] font-mono">{progress.accuracyRate}%</div>
          <div className="text-[11px] text-[#9AA6B8] mt-0.5">Precisão</div>
        </div>
        <div>
          <div className="text-lg font-extrabold text-[#D6AD55] font-mono">{progress.bestStreak}</div>
          <div className="text-[11px] text-[#9AA6B8] mt-0.5">Recorde</div>
        </div>
      </div>
    </div>
  );
};
