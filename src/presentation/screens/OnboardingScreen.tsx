/**
 * Onboarding Screen - QUIZMASTER
 * Phase 1: Product Foundation
 */

import React, { useState } from 'react';
import { Brain, Trophy, Zap, ArrowRight } from 'lucide-react';

interface OnboardingScreenProps {
  onComplete: () => void;
}

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);

  const slides = [
    {
      icon: Brain,
      title: 'Conhecimento Sem Limites',
      description: 'Teste a sua inteligência em 8 categorias fascinantes: Geografia, História, Ciência, Tecnologia, Desporto e muito mais.',
    },
    {
      icon: Zap,
      title: 'Desafios & Velocidade',
      description: 'Responda antes que o tempo esgote. Quanto mais rápido e preciso for, mais pontos XP e bónus acumula.',
    },
    {
      icon: Trophy,
      title: 'Suba de Nível e Conquiste',
      description: 'Evolua o seu estatuto de Mestre, compita no ranking global e desbloqueie conquistas lendárias.',
    },
  ];

  const currentSlide = slides[step];
  const Icon = currentSlide.icon;

  const handleNext = () => {
    if (step < slides.length - 1) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="fixed inset-0 bg-[#101A30] flex flex-col justify-between z-50 px-6 py-10 max-w-md mx-auto">
      {/* Top Bar */}
      <div className="flex justify-between items-center">
        <span className="text-xs font-mono text-[#D6AD55] tracking-widest uppercase">QUIZMASTER v1.0</span>
        <button
          onClick={onComplete}
          className="text-xs text-[#9AA6B8] hover:text-[#F4F2EC] transition-colors"
        >
          Saltar
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-col items-center text-center my-auto px-2">
        <div className="w-24 h-24 rounded-3xl bg-[#1C2C49] border border-[#D6AD55]/30 flex items-center justify-center shadow-xl shadow-[#D6AD55]/5 mb-8">
          <Icon className="w-12 h-12 text-[#D6AD55]" />
        </div>

        <h2 className="text-2xl font-bold text-[#F4F2EC] mb-4">
          {currentSlide.title}
        </h2>
        <p className="text-sm text-[#9AA6B8] leading-relaxed max-w-xs">
          {currentSlide.description}
        </p>

        {/* Indicators */}
        <div className="flex space-x-2 mt-10">
          {slides.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === step ? 'w-8 bg-[#D6AD55]' : 'w-2 bg-[#1C2C49]'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Bottom Actions */}
      <div>
        <button
          onClick={handleNext}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#D6AD55] to-[#C29842] text-[#101A30] font-bold text-sm tracking-wide shadow-lg shadow-[#D6AD55]/20 flex items-center justify-center space-x-2 hover:opacity-95 transition-opacity"
        >
          <span>{step === slides.length - 1 ? 'Começar a Jogar' : 'Continuar'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
