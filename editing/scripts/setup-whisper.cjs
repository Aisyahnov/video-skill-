const fs = require('node:fs');
const path = require('node:path');
const {installWhisperCpp, downloadWhisperModel} = require('@remotion/install-whisper-cpp');

const root = path.resolve(__dirname, '../..');
const whisperPath = path.join(root, 'tools', 'whisper-cpp');
const work = path.join(root, 'work', 'setup');
fs.mkdirSync(work, {recursive: true});
process.chdir(work);

async function main() {
  const savedModulePath = process.env.PSModulePath;
  if (process.platform === 'win32') {
    process.env.PSModulePath = path.join(process.env.SystemRoot, 'System32', 'WindowsPowerShell', 'v1.0', 'Modules');
  }
  try {
    await installWhisperCpp({to: whisperPath, version: '1.6.0'});
  } finally {
    if (savedModulePath === undefined) delete process.env.PSModulePath;
    else process.env.PSModulePath = savedModulePath;
  }
  let lastStep = -1;
  await downloadWhisperModel({
    model: 'small',
    folder: whisperPath,
    printOutput: false,
    onProgress(downloaded, total) {
      const step = Math.floor(downloaded / total * 10);
      if (step > lastStep) {
        lastStep = step;
        console.log('Model subtitle: ' + Math.min(100, step * 10) + '%');
      }
    },
  });
  const modelPath = path.join(whisperPath, 'ggml-small.bin');
  if (fs.statSync(modelPath).size !== 487601967) {
    throw new Error('Model size does not match the expected complete download.');
  }
  console.log('Whisper.cpp dan model small multilingual siap.');
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
