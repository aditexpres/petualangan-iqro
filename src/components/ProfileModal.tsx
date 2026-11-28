import React, { useState, useEffect } from 'react';
import { X, Plus, Trash2, Check, Flame, Star, Trophy, Edit3 } from 'lucide-react';
import type { ChildProfile, ProfilesStore } from '../utils/profileStorage';
import {
  PROFILE_AVATARS,
  getEffectiveStreak,
  getLast7DaysActivity,
} from '../utils/profileStorage';
import { soundManager } from '../utils/soundEffects';

interface ProfileModalProps {
  store: ProfilesStore;
  activeProfile: ChildProfile;
  onSelectProfile: (profileId: string) => void;
  onAddProfile: (name: string, avatar: string) => void;
  onRenameProfile: (profileId: string, name: string, avatar: string) => void;
  onDeleteProfile: (profileId: string) => void;
  onClose: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  store,
  activeProfile,
  onSelectProfile,
  onAddProfile,
  onRenameProfile,
  onDeleteProfile,
  onClose,
}) => {
  const [newName, setNewName] = useState('');
  const [newAvatar, setNewAvatar] = useState<string>(PROFILE_AVATARS[1]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editAvatar, setEditAvatar] = useState<string>(PROFILE_AVATARS[0]);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const effectiveStreak = getEffectiveStreak(activeProfile);
  const weekDots = getLast7DaysActivity(activeProfile);

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) {
      setFormError('Masukkan nama panggilan anak terlebih dahulu.');
      return;
    }
    soundManager.playClick();
    onAddProfile(trimmed, newAvatar);
    setNewName('');
    setFormError('');
  };

  const handleStartEdit = (profile: ChildProfile) => {
    soundManager.playClick();
    setEditingId(profile.id);
    setEditName(profile.name);
    setEditAvatar(profile.avatar);
    setConfirmDeleteId(null);
  };

  const handleSaveEdit = (profileId: string) => {
    const trimmed = editName.trim();
    if (!trimmed) return;
    soundManager.playClick();
    onRenameProfile(profileId, trimmed, editAvatar);
    setEditingId(null);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
      className="fixed inset-0 z-50 bg-slate-900/65 flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto border-4 border-sky-300 shadow-2xl p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3 pb-4 border-b-2 border-slate-100">
          <div>
            <h2 id="profile-modal-title" className="text-xl font-black text-slate-900">
              Profil Belajar Anak &amp; Streak Harian
            </h2>
            <p className="text-xs font-semibold text-slate-600">
              Progres bintang, bacaan sulit, dan piagam tersimpan terpisah untuk tiap anak.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              soundManager.playClick();
              onClose();
            }}
            aria-label="Tutup jendela profil"
            className="min-h-[44px] min-w-[44px] rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Active Profile Streak Summary */}
        <div className="mt-4 bg-amber-50 border-2 border-amber-300 rounded-2xl p-4">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2.5">
              <span className="text-3xl" aria-hidden="true">{activeProfile.avatar}</span>
              <div>
                <div className="text-sm font-black text-slate-900">{activeProfile.name}</div>
                <div className="text-xs font-bold text-amber-800 flex items-center gap-1">
                  <Flame className="w-4 h-4 text-orange-600" aria-hidden="true" />
                  <span>
                    {effectiveStreak > 0
                      ? `${effectiveStreak} hari belajar berturut-turut`
                      : 'Selesaikan 1 kuis hari ini untuk memulai streak'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1.5" aria-label="Kalender belajar 7 hari terakhir">
            {weekDots.map((dot) => (
              <div
                key={dot.dateStr}
                className={`rounded-xl py-1.5 px-1 text-center border-2 ${
                  dot.isActive
                    ? 'bg-emerald-500 border-emerald-600 text-white'
                    : dot.isToday
                      ? 'bg-white border-amber-400 text-amber-900'
                      : 'bg-white/70 border-amber-200 text-slate-600'
                }`}
              >
                <div className="text-[10px] font-extrabold">{dot.label}</div>
                <div className="text-xs font-black mt-0.5" aria-hidden="true">
                  {dot.isActive ? '✓' : dot.isToday ? '•' : '-'}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* List of Profiles */}
        <div className="mt-5">
          <h3 className="text-sm font-black text-slate-800 mb-2.5">
            Pilih Profil ({store.profiles.length})
          </h3>
          <div className="space-y-2.5">
            {store.profiles.map((prof) => {
              const isSelected = prof.id === activeProfile.id;
              const stars = Object.values(prof.stageStars).reduce((a, b) => a + b, 0);
              const streak = getEffectiveStreak(prof);
              const isEditing = editingId === prof.id;

              if (isEditing) {
                return (
                  <div
                    key={prof.id}
                    className="p-3.5 rounded-2xl border-2 border-sky-400 bg-sky-50 space-y-3"
                  >
                    <div>
                      <label htmlFor={`edit-name-${prof.id}`} className="block text-xs font-black text-slate-800 mb-1">
                        Ubah Nama Anak
                      </label>
                      <input
                        id={`edit-name-${prof.id}`}
                        type="text"
                        maxLength={24}
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="w-full min-h-[44px] px-3 py-2 rounded-xl border-2 border-sky-300 bg-white text-slate-900 font-bold text-sm"
                      />
                    </div>
                    <div className="flex flex-wrap gap-2" role="group" aria-label="Pilih avatar profil">
                      {PROFILE_AVATARS.map((av) => (
                        <button
                          key={av}
                          type="button"
                          onClick={() => setEditAvatar(av)}
                          aria-label={`Avatar ${av}`}
                          aria-pressed={editAvatar === av}
                          className={`min-h-[44px] min-w-[44px] rounded-xl text-xl border-2 transition-all ${
                            editAvatar === av
                              ? 'bg-amber-100 border-amber-500 scale-105'
                              : 'bg-white border-slate-200 hover:border-sky-300'
                          }`}
                        >
                          {av}
                        </button>
                      ))}
                    </div>
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="min-h-[44px] px-4 py-2 rounded-xl bg-white border-2 border-slate-300 text-slate-700 font-bold text-xs"
                      >
                        Batal
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSaveEdit(prof.id)}
                        className="min-h-[44px] px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs flex items-center gap-1"
                      >
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>Simpan</span>
                      </button>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={prof.id}
                  className={`rounded-2xl border-2 p-3 flex items-center justify-between gap-2 transition-colors ${
                    isSelected
                      ? 'bg-sky-50 border-sky-500'
                      : 'bg-white border-slate-200 hover:border-sky-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      soundManager.playClick();
                      onSelectProfile(prof.id);
                    }}
                    className="flex-1 min-h-[48px] flex items-center gap-3 text-left"
                  >
                    <span className="w-11 h-11 rounded-2xl bg-white border-2 border-sky-200 flex items-center justify-center text-2xl shrink-0" aria-hidden="true">
                      {prof.avatar}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-black text-slate-900 text-sm truncate">{prof.name}</span>
                        {isSelected && (
                          <span className="px-2 py-0.5 rounded-full text-[11px] font-black bg-sky-600 text-white">
                            Aktif
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-600 mt-0.5">
                        <span className="inline-flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" aria-hidden="true" />
                          {stars} Bintang
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Trophy className="w-3.5 h-3.5 text-indigo-600" aria-hidden="true" />
                          {prof.totalScore} Poin
                        </span>
                        {streak > 0 && (
                          <span className="inline-flex items-center gap-1 text-orange-700">
                            <Flame className="w-3.5 h-3.5 text-orange-600" aria-hidden="true" />
                            {streak} Hari
                          </span>
                        )}
                      </div>
                    </div>
                  </button>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleStartEdit(prof)}
                      aria-label={`Ubah profil ${prof.name}`}
                      className="min-h-[44px] min-w-[44px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center"
                    >
                      <Edit3 className="w-4 h-4" aria-hidden="true" />
                    </button>

                    {store.profiles.length > 1 && (
                      confirmDeleteId === prof.id ? (
                        <button
                          type="button"
                          onClick={() => {
                            soundManager.playClick();
                            onDeleteProfile(prof.id);
                            setConfirmDeleteId(null);
                          }}
                          className="min-h-[44px] px-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-black text-xs"
                        >
                          Hapus?
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(prof.id)}
                          aria-label={`Hapus profil ${prof.name}`}
                          className="min-h-[44px] min-w-[44px] rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 flex items-center justify-center"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      )
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Add New Profile Form */}
        <form onSubmit={handleCreateSubmit} className="mt-5 pt-4 border-t-2 border-slate-100 space-y-3">
          <h3 className="text-sm font-black text-slate-800">Tambah Profil Anak Baru</h3>
          <div>
            <label htmlFor="new-profile-name" className="block text-xs font-extrabold text-slate-700 mb-1">
              Nama Anak
            </label>
            <input
              id="new-profile-name"
              type="text"
              maxLength={24}
              value={newName}
              onChange={(e) => {
                setNewName(e.target.value);
                if (formError) setFormError('');
              }}
              placeholder="Contoh: Aisyah atau Zaid"
              className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl border-2 border-slate-300 bg-white text-slate-900 font-bold text-sm"
            />
            {formError && (
              <p className="text-xs font-bold text-rose-700 mt-1" role="alert">
                {formError}
              </p>
            )}
          </div>

          <div>
            <span className="block text-xs font-extrabold text-slate-700 mb-1.5">Pilih Karakter</span>
            <div className="flex flex-wrap gap-2">
              {PROFILE_AVATARS.map((av) => (
                <button
                  key={av}
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    setNewAvatar(av);
                  }}
                  aria-label={`Pilih avatar ${av}`}
                  aria-pressed={newAvatar === av}
                  className={`min-h-[46px] min-w-[46px] rounded-xl text-2xl border-2 transition-all ${
                    newAvatar === av
                      ? 'bg-amber-100 border-amber-500 scale-105'
                      : 'bg-slate-50 border-slate-200 hover:border-sky-300'
                  }`}
                >
                  {av}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full min-h-[48px] btn-kid-green py-3 px-4 text-white font-black text-sm rounded-2xl flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" aria-hidden="true" />
            <span>Tambah Profil Anak</span>
          </button>
        </form>
      </div>
    </div>
  );
};
