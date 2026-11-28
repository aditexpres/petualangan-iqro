import React, { useState, useEffect } from 'react';
import { X, Lock, Volume2, Download, Upload, Trash2, CheckCircle } from 'lucide-react';
import type { ChildProfile, ProfilesStore } from '../utils/profileStorage';
import { exportProfilesBackupJson, parseProfilesBackupJson } from '../utils/profileStorage';
import { soundManager } from '../utils/soundEffects';

interface ParentSettingsModalProps {
  store: ProfilesStore;
  activeProfile: ChildProfile;
  onImportBackup: (nextStore: ProfilesStore) => void;
  onResetActiveProfile: () => void;
  onClose: () => void;
}

const SPEED_OPTIONS = [
  { rate: 0.75, label: '0.75x (Pelan - Pemula)' },
  { rate: 0.85, label: '0.85x (Agak Pelan)' },
  { rate: 1, label: '1.0x (Normal)' },
  { rate: 1.15, label: '1.15x (Cepat)' },
] as const;

export const ParentSettingsModal: React.FC<ParentSettingsModalProps> = ({
  store,
  activeProfile,
  onImportBackup,
  onResetActiveProfile,
  onClose,
}) => {
  const [challenge] = useState(() => {
    const a = 3 + Math.floor(Math.random() * 7);
    const b = 4 + Math.floor(Math.random() * 6);
    return { a, b, answer: a * b };
  });
  const [unlocked, setUnlocked] = useState(false);
  const [gateInput, setGateInput] = useState('');
  const [gateError, setGateError] = useState('');

  const [audioRate, setAudioRate] = useState(() => soundManager.getPlaybackRate());
  const [statusMessage, setStatusMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleUnlockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = Number(gateInput.trim());
    if (!gateInput.trim() || Number.isNaN(numeric) || numeric !== challenge.answer) {
      setGateError('Jawaban belum tepat. Silakan hitung kembali.');
      return;
    }
    soundManager.playClick();
    setUnlocked(true);
    setGateError('');
  };

  const handleSpeedChange = (rate: number) => {
    soundManager.playClick();
    setAudioRate(rate);
    soundManager.setPlaybackRate(rate);
    setStatusMessage({ type: 'ok', text: `Kecepatan audio diatur ke ${rate}x.` });
  };

  const handleTestAudio = () => {
    soundManager.playArabicAudio('q-1-1-1', 'أَ', 'A');
  };

  const handleExportJson = () => {
    soundManager.playClick();
    const json = exportProfilesBackupJson(store);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const dateStamp = new Date().toISOString().slice(0, 10);
    const fileName = `petualangan-iqro-backup-${dateStamp}.json`;
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    setStatusMessage({ type: 'ok', text: `Cadangan progres berhasil diunduh (${fileName}).` });
  };

  const handleImportJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = parseProfilesBackupJson(text);
      if (!parsed) {
        setStatusMessage({ type: 'err', text: 'File JSON tidak valid atau bukan cadangan Petualangan Iqro.' });
        return;
      }
      onImportBackup(parsed);
      setStatusMessage({
        type: 'ok',
        text: `Berhasil memulihkan ${parsed.profiles.length} profil anak dari file cadangan.`,
      });
    } catch {
      setStatusMessage({ type: 'err', text: 'Gagal membaca file cadangan JSON.' });
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="parent-settings-title"
      className="fixed inset-0 z-50 bg-slate-900/65 flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto border-4 border-sky-300 shadow-2xl p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3 pb-4 border-b-2 border-slate-100">
          <div className="flex items-center gap-2.5">
            <Lock className="w-6 h-6 text-sky-800" aria-hidden="true" />
            <div>
              <h2 id="parent-settings-title" className="text-lg sm:text-xl font-black text-slate-900">
                Halaman Orang Tua &amp; Pengaturan
              </h2>
              <p className="text-xs font-semibold text-slate-600">
                {unlocked
                  ? 'Kelola kecepatan audio, cadangan data, dan reset progres.'
                  : 'Verifikasi khusus orang tua agar pengaturan anak tetap aman.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pengaturan orang tua"
            className="min-h-[44px] min-w-[44px] rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center justify-center"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {!unlocked ? (
          <form onSubmit={handleUnlockSubmit} className="mt-5 space-y-4">
            <div className="bg-sky-50 border-2 border-sky-200 rounded-2xl p-4 text-center">
              <p className="text-xs font-extrabold text-sky-900 mb-1">Pertanyaan Keamanan Orang Tua</p>
              <p className="text-2xl font-black text-slate-900">
                {challenge.a} × {challenge.b} = ?
              </p>
            </div>

            <div>
              <label htmlFor="parent-gate-input" className="block text-xs font-black text-slate-800 mb-1">
                Masukkan Hasil Perkalian
              </label>
              <input
                id="parent-gate-input"
                type="number"
                inputMode="numeric"
                value={gateInput}
                onChange={(e) => {
                  setGateInput(e.target.value);
                  if (gateError) setGateError('');
                }}
                placeholder="Ketik angka jawaban"
                className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border-2 border-slate-300 bg-white text-slate-900 font-bold text-base"
              />
              {gateError && (
                <p className="text-xs font-bold text-rose-700 mt-1" role="alert">
                  {gateError}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full min-h-[48px] btn-kid-blue py-3 px-4 rounded-2xl text-white font-black text-sm"
            >
              Buka Pengaturan
            </button>
          </form>
        ) : (
          <div className="mt-5 space-y-5">
            {statusMessage && (
              <div
                role="status"
                className={`p-3 rounded-2xl border-2 text-xs font-bold flex items-center gap-2 ${
                  statusMessage.type === 'ok'
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                    : 'bg-rose-50 border-rose-300 text-rose-900'
                }`}
              >
                <CheckCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{statusMessage.text}</span>
              </div>
            )}

            {/* Audio Speed Section */}
            <section className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-black text-slate-900">Kecepatan Suara Bacaan</h3>
                <button
                  type="button"
                  onClick={handleTestAudio}
                  className="min-h-[40px] px-3 py-1.5 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-900 font-black text-xs inline-flex items-center gap-1"
                >
                  <Volume2 className="w-4 h-4" aria-hidden="true" />
                  <span>Tes Suara</span>
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {SPEED_OPTIONS.map((opt) => (
                  <button
                    key={opt.rate}
                    type="button"
                    aria-pressed={audioRate === opt.rate}
                    onClick={() => handleSpeedChange(opt.rate)}
                    className={`min-h-[46px] px-3 py-2 rounded-2xl border-2 text-xs font-black transition-colors ${
                      audioRate === opt.rate
                        ? 'bg-sky-700 text-white border-sky-800'
                        : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-sky-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </section>

            {/* Export / Import JSON */}
            <section className="pt-4 border-t-2 border-slate-100 space-y-2.5">
              <h3 className="text-sm font-black text-slate-900">
                Cadangan &amp; Pindah Perangkat (JSON)
              </h3>
              <p className="text-xs font-semibold text-slate-600">
                Ekspor seluruh profil dan bintang anak ke file JSON untuk dipindahkan ke HP, tablet, atau laptop lain.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="min-h-[48px] px-4 py-2.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs inline-flex items-center justify-center gap-1.5"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Unduh Cadangan (.json)</span>
                </button>

                <label className="min-h-[48px] px-4 py-2.5 rounded-2xl bg-sky-100 hover:bg-sky-200 border-2 border-sky-300 text-sky-900 font-black text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  <span>Impor Cadangan (.json)</span>
                  <input
                    type="file"
                    accept=".json,application/json"
                    onChange={handleImportJson}
                    className="sr-only"
                  />
                </label>
              </div>
            </section>

            {/* Reset Active Profile */}
            <section className="pt-4 border-t-2 border-slate-100 space-y-2.5">
              <h3 className="text-sm font-black text-rose-900">
                Reset Progres Profil Aktif ({activeProfile.name})
              </h3>
              <p className="text-xs font-semibold text-slate-600">
                Menghapus seluruh bintang, skor, streak, latihan menulis, dan daftar bacaan sulit untuk {activeProfile.name}.
              </p>

              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="min-h-[48px] px-4 py-2.5 rounded-2xl bg-rose-50 hover:bg-rose-100 border-2 border-rose-300 text-rose-900 font-black text-xs inline-flex items-center gap-1.5"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                  <span>Reset Progres {activeProfile.name}</span>
                </button>
              ) : (
                <div className="bg-rose-50 border-2 border-rose-300 rounded-2xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="text-xs font-black text-rose-950">
                    Yakin hapus semua progres {activeProfile.name}?
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="min-h-[44px] px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-slate-800 font-bold text-xs"
                    >
                      Batal
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        soundManager.playClick();
                        onResetActiveProfile();
                        setConfirmReset(false);
                        setStatusMessage({
                          type: 'ok',
                          text: `Progres untuk ${activeProfile.name} berhasil direset.`,
                        });
                      }}
                      className="min-h-[44px] px-3.5 py-2 rounded-xl bg-rose-700 hover:bg-rose-800 text-white font-black text-xs"
                    >
                      Ya, Reset Sekarang
                    </button>
                  </div>
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    </div>
  );
};
