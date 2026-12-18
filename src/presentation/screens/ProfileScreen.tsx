/**
 * Profile Screen - QUIZMASTER
 * Phase 1: Product Foundation
 */

import React, { useState } from 'react';
import { Trophy, Award, Flame, Globe, Sparkles, CheckCircle2, Shield, Settings as SettingsIcon, Edit3, Check } from 'lucide-react';
import { UserProgress, QuizResult } from '../../domain/models';
import { INITIAL_ACHIEVEMENTS } from '../../data/questionsData';
import { loadQuizHistory, saveUserProgress } from '../../domain/gameEngine';

interface ProfileScreenProps {
  progress: UserProgress;
  onOpenSettings: () => void;
  onUpdateProgress: (updated: UserProgress) => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ progress, onOpenSettings, onUpdateProgress }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [username, setUsername] = useState(progress.username);
  const history: QuizResult[] = loadQuizHistory();

  const handleSaveUsername = () => {
    if (!username.trim()) return;
    const updated = { ...progress, username: username.trim() };
    saveUserProgress(updated);
    onUpdateProgress(updated);
    setIsEditing(false);
  };

  const xpPercentage = Math.min(100, Math.round((progress.currentXp / progress.nextLevelXp) * 100));

  return (
    <div className="pb-24 pt-6 px-4 max-w-md mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[11px] font-mono text-[#D6AD55] uppercase tracking-wider">Conta & Estatísticas</span>
          <h1 className="text-xl font-bold text-[#F4F2EC] mt-0.5">Perfil do Mestre</h1>
        </div>

        <button
          onClick={onOpenSettings}
          className="w-10 h-10 rounded-2xl bg-[#1C2C49] border border-[#9AA6B8]/20 flex items-center justify-center text-[#9AA6B8] hover:text-[#D6AD55] transition-colors"
        >
          <SettingsIcon className="w-5 h-5" />
        </button>
      </div>

      {/* User Card */}
      <div className="bg-gradient-to-br from-[#1C2C49] to-[#101A30] border border-[#D6AD55]/30 rounded-2xl p-5 shadow-xl relative overflow-hidden">
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#D6AD55] to-amber-600 p-0.5 shadow-lg">
            <div className="w-full h-full bg-[#101A30] rounded-2xl flex items-center justify-center text-xl font-bold text-[#D6AD55]">
              {progress.username.substring(0, 2).toUpperCase()}
            </div>
          </div>

          <div className="flex-1">
            <div className="flex items-center justify-between">
              {isEditing ? (
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="bg-[#101A30] border border-[#D6AD55] text-[#F4F2EC] px-3 py-1 rounded-lg text-sm w-36 outline-none"
                  />
                  <button onClick={handleSaveUsername} className="p-1.5 bg-[#D6AD55] text-[#101A30] rounded-lg">
                    <Check className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <h3 className="text-base font-bold text-[#F4F2EC]">{progress.username}</h3>
                  <button onClick={() => setIsEditing(true)} className="text-[#9AA6B8] hover:text-[#D6AD55]">
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
            <p className="text-xs text-[#D6AD55] font-mono mt-0.5">Nível {progress.level} • Mestre Sábio</p>
          </div>
        </div>

        {/* XP Progress */}
        <div className="space-y-1.5 pt-2 border-t border-[#9AA6B8]/15">
          <div className="flex justify-between text-xs">
            <span className="text-[#9AA6B8]">Progresso para Nível {progress.level + 1}</span>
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

      {/* Stats Summary Grid */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-[#1C2C49]/40 border border-[#9AA6B8]/15 rounded-2xl p-4">
          <div className="flex items-center space-x-2 text-[#D6AD55] mb-1">
            <Trophy className="w-4 h-4" />
            <span className="text-xs font-medium">Partidas Jogadas</span>
          </div>
          <div className="text-2xl font-extrabold text-[#F4F2EC] font-mono">{progress.totalGamesPlayed}</div>
        </div>

        <div className="bg-[#1C2C49]/40 border border-[#9AA6B8]/15 rounded-2xl p-4">
          <div className="flex items-center space-x-2 text-[#D6AD55] mb-1">
            <CheckCircle2 className="w-4 h-4" />
            <span className="text-xs font-medium">Respostas Certas</span>
          </div>
          <div className="text-2xl font-extrabold text-[#F4F2EC] font-mono">{progress.totalCorrectAnswers}</div>
        </div>

        <div className="bg-[#1C2C49]/40 border border-[#9AA6B8]/15 rounded-2xl p-4">
          <div className="flex items-center space-x-2 text-amber-400 mb-1">
            <Flame className="w-4 h-4" />
            <span className="text-xs font-medium">Melhor Sequência</span>
          </div>
          <div className="text-2xl font-extrabold text-[#F4F2EC] font-mono">{progress.bestStreak}</div>
        </div>

        <div className="bg-[#1C2C49]/40 border border-[#9AA6B8]/15 rounded-2xl p-4">
          <div className="flex items-center space-x-2 text-emerald-400 mb-1">
            <Award className="w-4 h-4" />
            <span className="text-xs font-medium">Taxa de Precisão</span>
          </div>
          <div className="text-2xl font-extrabold text-[#F4F2EC] font-mono">{progress.accuracyRate}%</div>
        </div>
      </div>

      {/* Achievements List */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-[#F4F2EC] tracking-wide">Conquistas & Medalhas</h3>

        <div className="space-y-2.5">
          {INITIAL_ACHIEVEMENTS.map((ach) => (
            <div
              key={ach.id}
              className={`bg-[#1C2C49]/40 border rounded-2xl p-3.5 flex items-center justify-between ${
                ach.unlocked ? 'border-[#D6AD55]/40' : 'border-[#9AA6B8]/10 opacity-60'
              }`}
            >
              <div className="flex items-center space-x-3.5">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${ach.unlocked ? 'bg-[#D6AD55]/15 text-[#D6AD55]' : 'bg-[#101A30] text-[#9AA6B8]'}`}>
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#F4F2EC]">{ach.title}</h4>
                  <p className="text-[11px] text-[#9AA6B8] mt-0.5">{ach.description}</p>
                </div>
              </div>
              <div className="text-right">
                {ach.unlocked ? (
                  <span className="text-[10px] bg-emerald-950 text-emerald-300 px-2 py-1 rounded-lg border border-emerald-500/30 font-mono">
                    Desbloqueada
                  </span>
                ) : (
                  <span className="text-[10px] bg-[#101A30] text-[#9AA6B8] px-2 py-1 rounded-lg font-mono">
                    {ach.progress}/{ach.maxProgress}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
