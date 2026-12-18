/**
 * Settings Screen - QUIZMASTER
 * Phase 1: Product Foundation & Clean Architecture
 */

import React, { useState } from 'react';
import { ArrowLeft, Volume2, VolumeX, Bell, Globe, Shield, Database, Info, Check } from 'lucide-react';
import { AppSettings } from '../../domain/models';
import { loadAppSettings, saveAppSettings } from '../../domain/gameEngine';

interface SettingsScreenProps {
  onBack: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({ onBack }) => {
  const [settings, setSettings] = useState<AppSettings>(loadAppSettings());
  const [savedNotice, setSavedNotice] = useState(false);

  const handleToggle = (key: keyof AppSettings) => {
    const updated = { ...settings, [key]: !settings[key] };
    setSettings(updated);
    saveAppSettings(updated);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <div className="fixed inset-0 bg-[#101A30] z-50 flex flex-col px-4 py-6 max-w-md mx-auto overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-xl bg-[#1C2C49] border border-[#9AA6B8]/20 flex items-center justify-center text-[#9AA6B8] hover:text-[#F4F2EC]"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-base font-bold text-[#F4F2EC]">Definições do Sistema</h1>
        <div className="w-10" />
      </div>

      {savedNotice && (
        <div className="mb-4 bg-emerald-950/80 border border-emerald-500/50 rounded-xl p-3 text-xs text-emerald-300 flex items-center space-x-2 animate-fade-in">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>Preferências guardadas com sucesso.</span>
        </div>
      )}

      {/* Settings Sections */}
      <div className="space-y-6">
        {/* General Preferences */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-[#D6AD55] uppercase tracking-wider">Preferências Gerais</h3>

          <div className="bg-[#1C2C49]/40 border border-[#9AA6B8]/15 rounded-2xl divide-y divide-[#9AA6B8]/10">
            {/* Language */}
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center space-x-3">
                <Globe className="w-5 h-5 text-[#D6AD55]" />
                <div>
                  <h4 className="text-xs font-bold text-[#F4F2EC]">Idioma da Aplicação</h4>
                  <p className="text-[11px] text-[#9AA6B8]">Português (PT-PT / PT-BR)</p>
                </div>
              </div>
              <span className="text-xs font-mono text-[#D6AD55] bg-[#101A30] px-2.5 py-1 rounded-lg border border-[#D6AD55]/30">
                PT
              </span>
            </div>

            {/* Sound */}
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center space-x-3">
                {settings.soundEnabled ? <Volume2 className="w-5 h-5 text-[#D6AD55]" /> : <VolumeX className="w-5 h-5 text-[#9AA6B8]" />}
                <div>
                  <h4 className="text-xs font-bold text-[#F4F2EC]">Efeitos Sonoros e Áudio</h4>
                  <p className="text-[11px] text-[#9AA6B8]">Feedback auditivo durante o jogo</p>
                </div>
              </div>
              <button
                onClick={() => handleToggle('soundEnabled')}
                className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${
                  settings.soundEnabled ? 'bg-[#D6AD55]' : 'bg-[#101A30] border border-[#9AA6B8]/30'
                }`}
              >
                <div className={`w-5 h-5 rounded-full bg-[#101A30] transition-transform ${
                  settings.soundEnabled ? 'translate-x-6' : 'translate-x-0'
                }`} />
              </button>
            </div>

            {/* Notifications */}
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center space-x-3">
                <Bell className="w-5 h-5 text-[#D6AD55]" />
                <div>
                  <h4 className="text-xs font-bold text-[#F4F2EC]">Notificações Diárias</h4>
                  <p className="text-[11px] text-[#9AA6B8]">Lembretes de sequência e desafios</p>
                </div>
              </div>
              <button
                onClick={() => handleToggle('notificationsEnabled')}
                className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${
                  settings.notificationsEnabled ? 'bg-[#D6AD55]' : 'bg-[#101A30] border border-[#9AA6B8]/30'
                }`}
              >
                <div className={`w-5 h-5 rounded-full bg-[#101A30] transition-transform ${
                  settings.notificationsEnabled ? 'translate-x-6' : 'translate-x-0'
                }`} />
              </button>
            </div>
          </div>
        </div>

        {/* Architecture & Backend */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-[#D6AD55] uppercase tracking-wider">Arquitetura & Base de Dados</h3>

          <div className="bg-[#1C2C49]/40 border border-[#9AA6B8]/15 rounded-2xl p-4 space-y-3">
            <div className="flex items-center space-x-3">
              <Database className="w-5 h-5 text-emerald-400" />
              <div>
                <h4 className="text-xs font-bold text-[#F4F2EC]">Room Local Database</h4>
                <p className="text-[11px] text-[#9AA6B8]">Persistência offline ativa e otimizada</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 pt-2 border-t border-[#9AA6B8]/10">
              <Shield className="w-5 h-5 text-[#D6AD55]" />
              <div>
                <h4 className="text-xs font-bold text-[#F4F2EC]">Supabase & PostgreSQL Prep</h4>
                <p className="text-[11px] text-[#9AA6B8]">Repositório preparado para sincronização cloud</p>
              </div>
            </div>
          </div>
        </div>

        {/* About App */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-[#D6AD55] uppercase tracking-wider">Sobre a Aplicação</h3>

          <div className="bg-[#1C2C49]/40 border border-[#9AA6B8]/15 rounded-2xl p-4 space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-[#9AA6B8]">Nome</span>
              <span className="font-bold text-[#F4F2EC]">QUIZMASTER</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-[#9AA6B8]">Slogan</span>
              <span className="text-[#D6AD55]">Think. Challenge. Conquer.</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-[#9AA6B8]">Versão</span>
              <span className="font-mono text-[#F4F2EC]">1.0.0 (Fase 1 Android)</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-[#9AA6B8]">Arquitetura</span>
              <span className="text-[#F4F2EC]">Clean Architecture + Jetpack Compose</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
