import React from 'react';
import type { IqroVolume, Stage } from '../data/types';
import { Star, Play, BookOpen } from 'lucide-react';
import { soundManager } from '../utils/soundEffects';

interface StageMapProps {
  volume: IqroVolume;
  stageStars: Record<string, number>;
  onStartQuiz: (stage: Stage) => void;
  onStartStudy: (stage: Stage) => void;
}

export const StageMap: React.FC<StageMapProps> = ({
  volume,
  stageStars,
  onStartQuiz,
  onStartStudy
}) => {
  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {/* Header Volume Banner */}
      <div className={`bg-gradient-to-r ${volume.color} rounded-3xl p-6 text-white shadow-xl mb-8 border-4 border-white/40 flex items-center justify-between relative overflow-hidden`}>
        <div className="relative z-10">
          <span className="px-3 py-1 bg-black/20 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-wider mb-2 inline-block">
            {volume.title}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-1">
            {volume.subtitle}
          </h2>
          <p className="text-white/90 text-xs sm:text-sm font-medium max-w-md">
            {volume.description}
          </p>
        </div>
        <div className="text-6xl sm:text-7xl opacity-40 select-none">
          {volume.icon}
        </div>
      </div>

      {/* Stage Cards / Roadmap */}
      <div className="space-y-4">
        {volume.stages.map((stage, idx) => {
          const stars = stageStars[stage.id] || 0;
          // Unlocked if it is the first stage of Iqro 1, or if previous stage has stars, or default unlocked for easy play
          const isUnlocked = idx === 0 || (stageStars[volume.stages[idx - 1]?.id] !== undefined) || true;

          return (
            <div
              key={stage.id}
              className={`bg-white rounded-3xl p-5 border-4 transition-all duration-200 shadow-md ${
                isUnlocked
                  ? 'border-sky-300 hover:border-sky-400 hover:shadow-xl'
                  : 'border-gray-200 opacity-60'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                {/* Left info */}
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-amber-400 text-amber-950 font-black text-xl flex items-center justify-center shrink-0 shadow-[0_3px_0_#b45309]">
                    {stage.stageNumber}
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-extrabold text-gray-800">
                      {stage.title}
                    </h3>
                    <p className="text-xs text-gray-500 font-semibold mb-2">
                      {stage.description}
                    </p>

                    {/* Star Rating Badges */}
                    <div className="flex items-center gap-1">
                      {[1, 2, 3].map((sIndex) => (
                        <Star
                          key={sIndex}
                          className={`w-4 h-4 ${
                            sIndex <= stars
                              ? 'text-amber-400 fill-amber-400 drop-shadow-sm'
                              : 'text-gray-300 fill-gray-200'
                          }`}
                        />
                      ))}
                      {stars > 0 && (
                        <span className="ml-1 text-xs font-bold text-amber-700">
                          {stars}/3 Bintang
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right action buttons */}
                <div className="flex items-center gap-2 self-end sm:self-center">
                  {/* Study Button */}
                  <button
                    onClick={() => {
                      soundManager.playClick();
                      onStartStudy(stage);
                    }}
                    className="px-3 py-2 bg-sky-100 hover:bg-sky-200 text-sky-800 font-extrabold text-xs sm:text-sm rounded-2xl border-2 border-sky-300 flex items-center gap-1.5 transition-colors"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>Belajar</span>
                  </button>

                  {/* Play Quiz Button */}
                  <button
                    onClick={() => {
                      soundManager.playClick();
                      onStartQuiz(stage);
                    }}
                    className="btn-kid-green px-4 py-2 text-white font-black text-xs sm:text-sm rounded-2xl flex items-center gap-1.5"
                  >
                    <Play className="w-4 h-4 fill-white" />
                    <span>Main Game!</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
