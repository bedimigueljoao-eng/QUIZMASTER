/**
 * Active Quiz Game Screen - QUIZMASTER
 * Phase 1.6: Robust Timestamp Timer for Capacitor Android & Web
 */

import React, { useState, useEffect, useRef } from 'react';
import { X, Clock, CheckCircle2, XCircle, ArrowRight, BookOpen } from 'lucide-react';
import { QuizSession, QuizResult } from '../../domain/models';
import { processAnswer, finalizeQuizSession } from '../../domain/gameEngine';

interface QuizActiveScreenProps {
  session: QuizSession;
  onFinish: (result: QuizResult) => void;
  onCancel: () => void;
}

const QUESTION_TIME_LIMIT = 20; // 20 seconds per question

export const QuizActiveScreen: React.FC<QuizActiveScreenProps> = ({ session: initialSession, onFinish, onCancel }) => {
  const [session, setSession] = useState<QuizSession>(initialSession);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState<boolean>(false);
  const [timer, setTimer] = useState<number>(QUESTION_TIME_LIMIT);
  
  const questionStartTimeRef = useRef<number>(Date.now());
  const endTimeRef = useRef<number>(Date.now() + QUESTION_TIME_LIMIT * 1000);

  const currentQuestion = session.questions[session.currentIndex];

  // Robust Timestamp-based Timer (Resilient to background/interruption in WebView)
  useEffect(() => {
    if (isAnswerSubmitted || session.isFinished) return;

    questionStartTimeRef.current = Date.now();
    endTimeRef.current = Date.now() + QUESTION_TIME_LIMIT * 1000;
    setTimer(QUESTION_TIME_LIMIT);

    const interval = setInterval(() => {
      const now = Date.now();
      const remainingMs = endTimeRef.current - now;
      const remainingSec = Math.max(0, Math.ceil(remainingMs / 1000));

      setTimer(remainingSec);

      if (remainingSec <= 0) {
        clearInterval(interval);
        handleSubmitAnswer(currentQuestion.options[0].id, true);
      }
    }, 250); // High frequency check for smooth UI update & resume resilience

    return () => clearInterval(interval);
  }, [session.currentIndex, isAnswerSubmitted, session.isFinished]);

  const handleSelectOption = (optionId: string) => {
    if (isAnswerSubmitted) return;
    setSelectedOptionId(optionId);
  };

  const handleSubmitAnswer = (forcedOptionId?: string, isTimeout?: boolean) => {
    if (isAnswerSubmitted) return;
    const optionToSubmit = forcedOptionId || selectedOptionId;
    if (!optionToSubmit && !isTimeout) return;

    const chosenId = optionToSubmit || currentQuestion.options[0].id;
    const timeSpentSeconds = Math.min(QUESTION_TIME_LIMIT, Math.round((Date.now() - questionStartTimeRef.current) / 1000));
    
    const { updatedSession, isCorrect } = processAnswer(session, chosenId, timeSpentSeconds);
    
    setIsAnswerSubmitted(true);
    setSession(updatedSession);
  };

  const handleNextQuestion = () => {
    if (session.isFinished) {
      const result = finalizeQuizSession(session);
      onFinish(result);
    } else {
      setSelectedOptionId(null);
      setIsAnswerSubmitted(false);
    }
  };

  if (!currentQuestion) {
    return null;
  }

  const progressPercent = Math.round(((session.currentIndex) / session.questions.length) * 100);

  return (
    <div className="fixed inset-0 bg-[#101A30] z-50 flex flex-col px-4 py-6 max-w-md mx-auto justify-between overflow-y-auto">
      {/* Top Header */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <button 
            onClick={onCancel}
            className="w-9 h-9 rounded-xl bg-[#1C2C49] border border-[#9AA6B8]/20 flex items-center justify-center text-[#9AA6B8] hover:text-[#F4F2EC]"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-2 text-xs font-mono text-[#D6AD55]">
            <span>Questão {session.currentIndex + 1} de {session.questions.length}</span>
          </div>

          <div className="flex items-center space-x-1.5 bg-[#1C2C49] px-3 py-1 rounded-xl border border-[#9AA6B8]/20">
            <Clock className={`w-3.5 h-3.5 ${timer <= 5 ? 'text-red-400 animate-pulse' : 'text-[#D6AD55]'}`} />
            <span className={`text-xs font-mono font-bold ${timer <= 5 ? 'text-red-400' : 'text-[#F4F2EC]'}`}>{timer}s</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1.5 bg-[#1C2C49] rounded-full overflow-hidden mb-6">
          <div 
            className="h-full bg-[#D6AD55] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Question Card */}
        <div className="bg-[#1C2C49]/50 border border-[#9AA6B8]/20 rounded-2xl p-5 mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono uppercase bg-[#101A30] px-2 py-0.5 rounded text-[#D6AD55]">
              {currentQuestion.difficulty}
            </span>
            <span className="text-xs font-mono text-[#9AA6B8]">Pontuação: {session.score}</span>
          </div>
          <h2 className="text-base font-bold text-[#F4F2EC] leading-relaxed">
            {currentQuestion.questionText}
          </h2>
        </div>

        {/* Options List */}
        <div className="space-y-3">
          {currentQuestion.options.map((opt) => {
            const isSelected = selectedOptionId === opt.id;
            const isCorrectOption = opt.id === currentQuestion.correctOptionId;

            let btnStyle = 'bg-[#1C2C49]/40 border-[#9AA6B8]/20 text-[#F4F2EC] hover:border-[#D6AD55]/50';

            if (isAnswerSubmitted) {
              if (isCorrectOption) {
                btnStyle = 'bg-emerald-950/60 border-emerald-500 text-emerald-200 shadow-lg shadow-emerald-900/20';
              } else if (isSelected && !isCorrectOption) {
                btnStyle = 'bg-red-950/60 border-red-500 text-red-200';
              } else {
                btnStyle = 'bg-[#1C2C49]/20 border-[#9AA6B8]/10 opacity-60 text-[#9AA6B8]';
              }
            } else if (isSelected) {
              btnStyle = 'bg-[#1C2C49] border-[#D6AD55] text-[#F4F2EC] shadow-md shadow-[#D6AD55]/10';
            }

            return (
              <button
                key={opt.id}
                disabled={isAnswerSubmitted}
                onClick={() => handleSelectOption(opt.id)}
                className={`w-full p-4 rounded-2xl border text-left text-sm font-medium transition-all flex items-center justify-between ${btnStyle}`}
              >
                <span>{opt.text}</span>
                {isAnswerSubmitted && isCorrectOption && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 ml-2" />
                )}
                {isAnswerSubmitted && isSelected && !isCorrectOption && (
                  <XCircle className="w-5 h-5 text-red-400 shrink-0 ml-2" />
                )}
              </button>
            );
          })}
        </div>

        {/* Educational Explanation Box after submission */}
        {isAnswerSubmitted && (
          <div className="mt-6 bg-[#1C2C49]/90 border border-[#D6AD55]/40 rounded-2xl p-4 animate-fade-in">
            <div className="flex items-center space-x-2 mb-1.5">
              <BookOpen className="w-4 h-4 text-[#D6AD55]" />
              <h4 className="text-xs font-bold text-[#D6AD55] uppercase tracking-wider">Explicação Educativa</h4>
            </div>
            <p className="text-xs text-[#F4F2EC] leading-relaxed">
              {currentQuestion.explanation}
            </p>
            {currentQuestion.funFact && (
              <p className="text-[11px] text-[#9AA6B8] mt-2 italic">
                💡 Curiosidade: {currentQuestion.funFact}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Bottom Action */}
      <div className="pt-4">
        {!isAnswerSubmitted ? (
          <button
            disabled={!selectedOptionId}
            onClick={() => handleSubmitAnswer()}
            className={`w-full py-4 rounded-2xl font-bold text-sm tracking-wide transition-all shadow-lg ${
              selectedOptionId
                ? 'bg-gradient-to-r from-[#D6AD55] to-[#C29842] text-[#101A30] shadow-[#D6AD55]/20 hover:opacity-95'
                : 'bg-[#1C2C49] text-[#9AA6B8] cursor-not-allowed opacity-60'
            }`}
          >
            Confirmar Resposta
          </button>
        ) : (
          <button
            onClick={handleNextQuestion}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#D6AD55] to-[#C29842] text-[#101A30] font-bold text-sm tracking-wide shadow-lg shadow-[#D6AD55]/20 flex items-center justify-center space-x-2 hover:opacity-95 transition-all"
          >
            <span>{session.isFinished ? 'Ver Resultados Finais' : 'Seguinte Questão'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
