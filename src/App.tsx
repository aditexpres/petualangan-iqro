import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { App as CapacitorApp } from '@capacitor/app';
import { IQRO_DATA } from './data/iqroLevels';
import type { IqroVolume, Stage, Question } from './data/types';
import {
  loadProfilesStore,
  saveProfilesStore,
  getActiveProfile,
  createDefaultProfile,
  applyDailyStreak,
  isVolumeCompleted,
  getVolumeStars,
  resetProfileProgress,
} from './utils/profileStorage';
import type { ProfilesStore, ChildProfile } from './utils/profileStorage';
import { Navbar } from './components/Navbar';
import type { AppView } from './components/Navbar';
import { VolumeSelect } from './components/VolumeSelect';
import { StageMap } from './components/StageMap';
import { StudyMode } from './components/StudyMode';
import { QuizGame } from './components/QuizGame';
import type { QuizMode } from './components/QuizGame';
import { VictoryModal } from './components/VictoryModal';
import { GameOverModal } from './components/GameOverModal';
import { MakhrajGallery } from './components/MakhrajGallery';
import { ProfileModal } from './components/ProfileModal';
import { CertificateModal } from './components/CertificateModal';
import { WritingPractice } from './components/WritingPractice';
import { SpeedDrill } from './components/SpeedDrill';
import { ParentSettingsModal } from './components/ParentSettingsModal';
import { AboutVersionModal } from './components/AboutVersionModal';
import { checkForUpdates, subscribePwaUpdate } from './utils/appUpdater';
import type { AvailableUpdateInfo } from './utils/appUpdater';
import { APP_VERSION, GITHUB_RELEASES_URL } from './utils/appVersion';
import { soundManager } from './utils/soundEffects';

