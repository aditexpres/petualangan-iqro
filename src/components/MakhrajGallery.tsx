import React, { useState, useEffect, useRef } from 'react';
import { Search, Volume2, X, ZoomIn } from 'lucide-react';
import { MAKHRAJ_CARDS, TRAIT_DEFINITIONS } from '../data/makhrajData';
import type { MakhrajCardItem, MakhrajGroup } from '../data/makhrajData';
import { soundManager } from '../utils/soundEffects';

const GROUPS: { id: 'all' | MakhrajGroup; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'Lidah', label: 'Lidah (Al-Lisan)' },
  { id: 'Tenggorokan', label: 'Tenggorokan (Al-Halq)' },
  { id: 'Bibir', label: 'Bibir (Asy-Syafatain)' },
  { id: 'Rongga mulut', label: 'Rongga Mulut (Al-Jauf)' },
];

export const MakhrajGallery: React.FC = () => {
  const [activeGroup, setActiveGroup] = useState<'all' | MakhrajGroup>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCard, setSelectedCard] = useState<MakhrajCardItem | null>(null);
  const [playingCardId, setPlayingCardId] = useState<number | null>(null);
  const audioRequestIdRef = useRef(0);

  useEffect(() => {
    const reqRef = audioRequestIdRef;
    return () => {
      reqRef.current += 1;
      soundManager.stopAll();
    };
  }, []);

  useEffect(() => {
    if (!selectedCard) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCard(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCard]);

  const handlePlaySound = async (item: MakhrajCardItem) => {
    const reqId = ++audioRequestIdRef.current;
    setPlayingCardId(item.id);
    try {
      await soundManager.playArabicAudio(item.audioId, item.char, item.name);
    } finally {
      if (audioRequestIdRef.current === reqId) {
        setPlayingCardId(null);
      }
    }
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredCards = MAKHRAJ_CARDS.filter((item) => {
    const matchGroup = activeGroup === 'all' || item.group === activeGroup;
    const matchQuery =
      !normalizedQuery ||
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.char.includes(normalizedQuery) ||
      item.place.toLowerCase().includes(normalizedQuery);
    return matchGroup && matchQuery;
  });

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border-4 border-teal-300 shadow-lg mb-6">
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mb-1">
          Galeri Anatomi Makhraj Huruf Hijaiyah
        </h1>
        <p className="text-xs sm:text-sm font-semibold text-slate-700 leading-relaxed">
          Pelajari titik keluar suara setiap huruf Al-Qur&apos;an (rujukan anatomi Dr. Syaikh Ayman Rusydi Suwaid) lengkap dengan audio pelafalan dan sifat hurufnya.
        </p>
      </div>

      {/* Controls: Search & Filter Tabs */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border-4 border-sky-200 shadow-md mb-6 space-y-4">
        <div>
          <label htmlFor="makhraj-search" className="block text-xs font-black text-slate-800 mb-1.5">
            Cari Huruf atau Posisi Makhraj
          </label>
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              id="makhraj-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Contoh: Ba, Jim, Qaf, tenggorokan, ع..."
              className="w-full min-h-[48px] pl-10 pr-4 py-2.5 rounded-2xl border-2 border-slate-300 bg-slate-50 text-slate-900 font-bold text-sm"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kelompok makhraj">
          {GROUPS.map((grp) => {
            const count =
              grp.id === 'all'
                ? MAKHRAJ_CARDS.length
                : MAKHRAJ_CARDS.filter((c) => c.group === grp.id).length;
            const isActive = activeGroup === grp.id;
            return (
              <button
                key={grp.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  soundManager.playClick();
                  setActiveGroup(grp.id);
                }}
                className={`min-h-[44px] px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-extrabold border-2 transition-colors ${
                  isActive
                    ? 'bg-teal-700 text-white border-teal-800'
                    : 'bg-slate-100 text-slate-800 border-slate-200 hover:bg-slate-200'
                }`}
              >
                {grp.label} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Empty State */}
      {filteredCards.length === 0 ? (
        <div className="bg-white rounded-3xl p-8 border-4 border-slate-200 text-center shadow-sm">
          <p className="text-base font-black text-slate-800 mb-2">
            Tidak ada huruf yang cocok dengan pencarian &ldquo;{searchQuery}&rdquo;.
          </p>
          <p className="text-xs font-semibold text-slate-600 mb-4">
            Coba hapus kata kunci atau pilih tab &ldquo;Semua&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              soundManager.playClick();
              setSearchQuery('');
              setActiveGroup('all');
            }}
            className="min-h-[48px] px-5 py-2.5 rounded-2xl bg-sky-700 hover:bg-sky-800 text-white font-black text-sm"
          >
            Tampilkan Semua 31 Kartu
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCards.map((item) => {
            const isPlaying = playingCardId === item.id;
            return (
              <article
                key={item.id}
                className="bg-white rounded-3xl border-4 border-sky-200 shadow-md overflow-hidden flex flex-col"
              >
                {/* Header */}
                <div className="p-4 border-b-2 border-slate-100 bg-slate-50 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span
                      dir="rtl"
                      lang="ar"
                      className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-900 font-arabic text-3xl font-bold flex items-center justify-center leading-none border border-teal-200"
                    >
                      {item.char}
                    </span>
                    <div>
                      <h2 className="text-base font-black text-slate-900">{item.name}</h2>
                      <span className="inline-block text-[11px] font-extrabold text-teal-900 bg-teal-100 px-2 py-0.5 rounded-full">
                        {item.group}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handlePlaySound(item)}
                    aria-label={`Dengarkan bunyi huruf ${item.name}`}
                    className={`min-h-[44px] min-w-[44px] rounded-2xl border-2 flex items-center justify-center transition-colors ${
                      isPlaying
                        ? 'bg-amber-300 border-amber-500 text-amber-950'
                        : 'bg-sky-100 hover:bg-sky-200 border-sky-300 text-sky-900'
                    }`}
                  >
                    <Volume2 className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                {/* Anatomy Illustration */}
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    setSelectedCard(item);
                  }}
                  aria-label={`Perbesar gambar anatomi makhraj ${item.name}`}
                  className="relative bg-slate-50 aspect-[4/3] w-full overflow-hidden border-b-2 border-slate-100 group"
                >
                  <img
                    src={`makhraj_cards/${item.filename}`}
                    alt={`Ilustrasi makhraj huruf ${item.name}`}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    className="w-full h-full object-contain bg-white group-hover:scale-105 transition-transform duration-200"
                  />
                  <span className="absolute right-2.5 bottom-2.5 bg-slate-900/80 text-white text-xs font-bold px-2.5 py-1 rounded-xl inline-flex items-center gap-1">
                    <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                    Perbesar
                  </span>
                </button>

                {/* Body */}
                <div className="p-4 flex-1 flex flex-col gap-3">
                  <div>
                    <div className="text-[11px] font-black uppercase tracking-wider text-slate-600 mb-0.5">
                      Titik Keluar Suara
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed">
                      {item.place}
                    </p>
                  </div>

                  {item.traits.length > 0 && (
                    <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                      {item.traits.map((t) => (
                        <span
                          key={t}
                          className="text-[11px] font-extrabold px-2 py-0.5 rounded-lg bg-slate-100 text-slate-800 border border-slate-200"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Detail Modal */}
      {selectedCard && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="makhraj-detail-title"
          className="fixed inset-0 z-50 bg-slate-900/75 flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedCard(null);
          }}
        >
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto border-4 border-teal-300 shadow-2xl">
            <div className="p-4 sm:p-5 border-b-2 border-slate-100 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  dir="rtl"
                  lang="ar"
                  className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-900 font-arabic text-3xl font-bold flex items-center justify-center leading-none"
                >
                  {selectedCard.char}
                </span>
                <div>
                  <h2 id="makhraj-detail-title" className="text-lg sm:text-xl font-black text-slate-900">
                    Makhraj Huruf {selectedCard.name}
                  </h2>
                  <span className="text-xs font-extrabold text-teal-800">{selectedCard.group}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handlePlaySound(selectedCard)}
                  className={`min-h-[44px] px-3.5 py-2 rounded-2xl font-black text-xs sm:text-sm inline-flex items-center gap-1.5 border-2 ${
                    playingCardId === selectedCard.id
                      ? 'bg-amber-300 border-amber-500 text-amber-950'
                      : 'bg-sky-700 hover:bg-sky-800 border-sky-800 text-white'
                  }`}
                >
                  <Volume2 className="w-4 h-4" aria-hidden="true" />
                  <span>{playingCardId === selectedCard.id ? 'Memutar...' : 'Dengarkan'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedCard(null)}
                  aria-label="Tutup detail makhraj"
                  className="min-h-[44px] min-w-[44px] rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center justify-center"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="bg-slate-50 p-4 flex justify-center border-b-2 border-slate-100">
              <img
                src={`makhraj_cards/${selectedCard.filename}`}
                alt={`Diagram anatomi makhraj huruf ${selectedCard.name}`}
                width={selectedCard.width}
                height={selectedCard.height}
                className="max-h-[50vh] w-auto object-contain rounded-2xl bg-white shadow-sm"
              />
            </div>

            <div className="p-5 space-y-4">
              <div>
                <h3 className="text-xs font-black uppercase tracking-wider text-slate-600 mb-1">
                  Tempat Keluar (Makhraj)
                </h3>
                <p className="text-sm sm:text-base font-bold text-slate-900">
                  {selectedCard.place}
                </p>
              </div>

              <div className="bg-teal-50 border-l-4 border-teal-700 p-3.5 rounded-r-2xl">
                <p className="text-xs sm:text-sm font-semibold text-slate-800">
                  {selectedCard.note}
                </p>
              </div>

              {selectedCard.traits.length > 0 && (
                <div>
                  <h3 className="text-xs font-black uppercase tracking-wider text-slate-600 mb-2">
                    Sifat-Sifat Huruf
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedCard.traits.map((trait) => (
                      <div key={trait} className="p-2.5 rounded-xl bg-slate-100 border border-slate-200">
                        <div className="text-xs font-black text-slate-900">{trait}</div>
                        {TRAIT_DEFINITIONS[trait] && (
                          <div className="text-xs font-medium text-slate-700 mt-0.5">
                            {TRAIT_DEFINITIONS[trait]}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
