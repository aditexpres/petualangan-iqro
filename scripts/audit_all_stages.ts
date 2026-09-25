import { generateFullIqroData } from '../src/data/questionBankGenerator';

const data = generateFullIqroData();

console.log('=== FULL AUDIT OF ALL 18 STAGES (2,700 QUESTIONS) ===');

let totalErrors = 0;

data.forEach((vol) => {
  console.log(`\n--- Volume ${vol.id}: ${vol.title} ---`);
  vol.stages.forEach((stg) => {
    let stageErrors = 0;
    stg.questions.forEach((q, idx) => {
      // 1. Correct answer must be in options
      if (!q.options.includes(q.correctAnswer)) {
        console.error(`[MISSING ANS] Vol ${vol.id} Stage ${stg.stageNumber} Q#${idx+1} (${q.id}): Ans "${q.correctAnswer}" NOT in options: ${JSON.stringify(q.options)}`);
        stageErrors++;
      }

      // 2. Options must have 4 unique choices
      const unique = new Set(q.options);
      if (unique.size !== 4) {
        console.error(`[INVALID OPTS COUNT] Vol ${vol.id} Stage ${stg.stageNumber} Q#${idx+1} (${q.id}): ${unique.size} unique options instead of 4: ${JSON.stringify(q.options)}`);
        stageErrors++;
      }

      // 3. Audio mapping audit:
      // If baseAudioId is set, does it match the text?
      // Notice: baseAudioId should only be set if the audio file matches!
    });

    if (stageErrors === 0) {
      console.log(`  Stage ${stg.stageNumber} (${stg.title}): 150 questions OK!`);
    } else {
      console.log(`  Stage ${stg.stageNumber}: ${stageErrors} errors!`);
      totalErrors += stageErrors;
    }
  });
});

console.log(`\nTotal audit errors: ${totalErrors}`);
