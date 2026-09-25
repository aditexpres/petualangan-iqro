import fs from 'fs';
import path from 'path';

const content = `import React, { useState, useEffect } from 'react';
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

export const QuizGame: React.FC<QuizGameProps> = ({
  stage,
  lives,
  setLives,
  onFinish,
  onGameOver
}) => {
  // Session questions: 15 questions randomized from stage question bank (150 questions)
  const [sessionQuestions, setSessionQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswerChecked, setIsAnswerChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [combo, setCombo] = useState(0);
  const [score, setScore] = useState(0);
  const [shuffledOptions, setShuffledOptions] = useState<string[]>([]);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [voiceAccent, setVoiceAccent] = useState<'id' | 'ar'>(() => soundManager.getVoiceAccent());

  // Shuffle and pick up to 15 questions on mount or stage change
  useEffect(() => {
    if (stage && stage.questions && stage.questions.length > 0) {
      const pool = [...stage.questions];
      // Fisher-Yates shuffle
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      // Pick up to 15 questions per session
      const selected = pool.slice(0, 15);
      setSessionQuestions(selected);
      setCurrentIndex(0);
      setCombo(0);
      setScore(0);
    }
  }, [stage]);

  const currentQuestion: Question | undefined = sessionQuestions[currentIndex];

  const playQuestionAudio = async () => {
    if (!currentQuestion) return;
    setIsPlayingAudio(true);
    try {
      await soundManager.playArabicAudio(
        currentQuestion.id,
        currentQuestion.phoneticAudioCue || currentQuestion.arabic,
        currentQuestion.correctAnswer
      );
    } finally {
      setIsPlayingAudio(false);
    }
  };

  const toggleVoiceAccent = () => {
    soundManager.playClick();
    const nextAccent = voiceAccent === 'id' ? 'ar' : 'id';
    soundManager.setVoiceAccent(nextAccent);
    setVoiceAccent(nextAccent);
    // Replay audio with newly selected voice accent
    setTimeout(() => {
      playQuestionAudio();
    }, 150);
  };

  // Shuffle options whenever current question changes
  useEffect(() => {
    if (currentQuestion) {
      const opts = [...currentQuestion.options];
      for (let i = opts.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [opts[i], opts[j]] = [opts[j], opts[i]];
      }
      setShuffledOptions(opts);
      setSelectedOption(null);
      setIsAnswerChecked(false);
      setIsCorrect(null);

      // Auto pronounce sound when new question appears
      const timer = setTimeout(() => {
        playQuestionAudio();
      }, 400);

      return () => clearTimeout(timer);
    }
  }, [currentIndex, currentQuestion]);

  const handleSelectOption = (option: string) => {
    if (isAnswerChecked || !currentQuestion) return;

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
      setScore((prev) => prev + pointsEarned);

      setTimeout(() => {
        if (currentIndex + 1 < sessionQuestions.length) {
          setCurrentIndex((prev) => prev + 1);
        } else {
          let stars = 3;
          if (lives === 2) stars = 2;
          if (lives === 1) stars = 1;
          onFinish(score + pointsEarned, stars);
        }
      }, 1300);
    } else {
      soundManager.playWrong();
      soundManager.speakPraise('tryAgain');
      setCombo(0);
      const remainingLives = lives - 1;
      setLives(remainingLives);

      if (remainingLives <= 0) {
        setTimeout(() => {
          onGameOver();
        }, 1200);
      } else {
        setTimeout(() => {
          if (currentIndex + 1 < sessionQuestions.length) {
            setCurrentIndex((prev) => prev + 1);
          } else {
            let stars = Math.max(1, remainingLives);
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
            style={{ width: \`\${progressPercent}%\` }}
          />
        </div>
      </div>

      {/* Combo Badge */}
      {combo > 1 && (
        <div className="flex justify-center mb-3">
          <div className="inline-flex items-center gap-1.5 bg-amber-400 text-amber-950 font-black text-xs px-3 py-1 rounded-full shadow-md animate-bounce">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Combo Beruntun x{combo}! (+{combo * 20} poin)</span>
          </div>
        </div>
      )}

      {/* Main Question Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-4 border-sky-300 shadow-xl mb-6 text-center relative overflow-hidden">
        {/* Top Control Bar: Prompt & Audio Accent Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="inline-block bg-sky-100 text-sky-800 px-3 py-1 rounded-full text-xs sm:text-sm font-extrabold border border-sky-200">
            🎯 Ini bacaannya apa ya?
          </div>

          {/* Voice Accent Switcher */}
          <button
            onClick={toggleVoiceAccent}
            title="Klik untuk mengubah logat suara ejaan"
            className="inline-flex items-center gap-1 bg-amber-50 hover:bg-amber-100 text-amber-900 px-2.5 py-1 rounded-full text-xs font-black border border-amber-300 shadow-sm active:scale-95 transition-all"
          >
            <span>Suara:</span>
            <span>{voiceAccent === 'id' ? '🇮🇩 Ejaan Indonesia' : '🇸🇦 Logat Arab'}</span>
          </button>
        </div>

        {/* Big Arabic Letter / Word Display */}
        <div className="my-2 min-h-[120px] flex items-center justify-center">
          <span className="font-arabic text-6xl sm:text-7xl font-bold text-gray-900 tracking-normal drop-shadow-sm select-none py-2">
            {currentQuestion.arabic}
          </span>
        </div>

        {/* Audio Speaker Button */}
        <div className="flex justify-center mt-2">
          <button
            onClick={() => {
              soundManager.playClick();
              playQuestionAudio();
            }}
            className={\`p-3 rounded-2xl border-2 flex items-center gap-2 font-black text-xs sm:text-sm active:scale-95 transition-all \${
              isPlayingAudio
                ? 'bg-amber-300 text-amber-950 border-amber-400 scale-105 shadow-md ring-4 ring-amber-200'
                : 'bg-sky-100 hover:bg-sky-200 text-sky-700 border-sky-300'
            }\`}
          >
            <Volume2 className={\`w-5 h-5 \${isPlayingAudio ? 'animate-bounce text-amber-900' : ''}\`} />
            <span>
              {isPlayingAudio
                ? 'Memutar Suara... 🔊'
                : voiceAccent === 'id'
                ? 'Dengarkan Ejaan (Indonesia) 🔊'
                : 'Dengarkan Bunyi (Arab) 🔊'}
            </span>
          </button>
        </div>

        {/* Feedback message when answered */}
        {isAnswerChecked && (
          <div
            className={\`mt-4 p-3 rounded-2xl font-black text-sm flex items-center justify-center gap-2 transition-all \${
              isCorrect
                ? 'bg-emerald-100 text-emerald-800 border-2 border-emerald-300'
                : 'bg-rose-100 text-rose-800 border-2 border-rose-300'
            }\`}
          >
            {isCorrect ? (
              <>
                <CheckCircle className="w-5 h-5 text-emerald-600" />
                <span>Masya Allah, Benar Sekali! 🎉</span>
              </>
            ) : (
              <>
                <XCircle className="w-5 h-5 text-rose-600" />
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
              key={idx}
              disabled={isAnswerChecked}
              onClick={() => handleSelectOption(opt)}
              className={\`p-4 rounded-2xl border-4 text-base sm:text-lg font-black shadow-md transition-all duration-150 flex items-center justify-between active:scale-98 \${btnStyle}\`}
            >
              <span className="truncate">{opt}</span>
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
`;

fs.writeFileSync(path.resolve('src/components/QuizGame.tsx'), content, 'utf8');
console.log('QuizGame.tsx successfully updated!');
