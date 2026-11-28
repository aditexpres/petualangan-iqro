import React from 'react';
import type { IqroVolume } from '../data/types';
import type { ChildProfile } from '../utils/profileStorage';
import {
  getEffectiveStreak,
  getLast7DaysActivity,
  isVolumeCompleted,
  getVolumeStars,
} from '../utils/profileStorage';
import { APP_VERSION } from '../utils/appVersion';
import {
  Star,
  BookOpen,
  ChevronRight,
  Flame,
  Users,
  Image,
  BookmarkCheck,
  Award,
  PenTool,
  Lock,
  Info,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { soundManager } from '../utils/soundEffects';

import type { AvailableUpdateInfo } from '../utils/appUpdater';

interface VolumeSelectProps {
  volumes: IqroVolume[];
  activeProfile: ChildProfile;
  isOnline: boolean;
  updateAvailableInfo: AvailableUpdateInfo | null;
  onSelectVolume: (volume: IqroVolume) => void;
  onOpenProfiles: () => void;
  onOpenMakhraj: () => void;
  onOpenWriting: () => void;
  onStartDifficultPractice: () => void;
  onOpenCertificate: (volume: IqroVolume) => void;
  onOpenParentSettings: () => void;
  onOpenAboutVersion: () => void;
}

export const VolumeSelect: React.FC<VolumeSelectProps> = ({
  volumes,
  activeProfile,
  isOnline,
  updateAvailableInfo,
  onSelectVolume,
  onOpenProfiles,
  onOpenMakhraj,
  onOpenWriting,
  onStartDifficultPractice,
  onOpenCertificate,
  onOpenParentSettings,
  onOpenAboutVersion,
}) => {
  const effectiveStreak = getEffectiveStreak(activeProfile);
  const weekDots = getLast7DaysActivity(activeProfile);
  const difficultCount = activeProfile.difficultQuestionIds.length;
  const writtenCount = activeProfile.writtenLetters.filter((item) => !item.startsWith('conn-')).length;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Update Banner when new version is ready */}
      {updateAvailableInfo?.available && (
        <div className="bg-amber-50 border-4 border-amber-400 rounded-3xl p-4 mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md">
          <div>
            <div className="text-sm font-black text-amber-950">
              Update Aplikasi Tersedia (v{updateAvailableInfo.latestVersion})
            </div>
            <p className="text-xs font-semibold text-amber-900">
              Versi baru siap dipasang langsung dari dalam aplikasi.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              soundManager.playClick();
              onOpenAboutVersion();
            }}
            className="min-h-[46px] btn-kid-green px-4 py-2 rounded-2xl text-white font-black text-xs sm:text-sm shrink-0"
          >
            Update Sekarang
          </button>
        </div>
      )}
      {/* Child Profile & Daily Streak Card */}
      <section
        aria-label="Profil Anak dan Streak Harian"
        className="bg-white rounded-3xl p-4 sm:p-5 border-4 border-sky-200 shadow-md mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="flex items-center gap-3.5">
          <div className="w-14 h-14 rounded-2xl bg-amber-100 border-2 border-amber-300 flex items-center justify-center text-3xl shrink-0" aria-hidden="true">
            {activeProfile.avatar}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-base sm:text-lg font-black text-slate-900">
                Halo, {activeProfile.name}!
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-orange-100 border border-orange-300 text-orange-900 text-xs font-black">
                <Flame className="w-3.5 h-3.5 text-orange-600" aria-hidden="true" />
                {effectiveStreak > 0 ? `${effectiveStreak} Hari Beruntun` : 'Streak: 0 Hari'}
              </span>
            </div>
            <div className="flex items-center gap-1.5 mt-1.5" aria-label="Aktivitas 7 hari terakhir">
              {weekDots.map((dot) => (
                <span
                  key={dot.dateStr}
                  title={dot.dateStr}
                  className={`inline-flex items-center justify-center w-7 h-6 rounded-lg text-[10px] font-black border ${
                    dot.isActive
                      ? 'bg-emerald-600 text-white border-emerald-700'
                      : dot.isToday
                        ? 'bg-amber-100 text-amber-950 border-amber-400'
                        : 'bg-slate-100 text-slate-600 border-slate-200'
                  }`}
                >
                  {dot.label[0]}
                </span>
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            soundManager.playClick();
            onOpenProfiles();
          }}
          className="min-h-[48px] px-4 py-2.5 rounded-2xl bg-sky-100 hover:bg-sky-200 text-sky-900 border-2 border-sky-300 font-black text-xs sm:text-sm inline-flex items-center justify-center gap-2 shrink-0 transition-colors"
        >
          <Users className="w-4 h-4" aria-hidden="true" />
          <span>Ganti / Tambah Profil</span>
        </button>
      </section>

      {/* Hero Welcome Banner */}
      <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl mb-6 relative overflow-hidden border-4 border-amber-300">
        <div className="absolute -right-6 -bottom-6 text-8xl opacity-25 select-none" aria-hidden="true">
          📖
        </div>
        <div className="relative z-10 max-w-lg">
          <div className="inline-flex items-center gap-2 bg-black/25 px-3 py-1 rounded-full text-xs sm:text-sm font-bold mb-3 border border-white/40">
            <BookOpen className="w-4 h-4 text-amber-100" aria-hidden="true" />
            <span>Game Belajar Membaca Al-Qur&apos;an</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-2 drop-shadow-md">
            Pilih Jilid Iqro!
          </h1>
          <p className="text-white text-sm sm:text-base font-semibold leading-relaxed">
            Mulai dari pengenalan huruf Hijaiyah dasar di Iqro 1 hingga lancar dan mahir membaca Al-Qur&apos;an di Iqro 6!
          </p>
        </div>
      </div>

      {/* Special Learning Modes: Galeri Makhraj, Latihan Menulis & Kotak Bacaan Sulit */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-7">
        <button
          type="button"
          onClick={() => {
            soundManager.playClick();
            onOpenMakhraj();
          }}
          className="w-full min-h-[80px] text-left bg-white hover:bg-teal-50 rounded-3xl p-4 border-4 border-teal-300 shadow-md flex items-center justify-between gap-3 transition-all"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center shrink-0 border-2 border-teal-200">
              <Image className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-black text-slate-900 truncate">
                Galeri Makhraj
              </h2>
              <p className="text-xs font-semibold text-slate-700">
                31 kartu letak keluar huruf &amp; audio
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-teal-800 shrink-0" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => {
            soundManager.playClick();
            onOpenWriting();
          }}
          className="w-full min-h-[80px] text-left bg-white hover:bg-amber-50 rounded-3xl p-4 border-4 border-amber-300 shadow-md flex items-center justify-between gap-3 transition-all"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-900 flex items-center justify-center shrink-0 border-2 border-amber-200">
              <PenTool className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h2 className="text-sm sm:text-base font-black text-slate-900 truncate">
                  Latihan Menulis
                </h2>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-amber-500 text-amber-950 shrink-0">
                  {writtenCount}/29
                </span>
              </div>
              <p className="text-xs font-semibold text-slate-700">
                Huruf tunggal berpanah &amp; huruf sambung
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-amber-800 shrink-0" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => {
            soundManager.playClick();
            onStartDifficultPractice();
          }}
          className={`w-full min-h-[80px] text-left rounded-3xl p-4 border-4 shadow-md flex items-center justify-between gap-3 transition-all ${
            difficultCount > 0
              ? 'bg-white hover:bg-rose-50 border-rose-300'
              : 'bg-white hover:bg-emerald-50 border-emerald-200'
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 border-2 ${
                difficultCount > 0
                  ? 'bg-rose-100 text-rose-800 border-rose-200'
                  : 'bg-emerald-100 text-emerald-800 border-emerald-200'
              }`}
            >
              <BookmarkCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h2 className="text-sm sm:text-base font-black text-slate-900 truncate">
                  Bacaan Sulit
                </h2>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-black shrink-0 ${
                    difficultCount > 0
                      ? 'bg-rose-600 text-white'
                      : 'bg-emerald-700 text-white'
                  }`}
                >
                  {difficultCount} Soal
                </span>
              </div>
              <p className="text-xs font-semibold text-slate-700">
                {difficultCount > 0
                  ? 'Ulangi bacaan yang perlu dilatih'
                  : 'Semua jawaban sudah lancar'}
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-700 shrink-0" aria-hidden="true" />
        </button>
      </div>

      {/* Grid of Volumes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {volumes.map((vol) => {
          const { earned: earnedStars, max: maxStars } = getVolumeStars(vol, activeProfile.stageStars);
          const completed = isVolumeCompleted(vol, activeProfile.stageStars);

          return (
            <div
              key={vol.id}
              className="bg-white rounded-3xl p-5 shadow-lg border-4 border-sky-200 hover:border-sky-400 transition-all duration-200 flex flex-col justify-between gap-3"
            >
              <button
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  onSelectVolume(vol);
                }}
                className="group w-full text-left flex-1 flex flex-col justify-between"
              >
                <div className="w-full">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-sky-100 to-indigo-100 flex items-center justify-center text-3xl border-2 border-sky-200 shadow-sm group-hover:scale-105 transition-transform" aria-hidden="true">
                      {vol.icon}
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-black text-white ${vol.badgeColor} shadow-sm`}>
                      {vol.title}
                    </span>
                  </div>

                  <h2 className="text-xl font-extrabold text-gray-900 mb-1 group-hover:text-sky-800 transition-colors">
                    {vol.title}
                  </h2>
                  <p className="text-xs font-bold text-sky-900 mb-2">
                    {vol.subtitle}
                  </p>
                  <p className="text-xs text-gray-700 font-medium line-clamp-2 mb-4 leading-relaxed">
                    {vol.description}
                  </p>
                </div>

                <div className="w-full pt-3 border-t-2 border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-gray-700">
                    <BookOpen className="w-4 h-4 text-sky-700" aria-hidden="true" />
                    <span>{vol.stages.length} Tahap</span>
                  </div>

                  <div className="flex items-center gap-1 text-xs font-black text-amber-900 bg-amber-100 px-2.5 py-1 rounded-full border border-amber-300">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" aria-hidden="true" />
                    <span>{earnedStars}/{maxStars}</span>
                  </div>

                  <div className="w-9 h-9 rounded-full bg-sky-700 text-white flex items-center justify-center group-hover:bg-sky-800 transition-colors shadow" aria-hidden="true">
                    <ChevronRight className="w-5 h-5" />
                  </div>
                </div>
              </button>

              {completed && (
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    onOpenCertificate(vol);
                  }}
                  className="w-full min-h-[44px] py-2 px-3 rounded-2xl bg-amber-100 hover:bg-amber-200 border-2 border-amber-300 text-amber-950 font-black text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Award className="w-4 h-4 text-amber-700" aria-hidden="true" />
                  <span>Unduh Piagam Lulus {vol.title}</span>
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer Status & Tools */}
      <footer className="mt-8 bg-white/90 rounded-3xl p-4 border-2 border-sky-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-extrabold text-slate-700">
          {isOnline ? (
            <span className="inline-flex items-center gap-1.5 text-emerald-900 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-200">
              <Wifi className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Online (Audio &amp; Kartu Makhraj Tersedia Offline)</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-amber-950 bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
              <WifiOff className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Mode Offline Aktif (Siap Belajar 100%)</span>
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => {
              soundManager.playClick();
              onOpenParentSettings();
            }}
            className="min-h-[44px] px-3.5 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-black text-xs inline-flex items-center gap-1.5"
          >
            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Orang Tua &amp; Cadangan</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundManager.playClick();
              onOpenAboutVersion();
            }}
            className="min-h-[44px] px-3.5 py-2 rounded-2xl bg-sky-100 hover:bg-sky-200 text-sky-900 font-black text-xs inline-flex items-center gap-1.5"
          >
            <Info className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Tentang &amp; Cek Versi v{APP_VERSION}</span>
          </button>
        </div>
      </footer>
    </div>
  );
};
