import React, { useState, useEffect, useRef, useCallback } from 'react';
import type { Stage, Question } from '../data/types';
import { Volume2, Sparkles, CheckCircle, XCircle, Headphones } from 'lucide-react';
import { soundManager } from '../utils/soundEffects';

export type QuizMode = 'read' | 'listen';

interface QuizOptionChoice {
  label: string;
  isCorrect: boolean;
  arabic?: string;
}

interface QuizGameProps {
  stage: Stage;
  mode?: QuizMode;
  isDifficultReview?: boolean;
  lives: number;
  setLives: React.Dispatch<React.SetStateAction<number>>;
  onWrongAnswer?: (questionId: string) => void;
  onMasteredQuestion?: (questionId: string) => void;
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

function buildOptionsForQuestion(
  question: Question | undefined,
  pool: readonly Question[],
  mode: QuizMode
): QuizOptionChoice[] {
  if (!question) return [];

  if (mode === 'listen') {
    const choices: QuizOptionChoice[] = [
      { label: question.arabic, arabic: question.arabic, isCorrect: true },
    ];
    const seenArabic = new Set<string>([question.arabic]);
    const candidates = shuffleArray(pool.filter((q) => q.id !== question.id));

    for (const cand of candidates) {
      if (choices.length >= 4) break;
      if (!seenArabic.has(cand.arabic)) {
        seenArabic.add(cand.arabic);
        choices.push({ label: cand.arabic, arabic: cand.arabic, isCorrect: false });
      }
    }
    return shuffleArray(choices);
  }

  return shuffleArray(question.options).map((opt) => ({
    label: opt,
    isCorrect: opt === question.correctAnswer,
  }));
}

export const QuizGame: React.FC<QuizGameProps> = ({
  stage,
  mode = 'read',
  isDifficultReview = false,
  lives,
  setLives,
  onWrongAnswer,
  onMasteredQuestion,
  onFinish,
  onGameOver,
}) => {
  const [sessionQuestions] = useState<Question[]>(() =>
    stage.questions && stage.questions.length > 0
      ? shuffleArray(stage.questions).slice(0, 15)
      : []
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionLabel, setSelectedOptionLabel] = useState<string | null>(null);
  const [isAnswerChecked, setIsAnswerChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [combo, setCombo] = useState(0);
  const [score, setScore] = useState(0);
  const [choices, setChoices] = useState<QuizOptionChoice[]>(() =>
    buildOptionsForQuestion(sessionQuestions[0], stage.questions, mode)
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
    setChoices(buildOptionsForQuestion(nextQ, stage.questions, mode));
    setSelectedOptionLabel(null);
    setIsAnswerChecked(false);
    setIsCorrect(null);
  };

  const handleSelectOption = (choice: QuizOptionChoice) => {
    if (isAnswerChecked || !currentQuestion) return;

    if (audioTimerRef.current) {
      clearTimeout(audioTimerRef.current);
      audioTimerRef.current = null;
    }
    audioRequestIdRef.current++;
    setIsPlayingAudio(false);
    soundManager.stopAll();

    setSelectedOptionLabel(choice.label);
    setIsAnswerChecked(true);

    const correct = choice.isCorrect;
    setIsCorrect(correct);

    if (correct) {
      soundManager.playCorrect();
      soundManager.speakPraise('great');
      if (isDifficultReview) {
        onMasteredQuestion?.(currentQuestion.id);
      }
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
      onWrongAnswer?.(currentQuestion.id);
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
        Menyiapkan sesi kuis acak...
      </div>
    );
  }

  const totalQuestions = sessionQuestions.length;
  const progressPercent = ((currentIndex + 1) / totalQuestions) * 100;
  const isListenMode = mode === 'listen';

  return (
    <div className="max-w-xl mx-auto px-4 py-4">
      {/* Top Progress and Stage Info */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-xs sm:text-sm font-extrabold text-sky-950 mb-1.5 gap-2">
          <span className="truncate max-w-[220px]">{stage.title}</span>
          <span className="bg-sky-100 text-sky-900 px-2.5 py-0.5 rounded-full border border-sky-300 font-black shrink-0">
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
        <div className="inline-flex items-center gap-1.5 bg-sky-100 text-sky-900 px-3 py-1 rounded-full text-xs sm:text-sm font-extrabold border border-sky-200 mb-4">
          {isListenMode ? (
            <>
              <Headphones className="w-4 h-4 text-sky-700" aria-hidden="true" />
              <span>Dengarkan suaranya, pilih tulisan Arab yang tepat!</span>
            </>
          ) : (
            <span>Ini bacaannya apa ya?</span>
          )}
        </div>

        {/* Center Display: Arabic text in Read mode, Sound Prompt in Listen mode */}
        {isListenMode && !isAnswerChecked ? (
          <div className="my-3 min-h-[120px] flex flex-col items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                playQuestionAudio(currentQuestion);
              }}
              aria-label="Putar ulang suara bacaan"
              className={`min-h-[84px] min-w-[220px] px-6 py-4 rounded-3xl border-4 flex flex-col items-center justify-center gap-1.5 font-black text-sm transition-all active:scale-95 ${
                isPlayingAudio
                  ? 'bg-amber-300 text-amber-950 border-amber-500 shadow-md ring-4 ring-amber-200'
                  : 'bg-sky-600 hover:bg-sky-700 text-white border-sky-700 shadow-lg'
              }`}
            >
              <Volume2 className={`w-9 h-9 ${isPlayingAudio ? 'animate-bounce' : ''}`} aria-hidden="true" />
              <span>{isPlayingAudio ? 'Sedang Memutar...' : 'Tekan untuk Mendengar'}</span>
            </button>
          </div>
        ) : (
          <>
            <div className="my-2 min-h-[120px] flex flex-col items-center justify-center">
              <span
                dir="rtl"
                lang="ar"
                className="font-arabic text-5xl sm:text-7xl font-bold text-gray-900 tracking-normal leading-relaxed drop-shadow-sm select-none py-2"
              >
                {currentQuestion.arabic}
              </span>
              {isListenMode && isAnswerChecked && (
                <span className="text-sm font-black text-sky-800 mt-1">
                  Dibaca: {currentQuestion.correctAnswer}
                </span>
              )}
            </div>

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
                    : 'bg-sky-100 hover:bg-sky-200 text-sky-900 border-sky-300'
                }`}
              >
                <Volume2 className={`w-5 h-5 ${isPlayingAudio ? 'animate-bounce text-amber-900' : ''}`} aria-hidden="true" />
                <span>
                  {isPlayingAudio ? 'Memutar Suara...' : 'Dengarkan Bunyi'}
                </span>
              </button>
            </div>
          </>
        )}

        {/* Feedback message when answered */}
        {isAnswerChecked && (
          <div
            className={`mt-4 p-3 rounded-2xl font-black text-sm flex items-center justify-center gap-2 transition-all ${
              isCorrect
                ? 'bg-emerald-100 text-emerald-900 border-2 border-emerald-300'
                : 'bg-rose-100 text-rose-900 border-2 border-rose-300'
            }`}
          >
            {isCorrect ? (
              <>
                <CheckCircle className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
                <span>
                  {isDifficultReview
                    ? 'Masya Allah, Benar! Bacaan ini sudah lancar dan keluar dari kotak sulit.'
                    : 'Masya Allah, Benar Sekali!'}
                </span>
              </>
            ) : (
              <>
                <XCircle className="w-5 h-5 text-rose-700 shrink-0" aria-hidden="true" />
                <span>
                  Jawaban yang benar:{' '}
                  <strong className={isListenMode ? 'font-arabic text-xl mx-1' : ''}>
                    {isListenMode ? currentQuestion.arabic : currentQuestion.correctAnswer}
                  </strong>
                  {isListenMode && ` (${currentQuestion.correctAnswer})`}
                </span>
              </>
            )}
          </div>
        )}
      </div>

      {/* Multiple Choice Grid: 4 Options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {choices.map((choice, idx) => {
          let btnStyle = 'bg-white hover:bg-sky-50 text-gray-900 border-sky-200';

          if (isAnswerChecked) {
            if (choice.isCorrect) {
              btnStyle = 'bg-emerald-600 text-white border-emerald-700 ring-4 ring-emerald-200 scale-102';
            } else if (choice.label === selectedOptionLabel && !isCorrect) {
              btnStyle = 'bg-rose-600 text-white border-rose-700 opacity-95';
            } else {
              btnStyle = 'bg-gray-100 text-gray-500 border-gray-200 opacity-60';
            }
          }

          return (
            <button
              key={choice.label}
              type="button"
              disabled={isAnswerChecked}
              onClick={() => handleSelectOption(choice)}
              className={`min-h-[60px] p-4 rounded-2xl border-4 text-left font-black shadow-md transition-all duration-150 flex items-center justify-between active:scale-98 ${btnStyle}`}
            >
              {choice.arabic ? (
                <span
                  dir="rtl"
                  lang="ar"
                  className="font-arabic text-3xl sm:text-4xl font-bold leading-relaxed py-1 flex-1 text-center"
                >
                  {choice.arabic}
                </span>
              ) : (
                <span className="leading-snug break-words pr-2 text-base sm:text-lg">
                  {choice.label}
                </span>
              )}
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
