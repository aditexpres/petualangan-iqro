import React, { useState, useEffect } from 'react';
import { X, RefreshCw, Wifi, WifiOff, ExternalLink, Info } from 'lucide-react';
import {
  APP_VERSION,
  GITHUB_LATEST_API_URL,
  GITHUB_RELEASES_URL,
  detectRuntimePlatform,
} from '../utils/appVersion';
import { soundManager } from '../utils/soundEffects';

interface AboutVersionModalProps {
  isOnline: boolean;
  onClose: () => void;
}

interface ReleaseCheckState {
  status: 'idle' | 'loading' | 'up-to-date' | 'update-available' | 'error';
  latestVersion?: string;
  releaseUrl?: string;
  message?: string;
}

function normalizeTag(tag: string): string {
  return tag.trim().replace(/^v/i, '');
}

function compareSemver(current: string, latest: string): number {
  const cParts = normalizeTag(current).split('.').map((n) => parseInt(n, 10) || 0);
  const lParts = normalizeTag(latest).split('.').map((n) => parseInt(n, 10) || 0);
  for (let i = 0; i < Math.max(cParts.length, lParts.length); i++) {
    const a = cParts[i] || 0;
    const b = lParts[i] || 0;
    if (b > a) return 1;
    if (b < a) return -1;
  }
  return 0;
}

export const AboutVersionModal: React.FC<AboutVersionModalProps> = ({ isOnline, onClose }) => {
  const [checkState, setCheckState] = useState<ReleaseCheckState>({ status: 'idle' });
  const platformName = detectRuntimePlatform();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleCheckUpdates = async () => {
    soundManager.playClick();
    if (!isOnline) {
      setCheckState({
        status: 'error',
        message: 'Perangkat sedang offline. Sambungkan ke internet untuk memeriksa pembaruan di GitHub Releases.',
      });
      return;
    }

    setCheckState({ status: 'loading' });
    try {
      const res = await fetch(GITHUB_LATEST_API_URL, {
        headers: { Accept: 'application/vnd.github+json' },
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data = (await res.json()) as { tag_name?: string; html_url?: string };
      const latestTag = data.tag_name || '';
      const releaseUrl = data.html_url || GITHUB_RELEASES_URL;

      if (!latestTag) {
        throw new Error('Tag rilis tidak ditemukan');
      }

      if (compareSemver(APP_VERSION, latestTag) > 0) {
        setCheckState({
          status: 'update-available',
          latestVersion: normalizeTag(latestTag),
          releaseUrl,
          message: `Versi baru v${normalizeTag(latestTag)} sudah tersedia di GitHub Releases!`,
        });
      } else {
        setCheckState({
          status: 'up-to-date',
          latestVersion: normalizeTag(latestTag),
          releaseUrl,
          message: `Aplikasi sudah menggunakan versi terbaru (v${APP_VERSION}).`,
        });
      }
    } catch {
      setCheckState({
        status: 'error',
        message: 'Tidak dapat menghubungi GitHub saat ini. Silakan periksa koneksi atau buka halaman rilis secara manual.',
      });
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-modal-title"
      className="fixed inset-0 z-50 bg-slate-900/65 flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-3xl max-w-md w-full border-4 border-sky-300 shadow-2xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-3 pb-3 border-b-2 border-slate-100">
          <div className="flex items-center gap-2.5">
            <Info className="w-6 h-6 text-sky-800" aria-hidden="true" />
            <div>
              <h2 id="about-modal-title" className="text-lg font-black text-slate-900">
                Tentang &amp; Cek Versi
              </h2>
              <p className="text-xs font-bold text-slate-600">Petualangan Iqro v{APP_VERSION}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup dialog tentang aplikasi"
            className="min-h-[44px] min-w-[44px] rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center justify-center"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Status & Environment */}
        <div className="bg-slate-50 border-2 border-slate-200 rounded-2xl p-4 space-y-2 text-xs sm:text-sm">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-600">Versi Terpasang</span>
            <span className="font-black text-slate-900">v{APP_VERSION}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-600">Platform</span>
            <span className="font-black text-slate-900">{platformName}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-600">Status Jaringan</span>
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-black ${
                isOnline
                  ? 'bg-emerald-100 text-emerald-900'
                  : 'bg-amber-100 text-amber-950'
              }`}
            >
              {isOnline ? (
                <>
                  <Wifi className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Online</span>
                </>
              ) : (
                <>
                  <WifiOff className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Offline (Siap Belajar)</span>
                </>
              )}
            </span>
          </div>
        </div>

        <div className="bg-sky-50 border-2 border-sky-200 rounded-2xl p-3.5 text-xs font-semibold text-slate-800 leading-relaxed">
          Berisi 6 Jilid Iqro (18 tahap, 2.700 soal + audio MP3 offline), 31 kartu anatomi makhraj, latihan menulis 29 huruf Hijaiyah, serta font Arab dan Latin offline.
        </div>

        {/* Update Check Result */}
        {checkState.status === 'loading' && (
          <div className="p-3 rounded-2xl bg-sky-50 border-2 border-sky-200 text-xs font-bold text-sky-900">
            Memeriksa rilis terbaru di GitHub...
          </div>
        )}
        {checkState.status === 'up-to-date' && (
          <div className="p-3 rounded-2xl bg-emerald-50 border-2 border-emerald-300 text-xs font-bold text-emerald-950">
            {checkState.message}
          </div>
        )}
        {checkState.status === 'update-available' && (
          <div className="p-3.5 rounded-2xl bg-amber-50 border-2 border-amber-400 space-y-2">
            <p className="text-xs font-black text-amber-950">{checkState.message}</p>
            <a
              href={checkState.releaseUrl || GITHUB_RELEASES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-amber-950 font-black text-xs inline-flex items-center gap-1.5"
            >
              <span>Unduh Versi Terbaru</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        )}
        {checkState.status === 'error' && (
          <div className="p-3 rounded-2xl bg-rose-50 border-2 border-rose-300 text-xs font-bold text-rose-900">
            {checkState.message}
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
          <button
            type="button"
            onClick={handleCheckUpdates}
            disabled={checkState.status === 'loading'}
            className="flex-1 min-h-[48px] btn-kid-blue py-3 px-4 rounded-2xl text-white font-black text-xs sm:text-sm inline-flex items-center justify-center gap-1.5"
          >
            <RefreshCw className={`w-4 h-4 ${checkState.status === 'loading' ? 'animate-spin' : ''}`} aria-hidden="true" />
            <span>Cek Versi Terbaru</span>
          </button>

          <a
            href={GITHUB_RELEASES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] px-4 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-black text-xs sm:text-sm inline-flex items-center justify-center gap-1.5"
          >
            <span>Halaman Rilis</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
};
