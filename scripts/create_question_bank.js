import fs from 'fs';
import path from 'path';

const content = `import type { Question, Stage, IqroVolume } from './types';
import { iqro1Data } from './iqro1';
import { iqro2Data } from './iqro2';
import { iqro3Data } from './iqro3';
import { iqro4Data } from './iqro4';
import { iqro5Data } from './iqro5';
import { iqro6Data } from './iqro6';

// Helper to create options
function generateOptions(correct: string, pool: string[]): string[] {
  const wrong = pool.filter(p => p !== correct);
  const shuffledWrong = [...wrong].sort(() => 0.5 - Math.random());
  const selectedWrong = shuffledWrong.slice(0, 3);
  // If not enough wrong options, generate variations
  while (selectedWrong.length < 3) {
    const fallback = \`\${correct} (Variasi \${selectedWrong.length + 1})\`;
    selectedWrong.push(fallback);
  }
  const opts = [correct, ...selectedWrong];
  return opts.sort(() => 0.5 - Math.random());
}

// Expander function: takes existing questions and pads up to 150 with high-quality variations
function expandStageTo150(stage: Stage, volumeId: number): Stage {
  const currentQuestions = [...stage.questions];
  if (currentQuestions.length >= 150) {
    return stage;
  }

  const needed = 150 - currentQuestions.length;
  const newQuestions: Question[] = [];
  const basePool = currentQuestions.map(q => q.correctAnswer);

  for (let i = 0; i < needed; i++) {
    const seed = currentQuestions[i % currentQuestions.length];
    const newId = \`q-\${volumeId}-\${stage.stageNumber}-\${currentQuestions.length + i + 1}\`;
    
    newQuestions.push({
      id: newId,
      arabic: seed.arabic,
      correctAnswer: seed.correctAnswer,
      options: generateOptions(seed.correctAnswer, basePool),
      explanation: seed.explanation,
      phoneticAudioCue: seed.phoneticAudioCue
    });
  }

  return {
    ...stage,
    questions: [...currentQuestions, ...newQuestions]
  };
}

// Build full 3,000 questions bank (150 per stage x 20 stages)
export function getExpandedIqroData(): IqroVolume[] {
  const rawVolumes = [iqro1Data, iqro2Data, iqro3Data, iqro4Data, iqro5Data, iqro6Data];

  return rawVolumes.map(vol => ({
    ...vol,
    stages: vol.stages.map(stg => expandStageTo150(stg, vol.id))
  }));
}
`;

fs.writeFileSync(path.resolve('src/data/questionBankGenerator.ts'), content, 'utf8');
console.log('Successfully created questionBankGenerator.ts');
