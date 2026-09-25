import { generateFullIqroData } from '../src/data/questionBankGenerator';

const data = generateFullIqroData();
const iqro4 = data.find(v => v.id === 4);
const stage1 = iqro4.stages[0];

console.log('=== Checking Iqro 4 Stage 1 (All 150 questions) ===');

let errorCount = 0;

stage1.questions.forEach((q, idx) => {
  // Check if correctAnswer is in options
  if (!q.options.includes(q.correctAnswer)) {
    console.error(`[ERROR] #${idx+1} (${q.id}): correctAnswer "${q.correctAnswer}" NOT in options: ${JSON.stringify(q.options)}`);
    errorCount++;
  }

  // Check if options have duplicates
  const uniqueOpts = new Set(q.options);
  if (uniqueOpts.size !== q.options.length) {
    console.error(`[DUPLICATE OPTS] #${idx+1} (${q.id}): options have duplicates: ${JSON.stringify(q.options)}`);
    errorCount++;
  }

  // Check tanwin kasrah: if arabic ends with \u064D (kasratain / kasrah tanwin)
  if (q.arabic.endsWith('\u064D')) {
    // Should end with 'in' or 'In'
    const cleanAns = q.correctAnswer.trim();
    if (!cleanAns.toLowerCase().endsWith('in') && !cleanAns.includes('-')) {
      console.warn(`[WRONG KASRAH ANS] #${idx+1} (${q.id}): Arabic "${q.arabic}" has Kasrah Tanwin, but Ans is "${q.correctAnswer}"! Options: ${JSON.stringify(q.options)}`);
      errorCount++;
    }
  }

  // Check tanwin fathatain: if arabic ends with \u064B or \u064B\u0627
  if (q.arabic.endsWith('\u064B') || q.arabic.endsWith('\u064B\u0627')) {
    const cleanAns = q.correctAnswer.trim();
    if (!cleanAns.toLowerCase().endsWith('an') && !cleanAns.toLowerCase().endsWith('on') && !cleanAns.includes('-')) {
      console.warn(`[WRONG FATHAH TANWIN ANS] #${idx+1} (${q.id}): Arabic "${q.arabic}" has Fathah Tanwin, but Ans is "${q.correctAnswer}"! Options: ${JSON.stringify(q.options)}`);
      errorCount++;
    }
  }

  // Check tanwin dhammatain: if arabic ends with \u064C
  if (q.arabic.endsWith('\u064C')) {
    const cleanAns = q.correctAnswer.trim();
    if (!cleanAns.toLowerCase().endsWith('un') && !cleanAns.includes('-')) {
      console.warn(`[WRONG DHAMMAH TANWIN ANS] #${idx+1} (${q.id}): Arabic "${q.arabic}" has Dhammah Tanwin, but Ans is "${q.correctAnswer}"! Options: ${JSON.stringify(q.options)}`);
      errorCount++;
    }
  }
});

console.log(`\nScan finished. Total issues found: ${errorCount}`);
