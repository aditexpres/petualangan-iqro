import fs from 'fs';
import path from 'path';
import https from 'https';

const outDir = path.resolve('public/audio');

function downloadIdTts(text, targetPath) {
  return new Promise((resolve, reject) => {
    const encoded = encodeURIComponent(text);
    const url = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=id&q=${encoded}`;

    const req = https.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Referer': 'https://translate.google.com/'
      }
    }, (res) => {
      if (res.statusCode !== 200) {
        reject(new Error(`HTTP ${res.statusCode}`));
        return;
      }

      const fileStream = fs.createWriteStream(targetPath);
      res.pipe(fileStream);

      fileStream.on('finish', () => {
        fileStream.close();
        resolve();
      });
    });

    req.on('error', (err) => {
      fs.unlink(targetPath, () => {});
      reject(err);
    });
  });
}

async function main() {
  const dataDir = path.resolve('src/data');
  const files = ['iqro1.ts', 'iqro2.ts', 'iqro3.ts', 'iqro4.ts', 'iqro5.ts', 'iqro6.ts'];
  const items = [];

  for (const f of files) {
    const content = fs.readFileSync(path.join(dataDir, f), 'utf8');
    const regex = /id:\s*"([^"]+)",\s*arabic:\s*"([^"]+)",\s*correctAnswer:\s*"([^"]+)"/g;
    let match;
    while ((match = regex.exec(content)) !== null) {
      // Clean up answer to get pure Indonesian pronunciation
      const cleanAnswer = match[3]
        .replace(/\s*\([^)]*\)/g, '')
        .replace(/\s*-\s*/g, ', ')
        .trim();

      items.push({
        id: match[1],
        arabic: match[2],
        spoken: cleanAnswer
      });
    }
  }

  console.log(`Found ${items.length} questions to download Indonesian audio for.`);

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const targetPath = path.join(outDir, `id-${item.id}.mp3`);

    if (fs.existsSync(targetPath) && fs.statSync(targetPath).size > 500) {
      console.log(`[${i+1}/${items.length}] Skipping id-${item.id}, already exists.`);
      continue;
    }

    try {
      console.log(`[${i+1}/${items.length}] Downloading id-${item.id} (${item.spoken})...`);
      await downloadIdTts(item.spoken, targetPath);
      await new Promise((r) => setTimeout(r, 120));
    } catch (err) {
      console.error(`Failed id-${item.id}:`, err.message);
    }
  }

  console.log('Finished downloading all Indonesian audio files!');
}

main();
