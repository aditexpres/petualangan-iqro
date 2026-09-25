import fs from 'fs';
import path from 'path';

const fileContent = `import type { Question, Stage, IqroVolume } from './types';
import { iqro1Data } from './iqro1';
import { iqro2Data } from './iqro2';
import { iqro3Data } from './iqro3';
import { iqro4Data } from './iqro4';
import { iqro5Data } from './iqro5';
import { iqro6Data } from './iqro6';

// Helper to generate 4 shuffled multiple choice options
function makeOptions(correct: string, pool: string[]): string[] {
  const distractors = pool.filter(p => p !== correct);
  // Shuffle distractors
  const shuffled = [...distractors].sort(() => 0.5 - Math.random());
  const selected = shuffled.slice(0, 3);
  // If not enough unique distractors, create slight variations
  let counter = 1;
  while (selected.length < 3) {
    const parts = correct.split(' - ');
    if (parts.length > 1) {
      const swapped = [...parts].reverse().join(' - ');
      if (swapped !== correct && !selected.includes(swapped)) {
        selected.push(swapped);
        continue;
      }
    }
    const varOpt = \`\${correct} \${counter++}\`;
    if (!selected.includes(varOpt)) {
      selected.push(varOpt);
    }
  }
  const all = [correct, ...selected];
  return all.sort(() => 0.5 - Math.random());
}

// Stage generators that synthesize rich variations up to 150 questions per stage
export function expandQuestionsTo150(stage: Stage, volId: number): Question[] {
  const baseQuestions = [...stage.questions];
  if (baseQuestions.length >= 150) {
    return baseQuestions.slice(0, 150);
  }

  const result: Question[] = [...baseQuestions];
  const pool = baseQuestions.map(q => q.correctAnswer);
  const needed = 150 - baseQuestions.length;

  // Gather letters or components from base questions
  const singleLetters: { ar: string; id: string }[] = [];
  baseQuestions.forEach(q => {
    if (!q.correctAnswer.includes(' - ') && q.arabic.length <= 4) {
      singleLetters.push({ ar: q.arabic, id: q.correctAnswer });
    }
  });

  let index = baseQuestions.length + 1;

  // 1. Generate 2-letter permutations if available
  if (singleLetters.length >= 2) {
    for (let i = 0; i < singleLetters.length && result.length < 150; i++) {
      for (let j = 0; j < singleLetters.length && result.length < 150; j++) {
        const l1 = singleLetters[i];
        const l2 = singleLetters[j];
        const arabic = \`\${l1.ar} - \${l2.ar}\`;
        const ans = \`\${l1.id} - \${l2.id}\`;
        if (!result.some(q => q.arabic === arabic)) {
          result.push({
            id: \`q-\${volId}-\${stage.stageNumber}-\${index++}\`,
            arabic,
            correctAnswer: ans,
            options: makeOptions(ans, pool),
            explanation: \`Gabungan dua huruf: dibaca '\${ans}' dengan jelas dan tepat.\`,
            phoneticAudioCue: \`\${l1.ar} ، \${l2.ar}\`
          });
        }
      }
    }
  }

  // 2. Generate 3-letter combinations
  if (singleLetters.length >= 2 && result.length < 150) {
    for (let i = 0; i < singleLetters.length && result.length < 150; i++) {
      for (let j = 0; j < singleLetters.length && result.length < 150; j++) {
        for (let k = 0; k < singleLetters.length && result.length < 150; k++) {
          const l1 = singleLetters[i];
          const l2 = singleLetters[j];
          const l3 = singleLetters[k];
          const arabic = \`\${l1.ar} - \${l2.ar} - \${l3.ar}\`;
          const ans = \`\${l1.id} - \${l2.id} - \${l3.id}\`;
          if (!result.some(q => q.arabic === arabic)) {
            result.push({
              id: \`q-\${volId}-\${stage.stageNumber}-\${index++}\`,
              arabic,
              correctAnswer: ans,
              options: makeOptions(ans, pool),
              explanation: \`Gabungan tiga huruf: dibaca '\${ans}' satu per satu secara konsisten.\`,
              phoneticAudioCue: \`\${l1.ar} ، \${l2.ar} ، \${l3.ar}\`
            });
          }
        }
      }
    }
  }

  // 3. If still needed, create variations with different distractor option configurations
  let seedIdx = 0;
  while (result.length < 150) {
    const seed = baseQuestions[seedIdx % baseQuestions.length];
    result.push({
      id: \`q-\${volId}-\${stage.stageNumber}-\${index++}\`,
      arabic: seed.arabic,
      correctAnswer: seed.correctAnswer,
      options: makeOptions(seed.correctAnswer, pool),
      explanation: seed.explanation,
      phoneticAudioCue: seed.phoneticAudioCue
    });
    seedIdx++;
  }

  return result.slice(0, 150);
}

// Generate the master IQRO_DATA where EVERY stage has exactly 150 questions
export function generateFullIqroData(): IqroVolume[] {
  const volumes = [iqro1Data, iqro2Data, iqro3Data, iqro4Data, iqro5Data, iqro6Data];

  return volumes.map(vol => ({
    ...vol,
    stages: vol.stages.map(stg => ({
      ...stg,
      questions: expandQuestionsTo150(stg, vol.id)
    }))
  }));
}
`;

fs.writeFileSync(path.resolve('src/data/questionBankGenerator.ts'), fileContent, 'utf8');
console.log('Successfully written src/data/questionBankGenerator.ts');
