import React from 'react';
import { RotateCcw, BookOpen, Home } from 'lucide-react';
import { soundManager } from '../utils/soundEffects';

interface GameOverModalProps {
  onRetry: () => void;
  onStudy: () => void;
  onHome: () => void;
}

export const GameOverModal: React.FC<GameOverModalProps> = ({
  onRetry,
  onStudy,
  onHome
}) => {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="gameover-modal-title"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-sm w-full border-4 border-rose-300 shadow-2xl text-center relative overflow-hidden">
        <div className="text-5xl mb-2" aria-hidden="true">💪</div>
        <h2 id="gameover-modal-title" className="text-2xl font-black text-gray-800">
          Ayo Semangat!
        </h2>
        <p className="text-xs sm:text-sm font-semibold text-gray-600 mt-2 mb-6 leading-relaxed">
          Jangan patah semangat ya. Belajar membaca Al-Qur'an bernilai pahala besar di setiap hurufnya!
        </p>

        <div className="space-y-2.5">
          <button
            type="button"
            onClick={() => {
              soundManager.playClick();
              onRetry();
            }}
            className="w-full min-h-[48px] btn-kid-amber py-3.5 px-4 text-amber-950 font-black text-sm sm:text-base rounded-2xl flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" aria-hidden="true" />
            <span>Coba Main Lagi</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundManager.playClick();
              onStudy();
            }}
            className="w-full min-h-[48px] btn-kid-blue py-3 px-4 text-white font-black text-sm rounded-2xl flex items-center justify-center gap-2"
          >
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>Buka Papan Belajar</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundManager.playClick();
              onHome();
            }}
            className="w-full min-h-[48px] bg-gray-100 hover:bg-gray-200 text-gray-800 font-extrabold text-sm py-2.5 px-4 rounded-2xl flex items-center justify-center gap-2 transition-colors"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>Pilih Tahap Lain</span>
          </button>
        </div>
      </div>
    </div>
  );
};
