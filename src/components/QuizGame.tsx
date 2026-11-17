import React, { useState, useEffect, useRef, useCallback } from 'react';
import type { Stage, Question } from '../data/types';
import { Volume2, Sparkles, CheckCircle, XCircle } from 'lucide-react';
import { soundManager } from '../utils/soundEffects';

interface QuizGameProps {
  stage: Stage;
  lives: number;
  setLives: React.Dispatch<React.SetStateAction<number>>;
  onFinish: (finalScore: number, starsEarned: number) => void;
  onGameOver: () => void;
}

function shuffleArray<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const QuizGame: React.FC<QuizGameProps> = ({
  stage,
  lives,
  setLives,
  onFinish,
  onGameOver
}) => {
  const [sessionQuestions] = useState<Question[]>(() =>
    stage.questions && stage.questions.length > 0
      ? shuffleArray(stage.questions).slice(0, 15)
      : []
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswerChecked, setIsAnswerChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [combo, setCombo] = useState(0);
  const [score, setScore] = useState(0);
  const [shuffledOptions, setShuffledOptions] = useState<string[]>(() =>
    sessionQuestions[0] ? shuffleArray(sessionQuestions[0].options) : []
  );
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const audioRequestIdRef = useRef(0);
  const audioTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const transitionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const currentQuestion: Question | undefined = sessionQuestions[currentIndex];

  const playQuestionAudio = useCallback(async (question: Question | undefined) => {
    if (!question) return;
    const reqId = ++audioRequestIdRef.current;
    setIsPlayingAudio(true);
    try {
      await soundManager.playArabicAudio(
        question.id,
        question.phoneticAudioCue || question.arabic,
        question.correctAnswer
      );
    } finally {
      if (audioRequestIdRef.current === reqId) {
        setIsPlayingAudio(false);
      }
    }
  }, []);

  // Auto-pronounce sound when a question appears
  useEffect(() => {
    if (!currentQuestion) return;

    audioTimerRef.current = setTimeout(() => {
      playQuestionAudio(currentQuestion);
    }, 350);

    return () => {
      if (audioTimerRef.current) {
        clearTimeout(audioTimerRef.current);
        audioTimerRef.current = null;
      }
    };
  }, [currentQuestion, playQuestionAudio]);

  // Cleanup timers and active audio on unmount
  useEffect(() => {
    const reqRef = audioRequestIdRef;
    const aTimerRef = audioTimerRef;
    const tTimerRef = transitionTimerRef;
    return () => {
      if (aTimerRef.current) clearTimeout(aTimerRef.current);
      if (tTimerRef.current) clearTimeout(tTimerRef.current);
      reqRef.current += 1;
      soundManager.stopAll();
    };
  }, []);

  const advanceToQuestion = (nextIdx: number) => {
    const nextQ = sessionQuestions[nextIdx];
    setCurrentIndex(nextIdx);
    setShuffledOptions(nextQ ? shuffleArray(nextQ.options) : []);
    setSelectedOption(null);
    setIsAnswerChecked(false);
    setIsCorrect(null);
  };

  const handleSelectOption = (option: string) => {
    if (isAnswerChecked || !currentQuestion) return;

    if (audioTimerRef.current) {
      clearTimeout(audioTimerRef.current);
      audioTimerRef.current = null;
    }
    audioRequestIdRef.current++;
    setIsPlayingAudio(false);
    soundManager.stopAll();

    setSelectedOption(option);
    setIsAnswerChecked(true);

    const correct = option === currentQuestion.correctAnswer;
    setIsCorrect(correct);

    if (correct) {
      soundManager.playCorrect();
      soundManager.speakPraise('great');
      const newCombo = combo + 1;
      setCombo(newCombo);
      const pointsEarned = 100 + (newCombo > 1 ? newCombo * 20 : 0);
      const nextScore = score + pointsEarned;
      setScore(nextScore);

      transitionTimerRef.current = setTimeout(() => {
        if (currentIndex + 1 < sessionQuestions.length) {
          advanceToQuestion(currentIndex + 1);
        } else {
          let stars = 3;
          if (lives === 2) stars = 2;
          if (lives === 1) stars = 1;
          onFinish(nextScore, stars);
        }
      }, 1300);
    } else {
      soundManager.playWrong();
      soundManager.speakPraise('tryAgain');
      setCombo(0);
      const remainingLives = lives - 1;
      setLives(remainingLives);

      if (remainingLives <= 0) {
        transitionTimerRef.current = setTimeout(() => {
          onGameOver();
        }, 1200);
      } else {
        transitionTimerRef.current = setTimeout(() => {
          if (currentIndex + 1 < sessionQuestions.length) {
            advanceToQuestion(currentIndex + 1);
          } else {
            const stars = Math.max(1, remainingLives);
            onFinish(score, stars);
          }
        }, 1800);
      }
    }
  };

  if (!currentQuestion || sessionQuestions.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-12 text-center text-sky-900 font-bold">
        Menyiapkan sesi kuis acak... 🎲
      </div>
    );
  }

  const totalQuestions = sessionQuestions.length;
  const progressPercent = ((currentIndex + 1) / totalQuestions) * 100;

  return (
    <div className="max-w-xl mx-auto px-4 py-4">
      {/* Top Progress and Stage Info */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-xs sm:text-sm font-extrabold text-sky-900 mb-1.5">
          <span className="truncate max-w-[200px]">{stage.title}</span>
          <span className="bg-sky-100 text-sky-800 px-2.5 py-0.5 rounded-full border border-sky-300 font-black">
            Soal {currentIndex + 1} dari {totalQuestions}
          </span>
        </div>
        <div className="w-full bg-sky-200 h-3.5 rounded-full overflow-hidden p-0.5 border border-sky-300 shadow-inner">
          <div
            className="bg-gradient-to-r from-amber-400 to-emerald-400 h-full rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Combo Badge */}
      {combo > 1 && (
        <div className="flex justify-center mb-3">
          <div className="inline-flex items-center gap-1.5 bg-amber-400 text-amber-950 font-black text-xs px-3 py-1 rounded-full shadow-md animate-bounce">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Combo Beruntun x{combo}! (+{combo * 20} poin)</span>
          </div>
        </div>
      )}

      {/* Main Question Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-4 border-sky-300 shadow-xl mb-6 text-center relative overflow-hidden">
        <div className="inline-block bg-sky-100 text-sky-800 px-3 py-1 rounded-full text-xs sm:text-sm font-extrabold border border-sky-200 mb-4">
          🎯 Ini bacaannya apa ya?
        </div>

        {/* Big Arabic Letter / Word Display */}
        <div className="my-2 min-h-[120px] flex items-center justify-center">
          <span
            dir="rtl"
            lang="ar"
            className="font-arabic text-5xl sm:text-7xl font-bold text-gray-900 tracking-normal leading-relaxed drop-shadow-sm select-none py-2"
          >
            {currentQuestion.arabic}
          </span>
        </div>

        {/* Audio Speaker Button */}
        <div className="flex justify-center mt-2">
          <button
            type="button"
            onClick={() => {
              soundManager.playClick();
              playQuestionAudio(currentQuestion);
            }}
            className={`min-h-[48px] px-4 py-3 rounded-2xl border-2 flex items-center gap-2 font-black text-xs sm:text-sm active:scale-95 transition-all ${
              isPlayingAudio
                ? 'bg-amber-300 text-amber-950 border-amber-400 scale-105 shadow-md ring-4 ring-amber-200'
                : 'bg-sky-100 hover:bg-sky-200 text-sky-800 border-sky-300'
            }`}
          >
            <Volume2 className={`w-5 h-5 ${isPlayingAudio ? 'animate-bounce text-amber-900' : ''}`} aria-hidden="true" />
            <span>
              {isPlayingAudio ? 'Memutar Suara... 🔊' : 'Dengarkan Bunyi 🔊'}
            </span>
          </button>
        </div>

        {/* Feedback message when answered */}
        {isAnswerChecked && (
          <div
            className={`mt-4 p-3 rounded-2xl font-black text-sm flex items-center justify-center gap-2 transition-all ${
              isCorrect
                ? 'bg-emerald-100 text-emerald-800 border-2 border-emerald-300'
                : 'bg-rose-100 text-rose-800 border-2 border-rose-300'
            }`}
          >
            {isCorrect ? (
              <>
                <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" aria-hidden="true" />
                <span>Masya Allah, Benar Sekali! 🎉</span>
              </>
            ) : (
              <>
                <XCircle className="w-5 h-5 text-rose-600 shrink-0" aria-hidden="true" />
                <span>
                  Jawaban yang benar: <strong>{currentQuestion.correctAnswer}</strong>
                </span>
              </>
            )}
          </div>
        )}
      </div>

      {/* Multiple Choice Grid: 4 Options in Indonesian */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {shuffledOptions.map((opt, idx) => {
          let btnStyle = 'bg-white hover:bg-sky-50 text-gray-800 border-sky-200';

          if (isAnswerChecked) {
            if (opt === currentQuestion.correctAnswer) {
              btnStyle = 'bg-emerald-500 text-white border-emerald-600 ring-4 ring-emerald-200 scale-102';
            } else if (opt === selectedOption && !isCorrect) {
              btnStyle = 'bg-rose-500 text-white border-rose-600 opacity-90';
            } else {
              btnStyle = 'bg-gray-100 text-gray-400 border-gray-200 opacity-50';
            }
          }

          return (
            <button
              key={opt}
              type="button"
              disabled={isAnswerChecked}
              onClick={() => handleSelectOption(opt)}
              className={`min-h-[56px] p-4 rounded-2xl border-4 text-left text-base sm:text-lg font-black shadow-md transition-all duration-150 flex items-center justify-between active:scale-98 ${btnStyle}`}
            >
              <span className="leading-snug break-words pr-2">{opt}</span>
              <span className="w-7 h-7 rounded-xl bg-black/10 text-xs flex items-center justify-center shrink-0 ml-2">
                {String.fromCharCode(65 + idx)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
