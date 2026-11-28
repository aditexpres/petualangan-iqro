import React, { useState, useEffect, useCallback } from 'react';
import { X, RefreshCw, Wifi, WifiOff, ExternalLink, Download, Globe } from 'lucide-react';
import {
  APP_VERSION,
  GITHUB_PAGES_URL,
  GITHUB_RELEASES_URL,
  detectRuntimePlatform,
  getRuntimeKind,
} from '../utils/appVersion';
import {
  checkForUpdates,
  installTauriUpdateInApp,
  applyPwaUpdateNow,
  subscribePwaUpdate,
} from '../utils/appUpdater';
import type { AvailableUpdateInfo } from '../utils/appUpdater';
import { soundManager } from '../utils/soundEffects';

interface AboutVersionModalProps {
  isOnline: boolean;
  initialUpdateInfo?: AvailableUpdateInfo | null;
  onClose: () => void;
}

export const AboutVersionModal: React.FC<AboutVersionModalProps> = ({
  isOnline,
  initialUpdateInfo = null,
  onClose,
}) => {
  const [status, setStatus] = useState<'idle' | 'checking' | 'up-to-date' | 'update-available' | 'installing' | 'error'>(
    initialUpdateInfo?.available ? 'update-available' : 'idle'
  );
  const [updateInfo, setUpdateInfo] = useState<AvailableUpdateInfo | null>(initialUpdateInfo);
  const [errorMessage, setErrorMessage] = useState('');
  const [installProgress, setInstallProgress] = useState(0);
  const [installLabel, setInstallLabel] = useState('');
  const [pwaReady, setPwaReady] = useState(false);

  const platformName = detectRuntimePlatform();
  const runtimeKind = getRuntimeKind();

  useEffect(() => {
    return subscribePwaUpdate((ready) => {
      setPwaReady(ready);
      if (ready) {
        setStatus((prev) => (prev === 'idle' ? 'update-available' : prev));
      }
    });
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && status !== 'installing') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, status]);

  const handleCheckUpdates = useCallback(async () => {
    soundManager.playClick();
    if (!isOnline) {
      setStatus('error');
      setErrorMessage('Perangkat sedang offline. Sambungkan ke internet untuk memeriksa pembaruan.');
      return;
    }

    setStatus('checking');
    setErrorMessage('');
    try {
      const result = await checkForUpdates();
      setUpdateInfo(result);
      if (result.available || result.pwaUpdateReady) {
        setStatus('update-available');
      } else {
        setStatus('up-to-date');
      }
    } catch {
      setStatus('error');
      setErrorMessage('Tidak dapat menghubungi server GitHub saat ini. Coba lagi beberapa saat.');
    }
  }, [isOnline]);

  const handleDirectInstallOrDownload = async () => {
    soundManager.playClick();
    if (runtimeKind === 'tauri' && updateInfo?.supportsTauriInstall) {
      setStatus('installing');
      setInstallProgress(0);
      setInstallLabel('Menghubungi server pembaruan...');
      try {
        await installTauriUpdateInApp((pct, label) => {
          setInstallProgress(pct);
          setInstallLabel(label);
        });
      } catch {
        setStatus('error');
        setErrorMessage('Gagal memasang pembaruan otomatis. Anda dapat mengunduh installer dari halaman Rilis GitHub.');
      }
      return;
    }

    if (runtimeKind === 'web' && (pwaReady || updateInfo?.pwaUpdateReady)) {
      const applied = applyPwaUpdateNow();
      if (!applied) {
        window.location.reload();
      }
      return;
    }

    const url = updateInfo?.directDownloadUrl || updateInfo?.releaseUrl || GITHUB_RELEASES_URL;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-modal-title"
      className="fixed inset-0 z-50 bg-slate-900/65 flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget && status !== 'installing') onClose();
      }}
    >
      <div className="bg-white rounded-3xl max-w-md w-full border-4 border-sky-300 shadow-2xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-3 pb-3 border-b-2 border-slate-100">
          <div className="flex items-center gap-2.5">
            <img
              src="./favicon.svg"
              alt=""
              width={40}
              height={40}
              aria-hidden="true"
              className="w-10 h-10 rounded-xl shrink-0 shadow-sm"
            />
            <div>
              <h2 id="about-modal-title" className="text-lg font-black text-slate-900">
                Tentang &amp; Update Aplikasi
              </h2>
              <p className="text-xs font-bold text-slate-600">Petualangan Iqro v{APP_VERSION}</p>
            </div>
          </div>

          <button
            type="button"
            disabled={status === 'installing'}
            onClick={onClose}
            aria-label="Tutup dialog tentang aplikasi"
            className="min-h-[44px] min-w-[44px] rounded-2xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-800 flex items-center justify-center"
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
                isOnline ? 'bg-emerald-100 text-emerald-900' : 'bg-amber-100 text-amber-950'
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

        {/* Live Web Demo Link */}
        <div className="bg-teal-50 border-2 border-teal-200 rounded-2xl p-3.5 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="text-xs font-black text-teal-950">Coba Langsung di Web (GitHub Pages)</div>
            <div className="text-[11px] font-semibold text-teal-900 truncate">{GITHUB_PAGES_URL}</div>
          </div>
          <a
            href={GITHUB_PAGES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[40px] px-3 py-1.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-black text-xs inline-flex items-center gap-1 shrink-0"
          >
            <Globe className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Buka Web</span>
          </a>
        </div>

        {/* Update Status States */}
        {status === 'checking' && (
          <div className="p-3 rounded-2xl bg-sky-50 border-2 border-sky-200 text-xs font-bold text-sky-900" role="status">
            Memeriksa pembaruan terbaru...
          </div>
        )}

        {status === 'up-to-date' && (
          <div className="p-3 rounded-2xl bg-emerald-50 border-2 border-emerald-300 text-xs font-bold text-emerald-950" role="status">
            Aplikasi sudah menggunakan versi terbaru (v{APP_VERSION}).
          </div>
        )}

        {status === 'installing' && (
          <div className="p-3.5 rounded-2xl bg-sky-50 border-2 border-sky-300 space-y-2" role="status">
            <div className="flex items-center justify-between text-xs font-black text-sky-950">
              <span>{installLabel}</span>
              <span>{installProgress}%</span>
            </div>
            <div className="w-full h-3 bg-sky-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-600 transition-all duration-200"
                style={{ width: `${installProgress}%` }}
              />
            </div>
          </div>
        )}

        {status === 'update-available' && (
          <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-400 space-y-3" role="status">
            <div>
              <div className="text-sm font-black text-amber-950">
                Pembaruan Tersedia{updateInfo?.latestVersion ? `: v${updateInfo.latestVersion}` : ''}
              </div>
              <p className="text-xs font-semibold text-amber-900 mt-0.5">
                {runtimeKind === 'tauri' && updateInfo?.supportsTauriInstall
                  ? 'Siap diunduh dan dipasang otomatis langsung dari dalam aplikasi.'
                  : runtimeKind === 'web' && (pwaReady || updateInfo?.pwaUpdateReady)
                    ? 'Versi web terbaru sudah siap diterapkan.'
                    : runtimeKind === 'android'
                      ? 'Ketuk tombol di bawah untuk mengunduh APK versi terbaru dan memasangnya.'
                      : 'Unduh file pembaruan versi terbaru untuk perangkat Anda.'}
              </p>
            </div>

            <button
              type="button"
              onClick={handleDirectInstallOrDownload}
              className="w-full min-h-[48px] btn-kid-green py-3 px-4 rounded-2xl text-white font-black text-xs sm:text-sm inline-flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>
                {runtimeKind === 'tauri' && updateInfo?.supportsTauriInstall
                  ? 'Update & Mulai Ulang Sekarang'
                  : runtimeKind === 'web' && (pwaReady || updateInfo?.pwaUpdateReady)
                    ? 'Terapkan Update Web Sekarang'
                    : updateInfo?.directFileName
                      ? `Unduh Update (${updateInfo.directFileName})`
                      : 'Unduh Versi Terbaru'}
              </span>
            </button>
          </div>
        )}

        {status === 'error' && (
          <div className="p-3 rounded-2xl bg-rose-50 border-2 border-rose-300 text-xs font-bold text-rose-900" role="alert">
            {errorMessage}
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
          <button
            type="button"
            onClick={handleCheckUpdates}
            disabled={status === 'checking' || status === 'installing'}
            className="flex-1 min-h-[48px] btn-kid-blue disabled:opacity-50 py-3 px-4 rounded-2xl text-white font-black text-xs sm:text-sm inline-flex items-center justify-center gap-1.5"
          >
            <RefreshCw className={`w-4 h-4 ${status === 'checking' ? 'animate-spin' : ''}`} aria-hidden="true" />
            <span>Cek Update Sekarang</span>
          </button>

          <a
            href={GITHUB_RELEASES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] px-4 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-black text-xs sm:text-sm inline-flex items-center justify-center gap-1.5"
          >
            <span>Semua Rilis</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
};
