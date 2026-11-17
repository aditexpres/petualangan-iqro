import React from 'react';
import type { IqroVolume } from '../data/types';
import { Star, BookOpen, ChevronRight } from 'lucide-react';
import { soundManager } from '../utils/soundEffects';

interface VolumeSelectProps {
  volumes: IqroVolume[];
  onSelectVolume: (volume: IqroVolume) => void;
  stageStars: Record<string, number>;
}

export const VolumeSelect: React.FC<VolumeSelectProps> = ({
  volumes,
  onSelectVolume,
  stageStars
}) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Hero Welcome Banner */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 rounded-3xl p-6 sm:p-8 text-white shadow-xl mb-8 relative overflow-hidden border-4 border-amber-300">
        <div className="absolute -right-6 -bottom-6 text-8xl opacity-30 select-none" aria-hidden="true">
          📖
        </div>
        <div className="relative z-10 max-w-lg">
          <div className="inline-flex items-center gap-2 bg-black/20 px-3 py-1 rounded-full text-xs sm:text-sm font-bold mb-3 border border-white/40">
            <BookOpen className="w-4 h-4 text-amber-100" aria-hidden="true" />
            <span>Game Belajar Membaca Al-Qur'an</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-2 drop-shadow-md">
            Pilih Jilid Iqro!
          </h1>
          <p className="text-white text-sm sm:text-base font-semibold leading-relaxed">
            Mulai dari pengenalan huruf Hijaiyah dasar di Iqro 1 hingga lancar dan mahir membaca Al-Qur'an di Iqro 6!
          </p>
        </div>
      </div>

      {/* Grid of Volumes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {volumes.map((vol) => {
          let earnedStars = 0;
          const maxStars = vol.stages.length * 3;
          vol.stages.forEach((stg) => {
            earnedStars += stageStars[stg.id] || 0;
          });

          return (
            <button
              key={vol.id}
              type="button"
              onClick={() => {
                soundManager.playClick();
                onSelectVolume(vol);
              }}
              className="group w-full text-left bg-white rounded-3xl p-5 shadow-lg border-4 border-sky-200 hover:border-sky-400 hover:shadow-2xl transition-all duration-200 transform hover:-translate-y-1 relative flex flex-col justify-between"
            >
              <div className="w-full">
                {/* Top Badge & Icon */}
                <div className="flex items-center justify-between mb-3">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-sky-100 to-indigo-100 flex items-center justify-center text-3xl border-2 border-sky-200 shadow-sm group-hover:scale-110 transition-transform" aria-hidden="true">
                    {vol.icon}
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-black text-white ${vol.badgeColor} shadow-sm`}>
                    {vol.title}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <h2 className="text-xl font-extrabold text-gray-800 mb-1 group-hover:text-sky-700 transition-colors">
                  {vol.title}
                </h2>
                <p className="text-xs font-bold text-sky-800 mb-2">
                  {vol.subtitle}
                </p>
                <p className="text-xs text-gray-600 font-medium line-clamp-2 mb-4 leading-relaxed">
                  {vol.description}
                </p>
              </div>

              {/* Bottom Footer: Stages and Stars */}
              <div className="w-full pt-3 border-t-2 border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs font-bold text-gray-600">
                  <BookOpen className="w-4 h-4 text-sky-600" aria-hidden="true" />
                  <span>{vol.stages.length} Tahap</span>
                </div>

                <div className="flex items-center gap-1 text-xs font-black text-amber-800 bg-amber-100 px-2.5 py-1 rounded-full border border-amber-300">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" aria-hidden="true" />
                  <span>{earnedStars}/{maxStars}</span>
                </div>

                <div className="w-9 h-9 rounded-full bg-sky-600 text-white flex items-center justify-center group-hover:bg-sky-700 transition-colors shadow" aria-hidden="true">
                  <ChevronRight className="w-5 h-5" />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
