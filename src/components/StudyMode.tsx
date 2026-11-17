import React, { useState, useEffect, useRef } from 'react';
import type { Stage, Question } from '../data/types';
import { Volume2, Play, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { soundManager } from '../utils/soundEffects';

interface StudyModeProps {
  stage: Stage;
  onStartQuiz: () => void;
}

const ITEMS_PER_PAGE = 15;

export const StudyMode: React.FC<StudyModeProps> = ({ stage, onStartQuiz }) => {
  const [selectedItem, setSelectedItem] = useState<Question>(stage.questions[0]);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [page, setPage] = useState(0);
  const audioRequestIdRef = useRef(0);

  const totalPages = Math.ceil(stage.questions.length / ITEMS_PER_PAGE);
  const pagedQuestions = stage.questions.slice(page * ITEMS_PER_PAGE, (page + 1) * ITEMS_PER_PAGE);

  useEffect(() => {
    const reqRef = audioRequestIdRef;
    return () => {
      reqRef.current += 1;
      soundManager.stopAll();
    };
  }, []);

  const playItemAudio = async (item: Question) => {
    const reqId = ++audioRequestIdRef.current;
    setIsPlayingAudio(true);
    try {
      await soundManager.playArabicAudio(
        item.id,
        item.phoneticAudioCue || item.arabic,
        item.correctAnswer
      );
    } finally {
      if (audioRequestIdRef.current === reqId) {
        setIsPlayingAudio(false);
      }
    }
  };

  const handleCardClick = (item: Question) => {
    soundManager.playClick();
    setSelectedItem(item);
    playItemAudio(item);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {/* Top Banner */}
      <div className="bg-white rounded-3xl p-5 border-4 border-amber-300 shadow-lg mb-6 text-center">
        <div className="inline-flex items-center gap-1.5 bg-amber-100 text-amber-900 px-3 py-1 rounded-full text-xs font-black mb-2">
          <Sparkles className="w-3.5 h-3.5 text-amber-600" aria-hidden="true" />
          <span>Mode Eksplorasi & Menyimak</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-gray-800">
          {stage.title}
        </h2>
        <p className="text-xs sm:text-sm text-gray-600 font-semibold mt-1">
          Sentuh kartu huruf di bawah untuk mendengarkan bunyi bacaannya!
        </p>
        <p className="text-xs text-sky-700 font-bold mt-1">
          Total {stage.questions.length} pelajaran unik
        </p>
      </div>

      {/* Featured Big Showcase Card */}
      {selectedItem && (
        <div className="bg-gradient-to-b from-sky-100 to-sky-50 rounded-3xl p-6 border-4 border-sky-300 shadow-xl mb-6 text-center relative overflow-hidden">
          <div className="inline-block bg-white/80 px-3 py-1 rounded-full text-xs font-bold text-sky-800 border border-sky-200 mb-3">
            Huruf Pilihan
          </div>

          {/* Big Arabic Text */}
          <div
            dir="rtl"
            lang="ar"
            className="my-4 font-arabic text-5xl sm:text-7xl font-bold text-sky-950 select-text leading-relaxed drop-shadow-sm"
          >
            {selectedItem.arabic}
          </div>

          {/* Indonesian Transliteration */}
          <div className="text-2xl sm:text-3xl font-black text-sky-800 mb-2">
            "{selectedItem.correctAnswer}"
          </div>

          {/* Explanation */}
          {selectedItem.explanation && (
            <p className="text-xs sm:text-sm text-gray-700 font-semibold max-w-md mx-auto mb-4 bg-white/80 p-3 rounded-2xl border border-sky-200">
              💡 {selectedItem.explanation}
            </p>
          )}

          {/* Sound play button */}
          <button
            type="button"
            onClick={() => {
              soundManager.playClick();
              playItemAudio(selectedItem);
            }}
            className={`min-h-[48px] inline-flex items-center gap-2 px-5 py-3 font-black text-sm rounded-2xl transition-all ${
              isPlayingAudio
                ? 'bg-amber-400 text-amber-950 border-2 border-amber-500 scale-105 shadow-md ring-4 ring-amber-200'
                : 'btn-kid-blue text-white'
            }`}
          >
            <Volume2 className={`w-5 h-5 ${isPlayingAudio ? 'animate-bounce text-amber-950' : ''}`} aria-hidden="true" />
            <span>{isPlayingAudio ? 'Sedang Memutar Suara... 🔊' : 'Dengarkan Suara'}</span>
          </button>
        </div>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mb-3 gap-2">
          <button
            type="button"
            onClick={() => {
              soundManager.playClick();
              const nextPage = Math.max(0, page - 1);
              setPage(nextPage);
              setSelectedItem(stage.questions[nextPage * ITEMS_PER_PAGE]);
            }}
            disabled={page === 0}
            className="min-h-[46px] inline-flex items-center gap-1 px-4 py-2 rounded-xl text-xs sm:text-sm font-black border-2 transition-all active:scale-95 disabled:opacity-40 bg-white border-sky-300 text-sky-800 hover:bg-sky-50"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            <span>Sebelumnya</span>
          </button>
          <span className="text-xs sm:text-sm font-black text-gray-700">
            Halaman {page + 1} / {totalPages}
          </span>
          <button
            type="button"
            onClick={() => {
              soundManager.playClick();
              const nextPage = Math.min(totalPages - 1, page + 1);
              setPage(nextPage);
              setSelectedItem(stage.questions[nextPage * ITEMS_PER_PAGE]);
            }}
            disabled={page >= totalPages - 1}
            className="min-h-[46px] inline-flex items-center gap-1 px-4 py-2 rounded-xl text-xs sm:text-sm font-black border-2 transition-all active:scale-95 disabled:opacity-40 bg-white border-sky-300 text-sky-800 hover:bg-sky-50"
          >
            <span>Berikutnya</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Grid of Stage Questions (Paginated) */}
      <h3 className="text-sm font-extrabold text-gray-800 mb-3 flex items-center gap-1.5">
        <span>Daftar Huruf / Bacaan ({page * ITEMS_PER_PAGE + 1} - {Math.min((page + 1) * ITEMS_PER_PAGE, stage.questions.length)}):</span>
      </h3>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 mb-8">
        {pagedQuestions.map((q) => {
          const isSelected = selectedItem?.id === q.id;
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => handleCardClick(q)}
              className={`min-h-[84px] p-3 rounded-2xl border-4 transition-all flex flex-col items-center justify-center gap-1 shadow-sm ${
                isSelected
                  ? 'bg-amber-100 border-amber-400 scale-105 shadow-md ring-4 ring-amber-200'
                  : 'bg-white border-sky-200 hover:border-sky-300 active:scale-95'
              }`}
            >
              <span dir="rtl" lang="ar" className="font-arabic text-2xl sm:text-3xl font-bold text-gray-900 leading-relaxed">
                {q.arabic}
              </span>
              <span className="text-xs font-black text-sky-800 truncate max-w-full">
                {q.correctAnswer}
              </span>
            </button>
          );
        })}
      </div>

      {/* Start Quiz Action Button */}
      <div className="sticky bottom-4 z-20">
        <button
          type="button"
          onClick={() => {
            soundManager.playClick();
            onStartQuiz();
          }}
          className="w-full min-h-[56px] btn-kid-green py-4 px-6 text-white font-black text-base sm:text-lg rounded-3xl flex items-center justify-center gap-2 shadow-2xl"
        >
          <Play className="w-6 h-6 fill-white" aria-hidden="true" />
          <span>Sudah Paham? Ayo Main Kuis Sekarang!</span>
        </button>
      </div>
    </div>
  );
};
