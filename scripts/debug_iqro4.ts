import { generateFullIqroData } from '../src/data/questionBankGenerator';

const data = generateFullIqroData();
const iqro4 = data.find(v => v.id === 4);
const stage1 = iqro4.stages[0];

console.log('Iqro 4 Stage 1 total questions:', stage1.questions.length);

stage1.questions.slice(0, 20).forEach((q, idx) => {
  console.log(`${idx + 1}. ID: ${q.id} | Arabic: ${q.arabic} | Ans: ${q.correctAnswer} | Options: [${q.options.join(', ')}] | baseAudioId: ${q.baseAudioId}`);
});

// Find any question where arabic has tanwin kasrah (بٍ or \u064D)
const kasrahTanwin = stage1.questions.filter(q => q.arabic.includes('\u064D') || q.correctAnswer === 'Bin');
console.log('\nAll Kasrah Tanwin questions in Iqro 4 Stage 1:');
kasrahTanwin.forEach(q => {
  console.log(`ID: ${q.id} | Arabic: ${q.arabic} | Ans: ${q.correctAnswer} | Options: [${q.options.join(', ')}] | baseAudioId: ${q.baseAudioId}`);
});
