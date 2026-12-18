/**
 * Bottom Navigation Component - QUIZMASTER
 * 5 distinct areas: Início, Jogar, Diário, Ranking, Perfil
 */

import React from 'react';
import { Home, PlayCircle, Calendar, Trophy, User } from 'lucide-react';

export type TabType = 'home' | 'play' | 'daily' | 'ranking' | 'profile';

interface BottomNavBarProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'home' as TabType, label: 'Início', icon: Home },
    { id: 'play' as TabType, label: 'Jogar', icon: PlayCircle },
    { id: 'daily' as TabType, label: 'Diário', icon: Calendar },
    { id: 'ranking' as TabType, label: 'Ranking', icon: Trophy },
    { id: 'profile' as TabType, label: 'Perfil', icon: User },
  ];

  return (
    <nav aria-label="Navegação Principal" className="fixed bottom-0 left-0 right-0 z-50 bg-[#101A30]/95 backdrop-blur-md border-t border-[#1C2C49] px-4 py-2">
      <div className="max-w-md mx-auto flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'text-[#D6AD55] scale-105 font-medium'
                  : 'text-[#9AA6B8] hover:text-[#F4F2EC]'
              }`}
            >
              <div className={`p-1.5 rounded-xl transition-colors ${isActive ? 'bg-[#1C2C49] shadow-sm shadow-[#D6AD55]/20' : ''}`}>
                <Icon className={`w-5 h-5 ${isActive ? 'text-[#D6AD55]' : 'text-[#9AA6B8]'}`} />
              </div>
              <span className="text-[11px] mt-1 tracking-wide">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
