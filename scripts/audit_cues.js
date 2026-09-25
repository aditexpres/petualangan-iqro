import fs from 'fs';
import path from 'path';

const files = ['iqro1.ts', 'iqro2.ts', 'iqro3.ts', 'iqro4.ts', 'iqro5.ts', 'iqro6.ts'];
for (const f of files) {
  const content = fs.readFileSync(path.join('src/data', f), 'utf8');
  console.log('=== ' + f + ' ===');
  const regex = /id:\s*"([^"]+)",\s*arabic:\s*"([^"]+)",\s*correctAnswer:\s*"([^"]+)"[\s\S]*?phoneticAudioCue:\s*"([^"]+)"/g;
  let match;
  while ((match = regex.exec(content)) !== null) {
    console.log(`${match[1]} | Arab: ${match[2]} | Jawaban: ${match[3]} | Cue: ${match[4]}`);
  }
}
