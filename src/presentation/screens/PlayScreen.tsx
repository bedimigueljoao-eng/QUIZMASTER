/**
 * Play Screen / Category Selector - QUIZMASTER
 * Phase 1: Product Foundation
 */

import React from 'react';
import { Play, Globe, Landmark, Atom, Trophy, Cpu, Calculator, BookOpen, Sparkles, Zap, Shield } from 'lucide-react';
import { INITIAL_CATEGORIES } from '../../data/questionsData';

interface PlayScreenProps {
  onStartGame: (categoryId?: string, isDaily?: boolean) => void;
}

export const PlayScreen: React.FC<PlayScreenProps> = ({ onStartGame }) => {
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

  return (
    <div className="pb-24 pt-6 px-4 max-w-md mx-auto space-y-6">
      {/* Header */}
      <div>
        <span className="text-[11px] font-mono text-[#D6AD55] uppercase tracking-wider">Modos de Jogo</span>
        <h1 className="text-xl font-bold text-[#F4F2EC] mt-0.5">Escolha o seu Desafio</h1>
        <p className="text-xs text-[#9AA6B8] mt-1">Selecione uma categoria específica ou jogue uma partida mista de cultura geral.</p>
      </div>

      {/* Quick Play Banner */}
      <div 
        onClick={() => onStartGame()}
        className="bg-gradient-to-br from-[#1C2C49] to-[#101A30] border border-[#D6AD55]/40 rounded-2xl p-5 shadow-xl cursor-pointer hover:border-[#D6AD55] transition-all group relative overflow-hidden"
      >
        <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-15">
          <Play className="w-28 h-28 text-[#D6AD55]" />
        </div>
        <div className="relative z-10">
          <div className="inline-flex items-center space-x-1.5 bg-[#D6AD55]/15 text-[#D6AD55] px-2.5 py-1 rounded-full text-xs font-medium mb-3">
            <Zap className="w-3.5 h-3.5" />
            <span>Partida Rápida Mista</span>
          </div>
          <h3 className="text-lg font-bold text-[#F4F2EC] group-hover:text-[#D6AD55] transition-colors">Modo Clássico</h3>
          <p className="text-xs text-[#9AA6B8] mt-1">Perguntas variadas de todas as categorias para testar o seu conhecimento global.</p>
          <div className="mt-4 flex items-center space-x-2 text-xs font-semibold text-[#D6AD55]">
            <span>Iniciar Partida</span>
            <Play className="w-3.5 h-3.5 fill-[#D6AD55]" />
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-[#F4F2EC] tracking-wide">Categorias Especializadas</h3>

        <div className="grid grid-cols-2 gap-3">
          {INITIAL_CATEGORIES.map((cat) => {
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
                  <p className="text-[11px] text-[#9AA6B8] line-clamp-2 mt-0.5">{cat.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Fair Play Notice */}
      <div className="bg-[#1C2C49]/20 border border-[#9AA6B8]/10 rounded-xl p-3 flex items-start space-x-3">
        <Shield className="w-4 h-4 text-[#D6AD55] shrink-0 mt-0.5" />
        <p className="text-[11px] text-[#9AA6B8] leading-relaxed">
          Todas as perguntas possuem explicações educativas verificadas. Jogue offline a qualquer momento com sincronização opcional via Supabase.
        </p>
      </div>
    </div>
  );
};
