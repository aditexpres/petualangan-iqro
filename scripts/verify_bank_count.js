import { generateFullIqroData } from '../src/data/questionBankGenerator.ts';

const volumes = generateFullIqroData();
let grandTotal = 0;
volumes.forEach(v => {
  console.log(`\n=== JILID: ${v.title} ===`);
  v.stages.forEach(s => {
    console.log(`  - ${s.title}: ${s.questions.length} soal`);
    grandTotal += s.questions.length;
  });
});
console.log(`\nTOTAL KESELURUHAN BANK SOAL: ${grandTotal} SOAL!`);
