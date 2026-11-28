import { useState, useEffect, useCallback, useRef } from 'react';
import { App as CapacitorApp } from '@capacitor/app';
import { IQRO_DATA, loadProgress, saveProgress } from './data/iqroLevels';
import type { IqroVolume, Stage, UserProgress } from './data/iqroLevels';
import { Navbar } from './components/Navbar';
import { VolumeSelect } from './components/VolumeSelect';
import { StageMap } from './components/StageMap';
import { StudyMode } from './components/StudyMode';
import { QuizGame } from './components/QuizGame';
import { VictoryModal } from './components/VictoryModal';
import { GameOverModal } from './components/GameOverModal';
import { soundManager } from './utils/soundEffects';

export function App() {
  const [currentView, setCurrentView] = useState<'volumes' | 'stages' | 'study' | 'quiz'>('volumes');
  const [selectedVolume, setSelectedVolume] = useState<IqroVolume | null>(null);
  const [selectedStage, setSelectedStage] = useState<Stage | null>(null);
  const [quizSessionKey, setQuizSessionKey] = useState(0);
  const historyDepthRef = useRef(0);
  const ignoringPopStateRef = useRef(false);

  // User progress state
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());

  // Game state
  const [lives, setLives] = useState(3);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showVictory, setShowVictory] = useState(false);
  const [showGameOver, setShowGameOver] = useState(false);
  const [lastResult, setLastResult] = useState<{ score: number; stars: number }>({ score: 0, stars: 0 });

  // Calculate total stars
  const totalStars = Object.values(progress.stageStars).reduce((acc, curr) => acc + curr, 0);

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

  const navigateBack = useCallback((isPopState = false) => {
    soundManager.stopAll();

    if (showVictory || showGameOver) {
      setShowVictory(false);
      setShowGameOver(false);
      setSelectedStage(null);
      setCurrentView('stages');
      syncHistoryBack(isPopState);
      return true;
    }

    if (currentView === 'quiz' || currentView === 'study') {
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
  }, [currentView, showVictory, showGameOver, syncHistoryBack]);

  // Android hardware Back button
  useEffect(() => {
    const backButtonListener = CapacitorApp.addListener('backButton', () => {
      const handled = navigateBack(false);
      if (!handled) {
        CapacitorApp.exitApp();
      }
    });

    return () => {
      backButtonListener.then(listener => listener.remove());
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

  const handleStartQuiz = (stage: Stage, replaceHistory = false) => {
    soundManager.stopAll();
    setSelectedStage(stage);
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

  const handleQuizFinish = (earnedScore: number, earnedStars: number) => {
    if (!selectedStage || !selectedVolume) return;

    setLastResult({ score: earnedScore, stars: earnedStars });
    setShowVictory(true);

    const prevStars = progress.stageStars[selectedStage.id] || 0;
    const bestStars = Math.max(prevStars, earnedStars);

    const updatedProgress: UserProgress = {
      ...progress,
      totalScore: progress.totalScore + earnedScore,
      stageStars: {
        ...progress.stageStars,
        [selectedStage.id]: bestStars
      }
    };

    setProgress(updatedProgress);
    saveProgress(updatedProgress);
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
      handleStartQuiz(nextStage, true);
    } else {
      const nextVolIndex = IQRO_DATA.findIndex((v) => v.id === selectedVolume.id) + 1;
      if (nextVolIndex < IQRO_DATA.length) {
        const nextVol = IQRO_DATA[nextVolIndex];
        setSelectedVolume(nextVol);
        handleStartQuiz(nextVol.stages[0], true);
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

  const handleBack = () => {
    navigateBack(false);
  };

  const getNavTitle = () => {
    if ((currentView === 'study' || currentView === 'quiz') && selectedStage) {
      return selectedStage.title;
    }
    if (currentView === 'stages' && selectedVolume) {
      return selectedVolume.title;
    }
    return undefined;
  };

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
        totalScore={progress.totalScore}
        lives={lives}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
      />

      {/* Main Content Area */}
      <main className="flex-1 relative z-10 pb-8">
        {currentView === 'volumes' && (
          <VolumeSelect
            volumes={IQRO_DATA}
            onSelectVolume={handleSelectVolume}
            stageStars={progress.stageStars}
          />
        )}

        {currentView === 'stages' && selectedVolume && (
          <StageMap
            volume={selectedVolume}
            stageStars={progress.stageStars}
            onStartQuiz={handleStartQuiz}
            onStartStudy={handleStartStudy}
          />
        )}

        {currentView === 'study' && selectedStage && (
          <StudyMode
            key={selectedStage.id}
            stage={selectedStage}
            onStartQuiz={() => handleStartQuiz(selectedStage, true)}
          />
        )}

        {currentView === 'quiz' && selectedStage && (
          <QuizGame
            key={`${selectedStage.id}-${quizSessionKey}`}
            stage={selectedStage}
            lives={lives}
            setLives={setLives}
            onFinish={handleQuizFinish}
            onGameOver={handleGameOver}
          />
        )}
      </main>

      {/* Victory Celebration Modal */}
      {showVictory && selectedStage && (
        <VictoryModal
          score={lastResult.score}
          stars={lastResult.stars}
          stageTitle={selectedStage.title}
          onNextStage={handleNextStage}
          onReplay={() => {
            setShowVictory(false);
            handleStartQuiz(selectedStage, true);
          }}
          onHome={() => {
            navigateBack(false);
          }}
        />
      )}

      {/* Game Over / Retry Modal */}
      {showGameOver && selectedStage && (
        <GameOverModal
          onRetry={() => {
            setShowGameOver(false);
            handleStartQuiz(selectedStage, true);
          }}
          onStudy={() => {
            setShowGameOver(false);
            handleStartStudy(selectedStage, true);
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
