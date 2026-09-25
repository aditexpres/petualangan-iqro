import { iqro1Data } from '../src/data/iqro1';
import { iqro2Data } from '../src/data/iqro2';
import { iqro3Data } from '../src/data/iqro3';
import { iqro4Data } from '../src/data/iqro4';
import { iqro5Data } from '../src/data/iqro5';
import { iqro6Data } from '../src/data/iqro6';

const baseVolumes = [iqro1Data, iqro2Data, iqro3Data, iqro4Data, iqro5Data, iqro6Data];
const baseMap = new Map();

baseVolumes.forEach(v => {
  v.stages.forEach(s => {
    s.questions.forEach(q => {
      baseMap.set(q.arabic, { id: q.id, ans: q.correctAnswer });
    });
  });
});

console.log('Total base questions with matching audio:', baseMap.size);
for (const [ar, val] of Array.from(baseMap.entries()).slice(0, 15)) {
  console.log(`${val.id}: ${ar} -> ${val.ans}`);
}
