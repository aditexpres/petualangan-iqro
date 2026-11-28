import React from 'react';
import { Volume2, VolumeX, Star, Heart, ArrowLeft, Trophy, Settings } from 'lucide-react';
import { soundManager } from '../utils/soundEffects';

export type AppView = 'volumes' | 'stages' | 'study' | 'quiz' | 'makhraj' | 'difficult' | 'writing' | 'speed';

interface NavbarProps {
  currentView: AppView;
  onBack: () => void;
  title?: string;
  totalStars: number;
  totalScore: number;
  lives?: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenSettings: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onBack,
  title,
  totalStars,
  totalScore,
  lives,
  soundEnabled,
  onToggleSound,
  onOpenSettings,
}) => {
  return (
    <header
      className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b-4 border-sky-300 px-3.5 pb-3 sm:px-6 shadow-md transition-all"
      style={{ paddingTop: 'max(22px, env(safe-area-inset-top, 22px))' }}
    >
      <div className="max-w-4xl mx-auto flex items-center justify-between gap-2">
        {/* Left: Back button or Logo */}
        <div className="flex items-center gap-2 min-w-0">
          {currentView !== 'volumes' ? (
            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                onBack();
              }}
              className="p-2.5 sm:px-4 sm:py-2.5 min-h-[46px] min-w-[46px] bg-amber-400 hover:bg-amber-500 text-amber-950 font-black rounded-2xl flex items-center justify-center gap-1.5 shadow-[0_4px_0_#b45309] active:translate-y-1 active:shadow-none active:scale-95 transition-all shrink-0"
              aria-label="Kembali"
            >
              <ArrowLeft className="w-6 h-6 text-amber-950" aria-hidden="true" />
              <span className="hidden sm:inline text-sm font-black">Kembali</span>
            </button>
          ) : (
            <div className="flex items-center gap-2.5 py-0.5">
              <img
                src="./favicon.svg"
                alt=""
                width={40}
                height={40}
                aria-hidden="true"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl shrink-0 shadow-sm"
              />
              <span className="font-black text-sky-900 text-base sm:text-xl tracking-tight truncate">
                Petualangan Iqro
              </span>
            </div>
          )}

          {title && currentView !== 'volumes' && (
            <span className="hidden md:inline-block px-3 py-1 bg-sky-100 text-sky-900 font-bold text-sm rounded-full border border-sky-300 truncate max-w-[260px]">
              {title}
            </span>
          )}
        </div>

        {/* Center: Lives (if in quiz or difficult review mode) */}
        {(currentView === 'quiz' || currentView === 'difficult') && typeof lives === 'number' && (
          <div
            className="flex items-center gap-1.5 bg-rose-100 px-3 py-2 min-h-[42px] rounded-full border-2 border-rose-300 shadow-inner shrink-0"
            aria-label={`Sisa nyawa ${lives} dari 3`}
          >
            {[1, 2, 3].map((heartIndex) => (
              <Heart
                key={heartIndex}
                aria-hidden="true"
                className={`w-5 h-5 sm:w-6 sm:h-6 transition-all transform ${
                  heartIndex <= lives
                    ? 'text-rose-600 fill-rose-600 scale-100'
                    : 'text-gray-300 fill-gray-200 scale-90 opacity-60'
                }`}
              />
            ))}
          </div>
        )}

        {/* Right: Stars, Score, Settings, Sound toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <div className="flex items-center gap-1 bg-amber-50 border-2 border-amber-300 px-2.5 sm:px-3 py-1.5 min-h-[42px] rounded-full text-amber-900 font-black text-xs sm:text-sm shadow-sm">
            <Star className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500 fill-amber-400" aria-hidden="true" />
            <span>{totalStars}</span>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 bg-purple-50 border-2 border-purple-300 px-3 py-1.5 min-h-[42px] rounded-full text-purple-900 font-black text-xs sm:text-sm shadow-sm">
            <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" aria-hidden="true" />
            <span>{totalScore}</span>
          </div>

          {currentView === 'volumes' && (
            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                onOpenSettings();
              }}
              className="p-2.5 min-h-[46px] min-w-[46px] rounded-2xl bg-slate-100 hover:bg-slate-200 border-2 border-slate-300 text-slate-800 flex items-center justify-center transition-colors shadow-sm"
              aria-label="Pengaturan Orang Tua"
            >
              <Settings className="w-5 h-5" aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              soundManager.playClick();
              onToggleSound();
            }}
            className={`p-2.5 min-h-[46px] min-w-[46px] rounded-2xl font-bold flex items-center justify-center transition-all shadow-sm active:scale-95 ${
              soundEnabled
                ? 'bg-emerald-100 text-emerald-900 border-2 border-emerald-300 hover:bg-emerald-200'
                : 'bg-gray-100 text-gray-700 border-2 border-gray-300 hover:bg-gray-200'
            }`}
            aria-label={soundEnabled ? 'Matikan Suara' : 'Nyalakan Suara'}
          >
            {soundEnabled ? <Volume2 className="w-6 h-6" aria-hidden="true" /> : <VolumeX className="w-6 h-6" aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
};
