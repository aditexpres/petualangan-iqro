import React, { useState, useEffect, useRef, useCallback } from 'react';
import type { Stage, Question } from '../data/types';
import { Timer, Volume2, RotateCcw, Home, Trophy, Zap } from 'lucide-react';
import { soundManager } from '../utils/soundEffects';

export type DrillTimerMode = 'timed60' | 'relaxed';

interface SpeedDrillProps {
  stage: Stage;
  bestScore?: number;
  onComplete: (score: number) => void;
  onExit: () => void;
}

function shuffleArray<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const SpeedDrill: React.FC<SpeedDrillProps> = ({
  stage,
  bestScore = 0,
  onComplete,
  onExit,
}) => {
  const [phase, setPhase] = useState<'setup' | 'playing' | 'summary'>('setup');
  const [timerMode, setTimerMode] = useState<DrillTimerMode>('timed60');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [options, setOptions] = useState<string[]>([]);
  const [timeLeft, setTimeLeft] = useState(60);
  const [score, setScore] = useState(0);
  const [attempted, setAttempted] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [combo, setCombo] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const audioReqRef = useRef(0);
  const scoreRef = useRef(0);
  const advanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const audioTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const currentQuestion = questions[currentIdx];

  const playQ = useCallback((q: Question | undefined) => {
    if (!q) return;
    audioReqRef.current += 1;
    soundManager.playArabicAudio(q.id, q.phoneticAudioCue || q.arabic, q.correctAnswer);
  }, []);

  useEffect(() => {
    const reqRef = audioReqRef;
    const advRef = advanceTimerRef;
    const audRef = audioTimerRef;
    return () => {
      if (advRef.current) clearTimeout(advRef.current);
      if (audRef.current) clearTimeout(audRef.current);
      reqRef.current += 1;
      soundManager.stopAll();
    };
  }, []);

  // Auto-play audio for each question during drill
  useEffect(() => {
    if (phase !== 'playing' || !currentQuestion) return;
    audioTimerRef.current = setTimeout(() => {
      playQ(currentQuestion);
    }, 150);
    return () => {
      if (audioTimerRef.current) {
        clearTimeout(audioTimerRef.current);
        audioTimerRef.current = null;
      }
    };
  }, [phase, currentQuestion, playQ]);

  // Countdown interval when in timed60 mode
  useEffect(() => {
    if (phase !== 'playing' || timerMode !== 'timed60') return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          soundManager.stopAll();
          soundManager.playVictory();
          setPhase('summary');
          onComplete(scoreRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [phase, timerMode, onComplete]);

  const startSession = (mode: DrillTimerMode) => {
    soundManager.playClick();
    const pool = shuffleArray(stage.questions);
    const selected = mode === 'relaxed' ? pool.slice(0, 15) : pool;
    setTimerMode(mode);
    setQuestions(selected);
    setCurrentIdx(0);
    setOptions(selected[0] ? shuffleArray(selected[0].options) : []);
    setTimeLeft(60);
    setScore(0);
    scoreRef.current = 0;
    setAttempted(0);
    setCorrectCount(0);
    setCombo(0);
    setFeedback(null);
    setPhase('playing');
  };

  const handleAnswer = (opt: string) => {
    if (phase !== 'playing' || !currentQuestion || feedback !== null) return;
    soundManager.stopAll();

    const isRight = opt === currentQuestion.correctAnswer;
    setAttempted((prev) => prev + 1);
    setFeedback(isRight ? 'correct' : 'wrong');

    let nextScore = scoreRef.current;
    if (isRight) {
      soundManager.playCorrect();
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      setCorrectCount((prev) => prev + 1);
      nextScore += 100 + Math.min(nextCombo, 10) * 15;
      scoreRef.current = nextScore;
      setScore(nextScore);
    } else {
      soundManager.playWrong();
      setCombo(0);
    }

    advanceTimerRef.current = setTimeout(() => {
      setFeedback(null);
      const nextIdx = currentIdx + 1;
      if (nextIdx >= questions.length) {
        if (timerMode === 'timed60') {
          // Reshuffle for continuous 1-minute speed run
          const fresh = shuffleArray(stage.questions);
          setQuestions(fresh);
          setCurrentIdx(0);
          setOptions(fresh[0] ? shuffleArray(fresh[0].options) : []);
        } else {
          soundManager.playVictory();
          setPhase('summary');
          onComplete(nextScore);
        }
      } else {
        setCurrentIdx(nextIdx);
        setOptions(shuffleArray(questions[nextIdx].options));
      }
    }, 360);
  };

  if (phase === 'setup') {
    return (
      <div className="max-w-lg mx-auto px-4 py-8">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-4 border-amber-300 shadow-xl text-center space-y-5">
          <div className="w-16 h-16 rounded-3xl bg-amber-100 border-2 border-amber-300 text-amber-800 flex items-center justify-center mx-auto">
            <Zap className="w-8 h-8" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-slate-900 mb-1">
              Mode Speed Drill
            </h1>
            <p className="text-xs sm:text-sm font-bold text-sky-900">{stage.title}</p>
            <p className="text-xs sm:text-sm font-semibold text-slate-700 mt-2 leading-relaxed">
              Uji refleks membaca dan menyimak huruf secara cepat. Pilih mode tantangan waktu 1 menit atau mode santai tanpa hitung mundur.
            </p>
          </div>

          {bestScore > 0 && (
            <div className="inline-flex items-center gap-2 bg-amber-50 border-2 border-amber-200 px-4 py-2 rounded-2xl text-xs font-black text-amber-950">
              <Trophy className="w-4 h-4 text-amber-600" aria-hidden="true" />
              <span>Rekor Terbaik Tahap Ini: {bestScore} Poin</span>
            </div>
          )}

          <div className="space-y-3 pt-2">
            <button
              type="button"
              onClick={() => startSession('timed60')}
              className="w-full min-h-[56px] btn-kid-amber py-3.5 px-5 rounded-2xl text-amber-950 font-black text-base flex items-center justify-center gap-2"
            >
              <Timer className="w-5 h-5" aria-hidden="true" />
              <span>Mulai Tantangan 1 Menit (60 Detik)</span>
            </button>

            <button
              type="button"
              onClick={() => startSession('relaxed')}
              className="w-full min-h-[52px] btn-kid-blue py-3 px-5 rounded-2xl text-white font-black text-sm flex items-center justify-center gap-2"
            >
              <span>Mode Santai Tanpa Timer (15 Soal)</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                onExit();
              }}
              className="w-full min-h-[46px] bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold text-sm rounded-2xl"
            >
              Kembali
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'summary') {
    const accuracy = attempted > 0 ? Math.round((correctCount / attempted) * 100) : 0;
    return (
      <div className="max-w-lg mx-auto px-4 py-8">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-4 border-emerald-300 shadow-xl text-center space-y-5">
          <div className="text-5xl" aria-hidden="true">⚡</div>
          <div>
            <h1 className="text-2xl font-black text-slate-900">
              {timerMode === 'timed60' ? 'Waktu 1 Menit Selesai!' : 'Latihan Refleks Selesai!'}
            </h1>
            <p className="text-xs font-bold text-slate-600 mt-1">{stage.title}</p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-3">
              <div className="text-[11px] font-extrabold text-amber-900">Skor</div>
              <div className="text-xl font-black text-slate-900">{score}</div>
            </div>
            <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-3">
              <div className="text-[11px] font-extrabold text-emerald-900">Benar</div>
              <div className="text-xl font-black text-slate-900">
                {correctCount}/{attempted}
              </div>
            </div>
            <div className="bg-sky-50 border-2 border-sky-200 rounded-2xl p-3">
              <div className="text-[11px] font-extrabold text-sky-900">Akurasi</div>
              <div className="text-xl font-black text-slate-900">{accuracy}%</div>
            </div>
          </div>

          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              onClick={() => startSession(timerMode)}
              className="w-full min-h-[48px] btn-kid-green py-3 px-4 rounded-2xl text-white font-black text-sm inline-flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Coba Lagi</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                onExit();
              }}
              className="w-full min-h-[48px] bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold text-sm rounded-2xl inline-flex items-center justify-center gap-2"
            >
              <Home className="w-4 h-4" aria-hidden="true" />
              <span>Kembali ke Daftar Tahap</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto px-4 py-5">
      {/* Status Top Bar */}
      <div className="bg-white rounded-2xl p-3.5 border-2 border-sky-200 shadow-sm mb-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {timerMode === 'timed60' ? (
            <span
              className={`px-3 py-1 rounded-xl font-black text-sm inline-flex items-center gap-1.5 border-2 ${
                timeLeft <= 10
                  ? 'bg-rose-100 border-rose-400 text-rose-900'
                  : 'bg-amber-100 border-amber-300 text-amber-950'
              }`}
            >
              <Timer className="w-4 h-4" aria-hidden="true" />
              {timeLeft}d
            </span>
          ) : (
            <span className="px-3 py-1 rounded-xl bg-sky-100 border border-sky-300 text-sky-900 font-black text-xs">
              Soal {currentIdx + 1} / {questions.length}
            </span>
          )}
          <span className="text-xs font-extrabold text-emerald-900 bg-emerald-100 px-2.5 py-1 rounded-xl">
            Benar: {correctCount}
          </span>
        </div>

        <div className="text-sm font-black text-slate-900">
          {score} Poin {combo > 1 ? `(x${combo})` : ''}
        </div>
      </div>

      {/* Question Card */}
      {currentQuestion && (
        <>
          <div
            className={`bg-white rounded-3xl p-6 border-4 shadow-xl mb-5 text-center transition-colors ${
              feedback === 'correct'
                ? 'border-emerald-500 bg-emerald-50'
                : feedback === 'wrong'
                  ? 'border-rose-500 bg-rose-50'
                  : 'border-sky-300'
            }`}
          >
            <div
              dir="rtl"
              lang="ar"
              className="font-arabic text-5xl sm:text-7xl font-bold text-slate-900 leading-relaxed py-3 select-none"
            >
              {currentQuestion.arabic}
            </div>
            <button
              type="button"
              onClick={() => playQ(currentQuestion)}
              className="min-h-[44px] px-4 py-2 rounded-2xl bg-sky-100 hover:bg-sky-200 border-2 border-sky-300 text-sky-900 font-black text-xs inline-flex items-center gap-1.5"
            >
              <Volume2 className="w-4 h-4" aria-hidden="true" />
              <span>Putar Ulang Suara</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {options.map((opt, idx) => (
              <button
                key={opt}
                type="button"
                disabled={feedback !== null}
                onClick={() => handleAnswer(opt)}
                className="min-h-[56px] p-4 rounded-2xl border-4 border-sky-200 bg-white hover:bg-sky-50 text-slate-900 font-black text-base text-left flex items-center justify-between shadow-md active:scale-98"
              >
                <span className="pr-2 break-words">{opt}</span>
                <span className="w-7 h-7 rounded-xl bg-slate-100 text-slate-700 text-xs flex items-center justify-center shrink-0">
                  {String.fromCharCode(65 + idx)}
                </span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
