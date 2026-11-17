import fs from 'fs';
import path from 'path';
import https from 'https';
import { generateFullIqroData } from '../src/data/questionBankGenerator';

const outDir = path.resolve('public/audio');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

function cleanCue(raw: string): string {
  return raw
    .replace(/\s*\([^)]*\)/g, '')
    .replace(/\s*-\s*/g, ' ')
    .trim();
}

function downloadTts(text: string, targetPath: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const encoded = encodeURIComponent(text);
    const url = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=ar&q=${encoded}`;

    const req = https.get(
      url,
      {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Referer': 'https://translate.google.com/'
        }
      },
      (res) => {
        if (res.statusCode !== 200) {
          return reject(new Error(`HTTP ${res.statusCode} for ${text}`));
        }
        const fileStream = fs.createWriteStream(targetPath);
        res.pipe(fileStream);
        fileStream.on('finish', () => {
          fileStream.close(() => resolve());
        });
      }
    );

    req.on('error', (err) => {
      try { fs.unlinkSync(targetPath); } catch {}
      reject(err);
    });

    req.setTimeout(8000, () => {
      req.destroy();
      try { fs.unlinkSync(targetPath); } catch {}
      reject(new Error('Timeout'));
    });
  });
}

async function main() {
  console.log('--- Generating Question Bank Data ---');
  const volumes = generateFullIqroData();

  interface TaskItem {
    id: string;
    arabic: string;
    textToSpeak: string;
    baseAudioId?: string;
  }

  const allTasks: TaskItem[] = [];
  volumes.forEach(vol => {
    vol.stages.forEach(stg => {
      stg.questions.forEach(q => {
        allTasks.push({
          id: q.id,
          arabic: q.arabic,
          textToSpeak: cleanCue(q.phoneticAudioCue || q.arabic),
          baseAudioId: q.baseAudioId
        });
      });
    });
  });

  console.log(`Total questions across all volumes: ${allTasks.length}`);

  let copied = 0;
  let downloaded = 0;
  let skipped = 0;
  let failed = 0;

  // Concurrency worker pool
  const CONCURRENCY = 4;
  let currentIndex = 0;

  async function worker(workerId: number) {
    while (currentIndex < allTasks.length) {
      const idx = currentIndex++;
      const task = allTasks[idx];
      const targetFile = path.join(outDir, `${task.id}.mp3`);

      // 1. Skip if target already exists and is valid
      if (fs.existsSync(targetFile) && fs.statSync(targetFile).size > 500) {
        skipped++;
        continue;
      }

      // 2. If existing base audio is available and matches, copy it
      if (task.baseAudioId) {
        const baseSrc = path.join(outDir, `${task.baseAudioId}.mp3`);
        if (fs.existsSync(baseSrc) && fs.statSync(baseSrc).size > 500) {
          fs.copyFileSync(baseSrc, targetFile);
          copied++;
          continue;
        }
      }

      // 3. Otherwise download from Google TTS
      for (let attempt = 1; attempt <= 3; attempt++) {
        try {
          await downloadTts(task.textToSpeak, targetFile);
          downloaded++;
          break;
        } catch (err: unknown) {
          const msg = err instanceof Error ? err.message : String(err);
          if (attempt < 3) {
            await new Promise(r => setTimeout(r, 600 * attempt));
          } else {
            console.error(`Worker ${workerId} failed ${task.id} (${task.textToSpeak}): ${msg}`);
            failed++;
          }
        }
      }

      // Small pause between downloads to avoid rate limits
      await new Promise(r => setTimeout(r, 70));

      if ((idx + 1) % 100 === 0 || idx + 1 === allTasks.length) {
        console.log(`[Progress ${idx + 1}/${allTasks.length}] Downloaded: ${downloaded}, Copied: ${copied}, Skipped: ${skipped}, Failed: ${failed}`);
      }
    }
  }

  const workers = [];
  for (let i = 0; i < CONCURRENCY; i++) {
    workers.push(worker(i + 1));
  }

  await Promise.all(workers);

  console.log('=== All Audio Generation Completed! ===');
  console.log(`Summary: Total: ${allTasks.length} | Downloaded: ${downloaded} | Copied: ${copied} | Skipped: ${skipped} | Failed: ${failed}`);
}

main().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
