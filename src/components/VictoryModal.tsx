import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Star, Trophy, RotateCcw, ArrowRight, Home } from 'lucide-react';
import { soundManager } from '../utils/soundEffects';

interface VictoryModalProps {
  score: number;
  stars: number;
  stageTitle: string;
  onNextStage?: () => void;
  onReplay: () => void;
  onHome: () => void;
}

export const VictoryModal: React.FC<VictoryModalProps> = ({
  score,
  stars,
  stageTitle,
  onNextStage,
  onReplay,
  onHome
}) => {
  useEffect(() => {
    soundManager.playVictory();

    // Trigger confetti fireworks
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });

    const timeout = setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0 }
      });
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 1 }
      });
    }, 300);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-sm w-full border-4 border-amber-300 shadow-2xl text-center animate-pulse-subtle relative overflow-hidden">
        {/* Banner header */}
        <div className="text-5xl mb-2">🎉</div>
        <h2 className="text-2xl font-black text-gray-800">
          Masya Allah, Hebat!
        </h2>
        <p className="text-xs font-bold text-gray-500 mb-4">
          Kamu telah menyelesaikan {stageTitle}
        </p>

        {/* Stars Earned */}
        <div className="flex justify-center items-center gap-2 mb-5">
          {[1, 2, 3].map((starIdx) => (
            <div
              key={starIdx}
              className={`transform transition-all duration-300 ${
                starIdx <= stars
                  ? 'scale-110 text-amber-400 fill-amber-400 drop-shadow-md'
                  : 'scale-90 text-gray-300 fill-gray-200'
              }`}
            >
              <Star className="w-10 h-10 sm:w-12 sm:h-12" />
            </div>
          ))}
        </div>

        {/* Score Box */}
        <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-3 mb-6 flex items-center justify-center gap-2">
          <Trophy className="w-5 h-5 text-amber-600" />
          <span className="text-sm font-black text-amber-900">
            Total Nilai: +{score} Poin
          </span>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2.5">
          {onNextStage && (
            <button
              onClick={() => {
                soundManager.playClick();
                onNextStage();
              }}
              className="w-full btn-kid-green py-3.5 px-4 text-white font-black text-sm sm:text-base rounded-2xl flex items-center justify-center gap-2"
            >
              <span>Tahap Selanjutnya</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          )}

          <button
            onClick={() => {
              soundManager.playClick();
              onReplay();
            }}
            className="w-full btn-kid-blue py-3 px-4 text-white font-black text-sm rounded-2xl flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Mainkan Lagi</span>
          </button>

          <button
            onClick={() => {
              soundManager.playClick();
              onHome();
            }}
            className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-extrabold text-sm py-2.5 px-4 rounded-2xl flex items-center justify-center gap-2 transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Pilih Tahap Lain</span>
          </button>
        </div>
      </div>
    </div>
  );
};