export function App() {
  const [currentView, setCurrentView] = useState<AppView>('volumes');
  const [selectedVolume, setSelectedVolume] = useState<IqroVolume | null>(null);
  const [selectedStage, setSelectedStage] = useState<Stage | null>(null);
  const [quizMode, setQuizMode] = useState<QuizMode>('read');
  const [quizSessionKey, setQuizSessionKey] = useState(0);
  const historyDepthRef = useRef(0);
  const ignoringPopStateRef = useRef(false);

  // Network online/offline live indicator
  const [isOnline, setIsOnline] = useState(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [updateAvailableInfo, setUpdateAvailableInfo] = useState<AvailableUpdateInfo | null>(null);

  useEffect(() => {
    const goOnline = () => setIsOnline(true);
    const goOffline = () => setIsOnline(false);
    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  useEffect(() => {
    const unsubscribePwa = subscribePwaUpdate((ready) => {
      if (ready) {
        setUpdateAvailableInfo((prev) => ({
          available: true,
          latestVersion: prev?.latestVersion || APP_VERSION,
          releaseUrl: prev?.releaseUrl || GITHUB_RELEASES_URL,
          supportsTauriInstall: prev?.supportsTauriInstall || false,
          pwaUpdateReady: true,
        }));
      }
    });

    if (typeof navigator !== 'undefined' && navigator.onLine) {
      checkForUpdates()
        .then((info) => {
          if (info.available || info.pwaUpdateReady) {
            setUpdateAvailableInfo(info);
          }
        })
        .catch(() => {
          // Silent background update check failure when network/API unavailable
        });
    }

    return unsubscribePwa;
  }, []);

  // Profiles & per-child progress state
  const [profilesStore, setProfilesStore] = useState<ProfilesStore>(() => loadProfilesStore());
  const activeProfile: ChildProfile = getActiveProfile(profilesStore);

  // Modals
  const [showProfilesModal, setShowProfilesModal] = useState(false);
  const [showParentSettingsModal, setShowParentSettingsModal] = useState(false);
  const [showAboutVersionModal, setShowAboutVersionModal] = useState(false);
  const [certificateVolume, setCertificateVolume] = useState<IqroVolume | null>(null);

  // Game state
  const [lives, setLives] = useState(3);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showVictory, setShowVictory] = useState(false);
  const [showGameOver, setShowGameOver] = useState(false);
  const [lastResult, setLastResult] = useState<{ score: number; stars: number }>({ score: 0, stars: 0 });

  // Fast Question lookup map for Difficult Practice box
  const questionByIdMap = useMemo(() => {
    const map = new Map<string, Question>();
    IQRO_DATA.forEach((vol) => {
      vol.stages.forEach((stg) => {
        stg.questions.forEach((q) => map.set(q.id, q));
      });
    });
    return map;
  }, []);

  const difficultStage: Stage = useMemo(() => {
    const questions = activeProfile.difficultQuestionIds
      .map((id) => questionByIdMap.get(id))
      .filter((q): q is Question => Boolean(q));
    return {
      id: 'difficult-box',
      stageNumber: 0,
      title: 'Kotak Latihan Bacaan Sulit',
      description: 'Latih kembali huruf atau bacaan yang pernah salah agar makin lancar.',
      questions,
    };
  }, [activeProfile.difficultQuestionIds, questionByIdMap]);

  const updateActiveProfile = useCallback(
    (updater: (profile: ChildProfile) => ChildProfile) => {
      setProfilesStore((prev) => {
        const updatedProfiles = prev.profiles.map((p) =>
          p.id === prev.activeProfileId ? updater(p) : p
        );
        const nextStore: ProfilesStore = {
          ...prev,
          profiles: updatedProfiles,
        };
        saveProfilesStore(nextStore);
        return nextStore;
      });
    },
    []
  );

  // Calculate total stars for active profile
  const totalStars = Object.values(activeProfile.stageStars).reduce((acc, curr) => acc + curr, 0);

  const syncHistoryBack = useCallback((isPopState: boolean) => {
    if (isPopState) {
      historyDepthRef.current = Math.max(0, historyDepthRef.current - 1);
      return;
    }
    if (historyDepthRef.current > 0) {
      historyDepthRef.current -= 1;
      ignoringPopStateRef.current = true;
      window.history.back();
    }
  }, []);

  const navigateBack = useCallback(
    (isPopState = false) => {
      soundManager.stopAll();

      if (showAboutVersionModal) {
        setShowAboutVersionModal(false);
        return true;
      }

      if (showParentSettingsModal) {
        setShowParentSettingsModal(false);
        return true;
      }

      if (showProfilesModal) {
        setShowProfilesModal(false);
        return true;
      }

      if (certificateVolume) {
        setCertificateVolume(null);
        return true;
      }

      if (showVictory || showGameOver) {
        setShowVictory(false);
        setShowGameOver(false);
        setSelectedStage(null);
        if (currentView === 'difficult') {
          setCurrentView('volumes');
        } else {
          setCurrentView('stages');
        }
        syncHistoryBack(isPopState);
        return true;
      }

      if (currentView === 'writing') {
        setSelectedStage(null);
        setCurrentView(selectedVolume ? 'stages' : 'volumes');
        syncHistoryBack(isPopState);
        return true;
      }

      if (currentView === 'difficult' || currentView === 'makhraj') {
        setSelectedStage(null);
        setCurrentView('volumes');
        syncHistoryBack(isPopState);
        return true;
      }

      if (currentView === 'quiz' || currentView === 'study' || currentView === 'speed') {
        setSelectedStage(null);
        setCurrentView('stages');
        syncHistoryBack(isPopState);
        return true;
      }

      if (currentView === 'stages') {
        setSelectedStage(null);
        setSelectedVolume(null);
        setCurrentView('volumes');
        syncHistoryBack(isPopState);
        return true;
      }

      return false;
    },
    [
      currentView,
      selectedVolume,
      showVictory,
      showGameOver,
      showProfilesModal,
      showParentSettingsModal,
      showAboutVersionModal,
      certificateVolume,
      syncHistoryBack,
    ]
  );

  // Android hardware Back button
  useEffect(() => {
    const backButtonListener = CapacitorApp.addListener('backButton', () => {
      const handled = navigateBack(false);
      if (!handled) {
        CapacitorApp.exitApp();
      }
    });

    return () => {
      backButtonListener.then((listener) => listener.remove());
    };
  }, [navigateBack]);

  // Browser Back button (popstate) & Escape key for modals
  useEffect(() => {
    const onPopState = () => {
      if (ignoringPopStateRef.current) {
        ignoringPopStateRef.current = false;
        return;
      }
      navigateBack(true);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && (showVictory || showGameOver)) {
        navigateBack(false);
      }
    };

    window.addEventListener('popstate', onPopState);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [navigateBack, showVictory, showGameOver]);

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundManager.setSoundEnabled(next);
  };

  const handleSelectVolume = (vol: IqroVolume) => {
    soundManager.stopAll();
    setSelectedVolume(vol);
    setSelectedStage(null);
    setCurrentView('stages');
    historyDepthRef.current += 1;
    window.history.pushState({ view: 'stages' }, '');
  };

  const handleOpenMakhraj = () => {
    soundManager.stopAll();
    setSelectedStage(null);
    setSelectedVolume(null);
    setCurrentView('makhraj');
    historyDepthRef.current += 1;
    window.history.pushState({ view: 'makhraj' }, '');
  };

  const handleOpenWriting = () => {
    soundManager.stopAll();
    setSelectedStage(null);
    setCurrentView('writing');
    historyDepthRef.current += 1;
    window.history.pushState({ view: 'writing' }, '');
  };

  const handleStartDifficultPractice = (replaceHistory = false) => {
    soundManager.stopAll();
    setSelectedVolume(null);
    setSelectedStage(difficultStage);
    setLives(3);
    setQuizMode('read');
    setQuizSessionKey((prev) => prev + 1);
    setCurrentView('difficult');
    if (replaceHistory) {
      window.history.replaceState({ view: 'difficult' }, '');
    } else {
      historyDepthRef.current += 1;
      window.history.pushState({ view: 'difficult' }, '');
    }
  };

  const handleStartStudy = (stage: Stage, replaceHistory = false) => {
    soundManager.stopAll();
    setSelectedStage(stage);
    setCurrentView('study');
    if (replaceHistory) {
      window.history.replaceState({ view: 'study' }, '');
    } else {
      historyDepthRef.current += 1;
      window.history.pushState({ view: 'study' }, '');
    }
  };

  const handleStartSpeedDrill = (stage: Stage) => {
    soundManager.stopAll();
    setSelectedStage(stage);
    setCurrentView('speed');
    historyDepthRef.current += 1;
    window.history.pushState({ view: 'speed' }, '');
  };

  const handleStartQuiz = (stage: Stage, mode: QuizMode = 'read', replaceHistory = false) => {
    soundManager.stopAll();
    setSelectedStage(stage);
    setQuizMode(mode);
    setLives(3);
    setQuizSessionKey((prev) => prev + 1);
    setCurrentView('quiz');
    if (replaceHistory) {
      window.history.replaceState({ view: 'quiz' }, '');
    } else {
      historyDepthRef.current += 1;
      window.history.pushState({ view: 'quiz' }, '');
    }
  };

  const handleWrongAnswer = useCallback(
    (questionId: string) => {
      updateActiveProfile((prof) => {
        if (prof.difficultQuestionIds.includes(questionId)) return prof;
        return {
          ...prof,
          difficultQuestionIds: [...prof.difficultQuestionIds, questionId],
        };
      });
    },
    [updateActiveProfile]
  );

  const handleMasteredQuestion = useCallback(
    (questionId: string) => {
      updateActiveProfile((prof) => ({
        ...prof,
        difficultQuestionIds: prof.difficultQuestionIds.filter((id) => id !== questionId),
      }));
    },
    [updateActiveProfile]
  );

  const handleLetterWrittenMastered = useCallback(
    (char: string) => {
      updateActiveProfile((prof) => {
        if (prof.writtenLetters.includes(char)) return applyDailyStreak(prof);
        const withStreak = applyDailyStreak(prof);
        return {
          ...withStreak,
          writtenLetters: [...withStreak.writtenLetters, char],
        };
      });
    },
    [updateActiveProfile]
  );

  const handleSpeedDrillComplete = useCallback(
    (earnedScore: number) => {
      if (!selectedStage) return;
      updateActiveProfile((prof) => {
        const withStreak = applyDailyStreak(prof);
        const prevBest = withStreak.bestSpeedScore[selectedStage.id] || 0;
        return {
          ...withStreak,
          totalScore: withStreak.totalScore + earnedScore,
          bestSpeedScore: {
            ...withStreak.bestSpeedScore,
            [selectedStage.id]: Math.max(prevBest, earnedScore),
          },
        };
      });
    },
    [selectedStage, updateActiveProfile]
  );

  const handleQuizFinish = (earnedScore: number, earnedStars: number) => {
    setLastResult({ score: earnedScore, stars: earnedStars });
    setShowVictory(true);

    if (currentView === 'difficult') {
      updateActiveProfile((prof) => ({
        ...applyDailyStreak(prof),
        totalScore: prof.totalScore + earnedScore,
      }));
      return;
    }

    if (!selectedStage || !selectedVolume) return;

    updateActiveProfile((prof) => {
      const prevStars = prof.stageStars[selectedStage.id] || 0;
      const bestStars = Math.max(prevStars, earnedStars);
      const nextWithStreak = applyDailyStreak(prof);
      return {
        ...nextWithStreak,
        totalScore: nextWithStreak.totalScore + earnedScore,
        stageStars: {
          ...nextWithStreak.stageStars,
          [selectedStage.id]: bestStars,
        },
      };
    });
  };

  const handleGameOver = () => {
    setShowGameOver(true);
  };

  const handleNextStage = () => {
    if (!selectedVolume || !selectedStage) return;

    setShowVictory(false);
    const currentIndex = selectedVolume.stages.findIndex((s) => s.id === selectedStage.id);

    if (currentIndex >= 0 && currentIndex + 1 < selectedVolume.stages.length) {
      const nextStage = selectedVolume.stages[currentIndex + 1];
      handleStartQuiz(nextStage, quizMode, true);
    } else {
      const nextVolIndex = IQRO_DATA.findIndex((v) => v.id === selectedVolume.id) + 1;
      if (nextVolIndex < IQRO_DATA.length) {
        const nextVol = IQRO_DATA[nextVolIndex];
        setSelectedVolume(nextVol);
        handleStartQuiz(nextVol.stages[0], quizMode, true);
      } else {
        soundManager.stopAll();
        setSelectedStage(null);
        setSelectedVolume(null);
        setCurrentView('volumes');
        if (historyDepthRef.current > 0) {
          const stepsBack = historyDepthRef.current;
          historyDepthRef.current = 0;
          ignoringPopStateRef.current = true;
          window.history.go(-stepsBack);
        }
      }
    }
  };

  // Profile management handlers
  const handleSelectProfile = (profileId: string) => {
    setProfilesStore((prev) => {
      const next = { ...prev, activeProfileId: profileId };
      saveProfilesStore(next);
      return next;
    });
    setShowProfilesModal(false);
  };

  const handleAddProfile = (name: string, avatar: string) => {
    const newProf = createDefaultProfile(name, avatar);
    setProfilesStore((prev) => {
      const next: ProfilesStore = {
        activeProfileId: newProf.id,
        profiles: [...prev.profiles, newProf],
      };
      saveProfilesStore(next);
      return next;
    });
  };

  const handleRenameProfile = (profileId: string, name: string, avatar: string) => {
    setProfilesStore((prev) => {
      const next: ProfilesStore = {
        ...prev,
        profiles: prev.profiles.map((p) =>
          p.id === profileId ? { ...p, name, avatar } : p
        ),
      };
      saveProfilesStore(next);
      return next;
    });
  };

  const handleDeleteProfile = (profileId: string) => {
    setProfilesStore((prev) => {
      if (prev.profiles.length <= 1) return prev;
      const remaining = prev.profiles.filter((p) => p.id !== profileId);
      const nextActive =
        prev.activeProfileId === profileId ? remaining[0].id : prev.activeProfileId;
      const next: ProfilesStore = {
        activeProfileId: nextActive,
        profiles: remaining,
      };
      saveProfilesStore(next);
      return next;
    });
  };

  const handleImportBackup = (importedStore: ProfilesStore) => {
    saveProfilesStore(importedStore);
    setProfilesStore(importedStore);
  };

  const handleResetActiveProfile = () => {
    updateActiveProfile((prof) => resetProfileProgress(prof));
  };

  const handleBack = () => {
    navigateBack(false);
  };

  const getNavTitle = () => {
    if (currentView === 'makhraj') return 'Galeri Makhraj';
    if (currentView === 'writing') return 'Latihan Menulis Hijaiyah';
    if (currentView === 'difficult') return 'Kotak Bacaan Sulit';
    if (currentView === 'speed' && selectedStage) return `${selectedStage.title} (Speed Drill)`;
    if ((currentView === 'study' || currentView === 'quiz') && selectedStage) {
      return quizMode === 'listen' && currentView === 'quiz'
        ? `${selectedStage.title} (Tebak Suara)`
        : selectedStage.title;
    }
    if (currentView === 'stages' && selectedVolume) {
      return selectedVolume.title;
    }
    return undefined;
  };

  const completedVolOnVictory =
    currentView === 'quiz' &&
    selectedVolume &&
    isVolumeCompleted(selectedVolume, activeProfile.stageStars)
      ? selectedVolume
      : null;

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-400 via-sky-200 to-amber-100 flex flex-col font-nunito relative">
      {/* Background playful floating shapes */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 opacity-25" aria-hidden="true">
        <div className="absolute top-10 left-5 text-6xl animate-float">☁️</div>
        <div className="absolute top-40 right-8 text-5xl animate-float" style={{ animationDelay: '1.5s' }}>⭐</div>
        <div className="absolute bottom-20 left-10 text-6xl animate-float" style={{ animationDelay: '2s' }}>🌙</div>
        <div className="absolute bottom-40 right-6 text-5xl animate-float" style={{ animationDelay: '0.8s' }}>✨</div>
      </div>

      {/* Navigation Header */}
      <Navbar
        currentView={currentView}
        onBack={handleBack}
        title={getNavTitle()}
        totalStars={totalStars}
        totalScore={activeProfile.totalScore}
        lives={lives}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenSettings={() => setShowParentSettingsModal(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 relative z-10 pb-8">
        {currentView === 'volumes' && (
          <VolumeSelect
            volumes={IQRO_DATA}
            activeProfile={activeProfile}
            isOnline={isOnline}
            updateAvailableInfo={updateAvailableInfo}
            onSelectVolume={handleSelectVolume}
            onOpenProfiles={() => setShowProfilesModal(true)}
            onOpenMakhraj={handleOpenMakhraj}
            onOpenWriting={handleOpenWriting}
            onStartDifficultPractice={() => handleStartDifficultPractice(false)}
            onOpenCertificate={(vol) => setCertificateVolume(vol)}
            onOpenParentSettings={() => setShowParentSettingsModal(true)}
            onOpenAboutVersion={() => setShowAboutVersionModal(true)}
          />
        )}

        {currentView === 'makhraj' && <MakhrajGallery />}

        {currentView === 'writing' && (
          <WritingPractice
            writtenLetters={activeProfile.writtenLetters}
            onLetterMastered={handleLetterWrittenMastered}
          />
        )}

        {currentView === 'stages' && selectedVolume && (
          <StageMap
            volume={selectedVolume}
            stageStars={activeProfile.stageStars}
            bestSpeedScore={activeProfile.bestSpeedScore}
            onStartQuiz={(stage) => handleStartQuiz(stage, 'read', false)}
            onStartListenQuiz={(stage) => handleStartQuiz(stage, 'listen', false)}
            onStartSpeedDrill={handleStartSpeedDrill}
            onStartStudy={(stage) => handleStartStudy(stage, false)}
            onOpenWriting={handleOpenWriting}
            onOpenCertificate={(vol) => setCertificateVolume(vol)}
          />
        )}

        {currentView === 'study' && selectedStage && (
          <StudyMode
            key={selectedStage.id}
            stage={selectedStage}
            onStartQuiz={() => handleStartQuiz(selectedStage, 'read', true)}
          />
        )}

        {currentView === 'speed' && selectedStage && (
          <SpeedDrill
            key={`speed-${selectedStage.id}`}
            stage={selectedStage}
            bestScore={activeProfile.bestSpeedScore[selectedStage.id] || 0}
            onComplete={handleSpeedDrillComplete}
            onExit={handleBack}
          />
        )}

        {currentView === 'quiz' && selectedStage && (
          <QuizGame
            key={`${selectedStage.id}-${quizMode}-${quizSessionKey}`}
            stage={selectedStage}
            mode={quizMode}
            lives={lives}
            setLives={setLives}
            onWrongAnswer={handleWrongAnswer}
            onFinish={handleQuizFinish}
            onGameOver={handleGameOver}
          />
        )}

        {currentView === 'difficult' && (
          difficultStage.questions.length > 0 ? (
            <QuizGame
              key={`difficult-${quizSessionKey}`}
              stage={difficultStage}
              mode="read"
              isDifficultReview
              lives={lives}
              setLives={setLives}
              onMasteredQuestion={handleMasteredQuestion}
              onFinish={handleQuizFinish}
              onGameOver={handleGameOver}
            />
          ) : (
            <div className="max-w-lg mx-auto px-4 py-10">
              <div className="bg-white rounded-3xl p-6 sm:p-8 border-4 border-emerald-300 shadow-xl text-center">
                <div className="text-5xl mb-3" aria-hidden="true">🌟</div>
                <h1 className="text-2xl font-black text-slate-900 mb-2">
                  Kotak Bacaan Sulit Kosong
                </h1>
                <p className="text-sm font-semibold text-slate-700 leading-relaxed mb-6">
                  Masya Allah, belum ada bacaan sulit yang perlu diulang untuk {activeProfile.name}. Setiap soal yang salah saat bermain kuis akan otomatis masuk ke kotak ini agar mudah dilatih kembali.
                </p>
                <button
                  type="button"
                  onClick={handleBack}
                  className="min-h-[48px] btn-kid-green px-6 py-3 text-white font-black text-sm rounded-2xl"
                >
                  Kembali Pilih Jilid Iqro
                </button>
              </div>
            </div>
          )
        )}
      </main>

      {/* Profile & Streak Modal */}
      {showProfilesModal && (
        <ProfileModal
          store={profilesStore}
          activeProfile={activeProfile}
          onSelectProfile={handleSelectProfile}
          onAddProfile={handleAddProfile}
          onRenameProfile={handleRenameProfile}
          onDeleteProfile={handleDeleteProfile}
          onClose={() => setShowProfilesModal(false)}
        />
      )}

      {/* Parent Settings & JSON Backup Modal */}
      {showParentSettingsModal && (
        <ParentSettingsModal
          store={profilesStore}
          activeProfile={activeProfile}
          onImportBackup={handleImportBackup}
          onResetActiveProfile={handleResetActiveProfile}
          onClose={() => setShowParentSettingsModal(false)}
        />
      )}

      {/* About & Version Checker Modal */}
      {showAboutVersionModal && (
        <AboutVersionModal
          isOnline={isOnline}
          initialUpdateInfo={updateAvailableInfo}
          onClose={() => setShowAboutVersionModal(false)}
        />
      )}

      {/* Certificate Preview & Download Modal */}
      {certificateVolume && (
        <CertificateModal
          volume={certificateVolume}
          starsEarned={getVolumeStars(certificateVolume, activeProfile.stageStars).earned}
          maxStars={getVolumeStars(certificateVolume, activeProfile.stageStars).max}
          defaultChildName={activeProfile.name}
          onClose={() => setCertificateVolume(null)}
        />
      )}

      {/* Victory Celebration Modal */}
      {showVictory && (selectedStage || currentView === 'difficult') && (
        <VictoryModal
          score={lastResult.score}
          stars={lastResult.stars}
          stageTitle={
            currentView === 'difficult'
              ? 'Latihan Bacaan Sulit'
              : selectedStage?.title || ''
          }
          completedVolumeTitle={completedVolOnVictory?.title}
          onOpenCertificate={
            completedVolOnVictory
              ? () => {
                  setShowVictory(false);
                  setCertificateVolume(completedVolOnVictory);
                }
              : undefined
          }
          onNextStage={currentView === 'quiz' ? handleNextStage : undefined}
          onReplay={() => {
            setShowVictory(false);
            if (currentView === 'difficult') {
              handleStartDifficultPractice(true);
            } else if (selectedStage) {
              handleStartQuiz(selectedStage, quizMode, true);
            }
          }}
          onHome={() => {
            navigateBack(false);
          }}
        />
      )}

      {/* Game Over / Retry Modal */}
      {showGameOver && (selectedStage || currentView === 'difficult') && (
        <GameOverModal
          onRetry={() => {
            setShowGameOver(false);
            if (currentView === 'difficult') {
              handleStartDifficultPractice(true);
            } else if (selectedStage) {
              handleStartQuiz(selectedStage, quizMode, true);
            }
          }}
          onStudy={() => {
            setShowGameOver(false);
            if (currentView === 'difficult') {
              navigateBack(false);
            } else if (selectedStage) {
              handleStartStudy(selectedStage, true);
            }
          }}
          onHome={() => {
            navigateBack(false);
          }}
        />
      )}
    </div>
  );
}

export default App;
