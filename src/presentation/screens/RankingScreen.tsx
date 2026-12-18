/**
 * Ranking Screen - QUIZMASTER
 * Phase 1: Product Foundation
 */

import React from 'react';
import { Trophy, Award, Medal, Crown, Shield } from 'lucide-react';
import { UserProgress } from '../../domain/models';

interface RankingScreenProps {
  progress: UserProgress;
}

export const RankingScreen: React.FC<RankingScreenProps> = ({ progress }) => {
  const rankingList = [
    { rank: 1, name: 'Beatriz Costa', level: 14, xp: 12450, badge: 'Lenda do Saber' },
    { rank: 2, name: 'Gonçalo Silva', level: 12, xp: 10890, badge: 'Mestre Supremo' },
    { rank: 3, name: 'Inês Martins', level: 10, xp: 9200, badge: 'Sábio Emérito' },
    { rank: 4, name: progress.username, level: progress.level, xp: progress.currentXp, badge: 'Mestre Sábio', isUser: true },
    { rank: 5, name: 'Tomás Ribeiro', level: 3, xp: 1450, badge: 'Estudioso' },
    { rank: 6, name: 'Mariana Santos', level: 2, xp: 980, badge: 'Aprendiz' },
  ];

  return (
    <div className="pb-24 pt-6 px-4 max-w-md mx-auto space-y-6">
      {/* Header */}
      <div>
        <span className="text-[11px] font-mono text-[#D6AD55] uppercase tracking-wider">Comunidade Global</span>
        <h1 className="text-xl font-bold text-[#F4F2EC] mt-0.5">Ranking de Mestres</h1>
        <p className="text-xs text-[#9AA6B8] mt-1">Compete com os melhores cérebros do Quizmaster e alcança o topo da tabela.</p>
      </div>

      {/* Top 3 Podium Cards */}
      <div className="grid grid-cols-3 gap-3 pt-2">
        {/* 2nd Place */}
        <div className="bg-[#1C2C49]/40 border border-[#9AA6B8]/20 rounded-2xl p-3 flex flex-col items-center text-center relative mt-4">
          <div className="absolute -top-3 w-6 h-6 rounded-full bg-slate-300 text-[#101A30] font-bold text-xs flex items-center shadow">
            2
          </div>
          <div className="w-11 h-11 rounded-full bg-slate-800 border border-slate-400/40 flex items-center justify-center text-slate-300 font-bold mb-2">
            BS
          </div>
          <h4 className="text-xs font-bold text-[#F4F2EC] truncate w-full">Beatriz S.</h4>
          <span className="text-[10px] font-mono text-[#D6AD55] mt-0.5">12.450 XP</span>
        </div>

        {/* 1st Place */}
        <div className="bg-gradient-to-b from-[#D6AD55]/20 to-[#1C2C49]/60 border-2 border-[#D6AD55] rounded-2xl p-3 flex flex-col items-center text-center relative shadow-xl">
          <div className="absolute -top-3 w-7 h-7 rounded-full bg-[#D6AD55] text-[#101A30] font-extrabold text-xs flex items-center shadow">
            <Crown className="w-4 h-4" />
          </div>
          <div className="w-12 h-12 rounded-full bg-[#101A30] border-2 border-[#D6AD55] flex items-center justify-center text-[#D6AD55] font-bold mb-2">
            BC
          </div>
          <h4 className="text-xs font-extrabold text-[#F4F2EC] truncate w-full">Beatriz C.</h4>
          <span className="text-[10px] font-mono text-[#D6AD55] font-bold mt-0.5">14.250 XP</span>
        </div>

        {/* 3rd Place */}
        <div className="bg-[#1C2C49]/40 border border-[#9AA6B8]/20 rounded-2xl p-3 flex flex-col items-center text-center relative mt-4">
          <div className="absolute -top-3 w-6 h-6 rounded-full bg-amber-700 text-[#F4F2EC] font-bold text-xs flex items-center shadow">
            3
          </div>
          <div className="w-11 h-11 rounded-full bg-slate-800 border border-amber-600/40 flex items-center justify-center text-amber-500 font-bold mb-2">
            IM
          </div>
          <h4 className="text-xs font-bold text-[#F4F2EC] truncate w-full">Inês M.</h4>
          <span className="text-[10px] font-mono text-[#D6AD55] mt-0.5">9.200 XP</span>
        </div>
      </div>

      {/* Leaderboard List */}
      <div className="bg-[#1C2C49]/40 border border-[#9AA6B8]/15 rounded-2xl overflow-hidden divide-y divide-[#9AA6B8]/10">
        {rankingList.map((item) => (
          <div
            key={item.rank}
            className={`flex items-center justify-between p-4 transition-colors ${
              item.isUser ? 'bg-[#D6AD55]/10 border-l-4 border-l-[#D6AD55]' : 'hover:bg-[#1C2C49]/60'
            }`}
          >
            <div className="flex items-center space-x-3.5">
              <span className={`w-6 text-center text-xs font-mono font-bold ${item.rank <= 3 ? 'text-[#D6AD55]' : 'text-[#9AA6B8]'}`}>
                #{item.rank}
              </span>
              <div className="w-10 h-10 rounded-xl bg-[#101A30] border border-[#9AA6B8]/20 flex items-center justify-center text-xs font-bold text-[#D6AD55]">
                {item.name.substring(0, 2).toUpperCase()}
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h4 className="text-xs font-bold text-[#F4F2EC]">{item.name}</h4>
                  {item.isUser && (
                    <span className="text-[9px] bg-[#D6AD55] text-[#101A30] font-bold px-1.5 py-0.5 rounded">Você</span>
                  )}
                </div>
                <p className="text-[11px] text-[#9AA6B8]">Nível {item.level} • {item.badge}</p>
              </div>
            </div>

            <div className="text-right">
              <span className="text-xs font-mono font-bold text-[#D6AD55]">{item.xp} XP</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
