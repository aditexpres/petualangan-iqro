import fs from 'fs';
import path from 'path';
import https from 'https';

const outDir = path.resolve('public/audio');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

// Function to download a single file
function downloadTts(text, targetPath) {
  return new Promise((resolve, reject) => {
    const encoded = encodeURIComponent(text);
    const url = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=ar&q=${encoded}`;

    const req = https.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Referer': 'https://translate.google.com/'
      }
    }, (res) => {
      if (res.statusCode !== 200) {
        return reject(new Error(`Status ${res.statusCode} for ${text}`));
      }
      const file = fs.createWriteStream(targetPath);
      res.pipe(file);
      file.on('finish', () => {
        file.close(() => resolve(targetPath));
      });
    });

    req.on('error', (err) => {
      fs.unlink(targetPath, () => {});
      reject(err);
    });
  });
}

// Extract items from data files
async function main() {
  const dataDir = path.resolve('src/data');
  const files = ['iqro1.ts', 'iqro2.ts', 'iqro3.ts', 'iqro4.ts', 'iqro5.ts', 'iqro6.ts'];
  const items = [];

  for (const f of files) {
    const content = fs.readFileSync(path.join(dataDir, f), 'utf8');
    // Match question blocks
    const regex = /id:\s*"([^"]+)",\s*arabic:\s*"([^"]+)"[\s\S]*?phoneticAudioCue:\s*"([^"]+)"/g;
    let match;
    while ((match = regex.exec(content)) !== null) {
      items.push({
        id: match[1],
        arabic: match[2],
        phonetic: match[3]
      });
    }
  }

  console.log(`Found ${items.length} questions to download.`);

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const targetPath = path.join(outDir, `${item.id}.mp3`);
    const force = process.argv.includes('--force');
    if (!force && fs.existsSync(targetPath) && fs.statSync(targetPath).size > 500) {
      console.log(`[${i+1}/${items.length}] Skipping ${item.id}, already exists.`);
      continue;
    }

    try {
      console.log(`[${i+1}/${items.length}] Downloading ${item.id} (${item.phonetic})...`);
      await downloadTts(item.phonetic, targetPath);
      // Brief pause to prevent rate limiting
      await new Promise((r) => setTimeout(r, 200));
    } catch (err) {
      console.error(`Failed ${item.id}:`, err.message);
    }
  }

  console.log('Finished downloading audio files!');
}

main();
