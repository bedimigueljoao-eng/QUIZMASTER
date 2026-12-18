/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SplashScreen } from './presentation/screens/SplashScreen';
import { OnboardingScreen } from './presentation/screens/OnboardingScreen';
import { HomeScreen } from './presentation/screens/HomeScreen';
import { PlayScreen } from './presentation/screens/PlayScreen';
import { DailyScreen } from './presentation/screens/DailyScreen';
import { RankingScreen } from './presentation/screens/RankingScreen';
import { ProfileScreen } from './presentation/screens/ProfileScreen';
import { SettingsScreen } from './presentation/screens/SettingsScreen';
import { QuizActiveScreen } from './presentation/screens/QuizActiveScreen';
import { QuizResultScreen } from './presentation/screens/QuizResultScreen';
import { BottomNavBar, TabType } from './presentation/components/BottomNavBar';
import { loadUserProgress, startQuizSession } from './domain/gameEngine';
import { UserProgress, QuizSession, QuizResult } from './domain/models';
import { Smartphone, Monitor } from 'lucide-react';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [progress, setProgress] = useState<UserProgress>(loadUserProgress());
  
  // Game states
  const [activeSession, setActiveSession] = useState<QuizSession | null>(null);
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [isMobileFrame, setIsMobileFrame] = useState(true);

  const handleStartGame = (categoryId?: string, isDaily?: boolean) => {
    const session = startQuizSession(categoryId, isDaily);
    setActiveSession(session);
    setQuizResult(null);
  };

  const handleFinishQuiz = (result: QuizResult) => {
    setActiveSession(null);
    setQuizResult(result);
    setProgress(loadUserProgress()); // Refresh progress
  };

  return (
    <div className="min-h-screen bg-[#0A1020] text-[#F4F2EC] flex flex-col items-center justify-start font-sans antialiased selection:bg-[#D6AD55] selection:text-[#101A30]">
      {/* Splash Screen */}
      {showSplash && (
        <SplashScreen onFinish={() => {
          setShowSplash(false);
          const hasSeenOnboarding = localStorage.getItem('quizmaster_onboarding_seen');
          if (!hasSeenOnboarding) {
            setShowOnboarding(true);
          }
        }} />
      )}

      {/* Onboarding Screen */}
      {showOnboarding && !showSplash && (
        <OnboardingScreen onComplete={() => {
          localStorage.setItem('quizmaster_onboarding_seen', 'true');
          setShowOnboarding(false);
        }} />
      )}

      {/* Top Controls Bar for Viewport Toggle */}
      <header className="w-full bg-[#101A30] border-b border-[#1C2C49] py-2.5 px-4 flex items-center justify-between text-xs z-40">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-[#D6AD55]" />
          <span className="font-extrabold tracking-wider text-[#F4F2EC]">QUIZMASTER</span>
          <span className="text-[10px] font-mono text-[#9AA6B8] bg-[#1C2C49] px-2 py-0.5 rounded">Android Native / Clean Arch</span>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsMobileFrame(!isMobileFrame)}
            className="flex items-center space-x-1.5 bg-[#1C2C49] hover:border-[#D6AD55] border border-[#9AA6B8]/20 px-3 py-1.5 rounded-xl text-[#F4F2EC] transition-all"
            title="Alternar Modo Dispositivo"
          >
            {isMobileFrame ? <Monitor className="w-3.5 h-3.5 text-[#D6AD55]" /> : <Smartphone className="w-3.5 h-3.5 text-[#D6AD55]" />}
            <span>{isMobileFrame ? 'Modo Web' : 'Moldura Telemóvel'}</span>
          </button>
        </div>
      </header>

      {/* Main App Container */}
      <main className={`w-full transition-all duration-300 flex-1 relative ${
        isMobileFrame 
          ? 'max-w-[420px] my-6 rounded-[36px] border-[8px] border-[#1C2C49] shadow-2xl shadow-black/80 bg-[#101A30] overflow-hidden min-h-[820px]' 
          : 'max-w-3xl bg-[#101A30]'
      }`}>
        {/* Active Quiz Overlay */}
        {activeSession && (
          <QuizActiveScreen
            session={activeSession}
            onFinish={handleFinishQuiz}
            onCancel={() => setActiveSession(null)}
          />
        )}

        {/* Quiz Result Overlay */}
        {quizResult && !activeSession && (
          <QuizResultScreen
            result={quizResult}
            onHome={() => {
              setQuizResult(null);
              setActiveTab('home');
            }}
            onPlayAgain={() => {
              const categoryId = quizResult.categoryId;
              const isDaily = quizResult.isDailyChallenge;
              setQuizResult(null);
              handleStartGame(categoryId, isDaily);
            }}
          />
        )}

        {/* Settings Screen Overlay */}
        {showSettings && (
          <SettingsScreen onBack={() => setShowSettings(false)} />
        )}

        {/* Tabs Content */}
        {!activeSession && !quizResult && !showSettings && (
          <>
            {activeTab === 'home' && (
              <HomeScreen
                progress={progress}
                onStartGame={handleStartGame}
                onNavigateTab={(tab) => setActiveTab(tab)}
              />
            )}
            {activeTab === 'play' && (
              <PlayScreen onStartGame={handleStartGame} />
            )}
            {activeTab === 'daily' && (
              <DailyScreen
                progress={progress}
                onStartDaily={() => handleStartGame(undefined, true)}
              />
            )}
            {activeTab === 'ranking' && (
              <RankingScreen progress={progress} />
            )}
            {activeTab === 'profile' && (
              <ProfileScreen
                progress={progress}
                onOpenSettings={() => setShowSettings(true)}
                onUpdateProgress={(p) => setProgress(p)}
              />
            )}

            {/* Bottom Navigation Bar */}
            <BottomNavBar activeTab={activeTab} onTabChange={(tab) => setActiveTab(tab)} />
          </>
        )}
      </main>
    </div>
  );
}
