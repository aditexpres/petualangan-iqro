import { generateFullIqroData } from './src/data/questionBankGenerator';

const data = generateFullIqroData();

// Iqro 1, all 3 stages - first 20 items each
for (let s = 0; s < 3; s++) {
  const stage = data[0].stages[s];
  console.log(`\n=== Iqro 1 - Stage ${s + 1} (${stage.questions.length} questions) ===`);
  for (let i = 0; i < Math.min(stage.questions.length, 20); i++) {
    const q = stage.questions[i];
    const cue = (q.phoneticAudioCue || q.arabic)
      .replace(/\s*\([^)]*\)/g, '')
      .replace(/\s*-\s*/g, ' ')
      .trim();
    console.log(`  ${q.id}: arabic="${q.arabic}" answer="${q.correctAnswer}" audioSent="${cue}"`);
  }
}

// Also check Iqro 3 stage 1 (kasrah)
const s3 = data[2].stages[0];
console.log(`\n=== Iqro 3 - Stage 1 (${s3.questions.length} questions) ===`);
for (let i = 0; i < Math.min(s3.questions.length, 20); i++) {
  const q = s3.questions[i];
  const cue = (q.phoneticAudioCue || q.arabic)
    .replace(/\s*\([^)]*\)/g, '')
    .replace(/\s*-\s*/g, ' ')
    .trim();
  console.log(`  ${q.id}: arabic="${q.arabic}" answer="${q.correctAnswer}" audioSent="${cue}"`);
}
