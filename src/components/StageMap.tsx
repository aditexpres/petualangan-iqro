import React from 'react';
import type { IqroVolume, Stage } from '../data/types';
import { isVolumeCompleted } from '../utils/profileStorage';
import { Star, Play, BookOpen, Headphones, Award } from 'lucide-react';
import { soundManager } from '../utils/soundEffects';

interface StageMapProps {
  volume: IqroVolume;
  stageStars: Record<string, number>;
  onStartQuiz: (stage: Stage) => void;
  onStartListenQuiz: (stage: Stage) => void;
  onStartStudy: (stage: Stage) => void;
  onOpenCertificate: (volume: IqroVolume) => void;
}

export const StageMap: React.FC<StageMapProps> = ({
  volume,
  stageStars,
  onStartQuiz,
  onStartListenQuiz,
  onStartStudy,
  onOpenCertificate,
}) => {
  const completed = isVolumeCompleted(volume, stageStars);

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {/* Header Volume Banner */}
      <div className={`bg-gradient-to-r ${volume.color} rounded-3xl p-6 text-white shadow-xl mb-6 border-4 border-white/40 flex items-center justify-between relative overflow-hidden`}>
        <div className="relative z-10">
          <span className="px-3 py-1 bg-black/25 rounded-full text-xs font-bold uppercase tracking-wider mb-2 inline-block">
            {volume.title}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold mb-1">
            {volume.subtitle}
          </h1>
          <p className="text-white/95 text-xs sm:text-sm font-medium max-w-md">
            {volume.description}
          </p>
        </div>
        <div className="text-6xl sm:text-7xl opacity-40 select-none" aria-hidden="true">
          {volume.icon}
        </div>
      </div>

      {/* Volume Certificate Banner when all 3 stages have >= 1 star */}
      {completed && (
        <div className="bg-amber-50 border-4 border-amber-300 rounded-3xl p-4 sm:p-5 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-amber-200 text-amber-900 flex items-center justify-center shrink-0">
              <Award className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-black text-amber-950">
                Selamat! Semua Tahap {volume.title} Selesai
              </h2>
              <p className="text-xs font-semibold text-amber-900">
                Piagam kelulusanmu sudah siap dicetak atau diunduh sebagai PNG.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              soundManager.playClick();
              onOpenCertificate(volume);
            }}
            className="min-h-[48px] btn-kid-amber px-4 py-2.5 rounded-2xl text-amber-950 font-black text-xs sm:text-sm shrink-0"
          >
            Lihat &amp; Unduh Piagam
          </button>
        </div>
      )}

      {/* Stage Cards / Roadmap */}
      <div className="space-y-4">
        {volume.stages.map((stage) => {
          const stars = stageStars[stage.id] || 0;

          return (
            <div
              key={stage.id}
              className="bg-white rounded-3xl p-5 border-4 border-sky-300 hover:border-sky-400 hover:shadow-xl transition-all duration-200 shadow-md space-y-4"
            >
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-400 text-amber-950 font-black text-xl flex items-center justify-center shrink-0 shadow-[0_3px_0_#b45309]">
                  {stage.stageNumber}
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-extrabold text-gray-900">
                    {stage.title}
                  </h2>
                  <p className="text-xs text-gray-700 font-semibold mb-2">
                    {stage.description}
                  </p>

                  {/* Star Rating Badges */}
                  <div className="flex items-center gap-1">
                    {[1, 2, 3].map((sIndex) => (
                      <Star
                        key={sIndex}
                        aria-hidden="true"
                        className={`w-4 h-4 ${
                          sIndex <= stars
                            ? 'text-amber-400 fill-amber-400 drop-shadow-sm'
                            : 'text-gray-300 fill-gray-200'
                        }`}
                      />
                    ))}
                    {stars > 0 && (
                      <span className="ml-1 text-xs font-bold text-amber-900">
                        {stars}/3 Bintang
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons: Belajar, Kuis Baca, Tebak Suara */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    onStartStudy(stage);
                  }}
                  className="min-h-[48px] px-4 py-2.5 bg-sky-100 hover:bg-sky-200 text-sky-900 font-extrabold text-xs sm:text-sm rounded-2xl border-2 border-sky-300 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  <span>Belajar</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    onStartQuiz(stage);
                  }}
                  className="min-h-[48px] btn-kid-green px-4 py-2.5 text-white font-black text-xs sm:text-sm rounded-2xl flex items-center justify-center gap-1.5"
                >
                  <Play className="w-4 h-4 fill-white" aria-hidden="true" />
                  <span>Kuis Baca</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    onStartListenQuiz(stage);
                  }}
                  className="min-h-[48px] btn-kid-blue px-4 py-2.5 text-white font-black text-xs sm:text-sm rounded-2xl flex items-center justify-center gap-1.5"
                >
                  <Headphones className="w-4 h-4" aria-hidden="true" />
                  <span>Tebak Suara</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
