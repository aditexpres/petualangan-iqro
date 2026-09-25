import React from 'react';
import { Volume2, VolumeX, Star, Heart, ArrowLeft, Trophy } from 'lucide-react';
import { soundManager } from '../utils/soundEffects';

interface NavbarProps {
  currentView: 'volumes' | 'stages' | 'study' | 'quiz';
  onBack: () => void;
  title?: string;
  totalStars: number;
  totalScore: number;
  lives?: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onBack,
  title,
  totalStars,
  totalScore,
  lives,
  soundEnabled,
  onToggleSound
}) => {
  return (
    <header
      className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b-4 border-sky-300 px-3.5 pb-3 sm:px-6 shadow-md transition-all"
      style={{ paddingTop: 'max(22px, env(safe-area-inset-top, 22px))' }}
    >
      <div className="max-w-4xl mx-auto flex items-center justify-between gap-2.5">
        {/* Left: Back button or Logo */}
        <div className="flex items-center gap-2">
          {currentView !== 'volumes' ? (
            <button
              onClick={() => {
                soundManager.playClick();
                onBack();
              }}
              className="p-2.5 sm:px-4 sm:py-2.5 min-h-[46px] min-w-[46px] bg-amber-400 hover:bg-amber-500 text-amber-950 font-black rounded-2xl flex items-center justify-center gap-1.5 shadow-[0_4px_0_#b45309] active:translate-y-1 active:shadow-none active:scale-95 transition-all"
              aria-label="Kembali"
            >
              <ArrowLeft className="w-6 h-6 text-amber-950" />
              <span className="hidden sm:inline text-sm font-black">Kembali</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 py-1">
              <span className="text-2xl sm:text-3xl">🕌</span>
              <span className="font-black text-sky-800 text-base sm:text-xl tracking-tight">
                Petualangan Iqro
              </span>
            </div>
          )}

          {title && currentView !== 'volumes' && (
            <span className="hidden md:inline-block px-3 py-1 bg-sky-100 text-sky-800 font-bold text-sm rounded-full border border-sky-300">
              {title}
            </span>
          )}
        </div>

        {/* Center: Lives (if in quiz mode) */}
        {currentView === 'quiz' && typeof lives === 'number' && (
          <div className="flex items-center gap-1.5 bg-rose-100 px-3.5 py-2 min-h-[42px] rounded-full border-2 border-rose-300 shadow-inner">
            {[1, 2, 3].map((heartIndex) => (
              <Heart
                key={heartIndex}
                className={`w-5 h-5 sm:w-6 sm:h-6 transition-all transform ${
                  heartIndex <= lives
                    ? 'text-rose-500 fill-rose-500 scale-100 animate-pulse'
                    : 'text-gray-300 fill-gray-200 scale-90 opacity-60'
                }`}
              />
            ))}
          </div>
        )}

        {/* Right: Stars, Score, Sound toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Total Stars */}
          <div className="flex items-center gap-1.5 bg-amber-50 border-2 border-amber-300 px-3 py-1.5 min-h-[42px] rounded-full text-amber-800 font-black text-xs sm:text-sm shadow-sm">
            <Star className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500 fill-amber-400" />
            <span>{totalStars}</span>
          </div>

          {/* Total Score */}
          <div className="hidden sm:flex items-center gap-1.5 bg-purple-50 border-2 border-purple-300 px-3 py-1.5 min-h-[42px] rounded-full text-purple-800 font-black text-xs sm:text-sm shadow-sm">
            <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-purple-500" />
            <span>{totalScore}</span>
          </div>

          {/* Sound Toggle */}
          <button
            onClick={() => {
              soundManager.playClick();
              onToggleSound();
            }}
            className={`p-2.5 min-h-[46px] min-w-[46px] rounded-2xl font-bold flex items-center justify-center transition-all shadow-sm active:scale-95 ${
              soundEnabled
                ? 'bg-emerald-100 text-emerald-800 border-2 border-emerald-300 hover:bg-emerald-200'
                : 'bg-gray-100 text-gray-500 border-2 border-gray-300 hover:bg-gray-200'
            }`}
            aria-label={soundEnabled ? 'Matikan Suara' : 'Nyalakan Suara'}
          >
            {soundEnabled ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
          </button>
        </div>
      </div>
    </header>
  );
};
