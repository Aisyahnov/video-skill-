const fs = require('node:fs');
const path = require('node:path');
const {spawnSync} = require('node:child_process');
const {transcribe, toCaptions} = require('@remotion/install-whisper-cpp');
const {serializeSrt} = require('@remotion/captions');

async function main() {
  const sourceArg = process.argv[2];
  if (!sourceArg) {
    throw new Error('Pemakaian: npm run transcribe -- "path/video.mp4" [id|en|auto]');
  }
  const input = path.resolve(sourceArg);
  if (!fs.statSync(input).isFile()) throw new Error('Berkas sumber tidak ditemukan.');
  const language = process.argv[3] || 'id';
  if (!/^[a-z]{2,3}$/.test(language) && language !== 'auto') {
    throw new Error('Gunakan kode bahasa seperti id, en, atau auto.');
  }
  const root = path.resolve(__dirname, '../..');
  const ffmpeg = path.resolve(path.dirname(require.resolve('@remotion/compositor-win32-x64-msvc')), 'ffmpeg.exe');
  const workRoot = path.join(root, 'work', 'transcription');
  fs.mkdirSync(workRoot, {recursive: true});
  const work = fs.mkdtempSync(path.join(workRoot, 'run-'));
  const audio = path.join(work, 'audio.wav');
  const converted = spawnSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-i', input, '-vn', '-ar', '16000', '-ac', '1', '-c:a', 'pcm_s16le', audio], {stdio: 'inherit', windowsHide: true});
  if (converted.error) throw converted.error;
  if (converted.status !== 0) throw new Error('FFmpeg gagal menyiapkan audio untuk subtitle.');
  process.chdir(work);
  const result = await transcribe({
    inputPath: audio,
    whisperPath: path.join(root, 'tools', 'whisper-cpp'),
    whisperCppVersion: '1.6.0',
    model: 'small',
    tokenLevelTimestamps: true,
    language,
    printOutput: false,
    additionalArgs: ['-t', '4'],
  });
  const {captions} = toCaptions({whisperCppOutput: result});
  const outputRoot = path.join(root, 'outputs', 'captions');
  fs.mkdirSync(outputRoot, {recursive: true});
  const name = path.parse(input).name;
  const stem = path.join(outputRoot, name);
  const targets = [stem + '.json', stem + '.srt'];
  if (targets.some((target) => fs.existsSync(target))) {
    throw new Error('Hasil subtitle dengan nama ini sudah ada. Ubah nama sumber atau pindahkan hasil lama sebelum menjalankan ulang.');
  }
  const lines = [];
  let line = [];
  for (const caption of captions) {
    line.push(caption);
    if (line.length >= 7 || /[.!?]$/.test(caption.text.trim())) {
      lines.push(line);
      line = [];
    }
  }
  if (line.length) lines.push(line);
  fs.writeFileSync(targets[0], JSON.stringify(captions, null, 2) + '\n', {flag: 'wx'});
  fs.writeFileSync(targets[1], serializeSrt({lines}), {flag: 'wx'});
  console.log('Subtitle JSON: ' + targets[0]);
  console.log('Subtitle SRT:  ' + targets[1]);
  console.log('Periksa ejaan dan timing sebelum dipakai dalam video.');
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
