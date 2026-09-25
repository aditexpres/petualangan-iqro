import { useState, useEffect } from 'react';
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

  useEffect(() => {
    const backButtonListener = CapacitorApp.addListener('backButton', () => {
      if (showVictory || showGameOver) {
        return;
      }
      if (currentView === 'quiz' || currentView === 'study') {
        setCurrentView('stages');
      } else if (currentView === 'stages') {
        setCurrentView('volumes');
      } else {
        CapacitorApp.exitApp();
      }
    });

    return () => {
      backButtonListener.then(listener => listener.remove());
    };
  }, [currentView, showVictory, showGameOver]);

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundManager.setSoundEnabled(next);
  };

  const handleSelectVolume = (vol: IqroVolume) => {
    setSelectedVolume(vol);
    setCurrentView('stages');
  };

  const handleStartStudy = (stage: Stage) => {
    setSelectedStage(stage);
    setCurrentView('study');
  };

  const handleStartQuiz = (stage: Stage) => {
    setSelectedStage(stage);
    setLives(3);
    setCurrentView('quiz');
  };

  const handleQuizFinish = (earnedScore: number, earnedStars: number) => {
    if (!selectedStage || !selectedVolume) return;

    setLastResult({ score: earnedScore, stars: earnedStars });
    setShowVictory(true);

    // Update progress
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

  // Find next stage
  const handleNextStage = () => {
    if (!selectedVolume || !selectedStage) return;

    setShowVictory(false);
    const currentIndex = selectedVolume.stages.findIndex((s) => s.id === selectedStage.id);

    if (currentIndex >= 0 && currentIndex + 1 < selectedVolume.stages.length) {
      // Next stage in same volume
      const nextStage = selectedVolume.stages[currentIndex + 1];
      handleStartQuiz(nextStage);
    } else {
      // Look for next volume
      const nextVolIndex = IQRO_DATA.findIndex((v) => v.id === selectedVolume.id) + 1;
      if (nextVolIndex < IQRO_DATA.length) {
        const nextVol = IQRO_DATA[nextVolIndex];
        setSelectedVolume(nextVol);
        handleStartQuiz(nextVol.stages[0]);
      } else {
        // Completed all Iqro 1 - 6!
        setCurrentView('volumes');
      }
    }
  };

  const handleBack = () => {
    if (currentView === 'quiz' || currentView === 'study') {
      setCurrentView('stages');
    } else if (currentView === 'stages') {
      setCurrentView('volumes');
    }
  };

  // Get current view title
  const getNavTitle = () => {
    if (selectedStage) return selectedStage.title;
    if (selectedVolume) return selectedVolume.title;
    return undefined;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-400 via-sky-200 to-amber-100 flex flex-col font-nunito relative">
      {/* Background playful floating shapes */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 opacity-25">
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
            stage={selectedStage}
            onStartQuiz={() => handleStartQuiz(selectedStage)}
          />
        )}

        {currentView === 'quiz' && selectedStage && (
          <QuizGame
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
            handleStartQuiz(selectedStage);
          }}
          onHome={() => {
            setShowVictory(false);
            setCurrentView('stages');
          }}
        />
      )}

      {/* Game Over / Retry Modal */}
      {showGameOver && selectedStage && (
        <GameOverModal
          onRetry={() => {
            setShowGameOver(false);
            handleStartQuiz(selectedStage);
          }}
          onStudy={() => {
            setShowGameOver(false);
            handleStartStudy(selectedStage);
          }}
          onHome={() => {
            setShowGameOver(false);
            setCurrentView('stages');
          }}
        />
      )}
    </div>
  );
}

export default App;
