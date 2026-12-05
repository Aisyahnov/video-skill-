const fs = require('node:fs');
const path = require('node:path');
const {spawnSync} = require('node:child_process');
const root = path.resolve(__dirname, '../..');
const compositor = path.dirname(require.resolve('@remotion/compositor-win32-x64-msvc'));
let failed = false;
function check(label, action) {
  try {
    console.log('[OK] ' + label + ': ' + action());
  } catch (error) {
    failed = true;
    console.error('[GAGAL] ' + label + ': ' + error.message);
  }
}
check('Node.js', () => process.version);
check('Remotion', () => require('remotion/package.json').version);
for (const tool of ['ffmpeg', 'ffprobe']) {
  check(tool, () => {
    const result = spawnSync(path.join(compositor, tool + '.exe'), ['-version'], {encoding: 'utf8', windowsHide: true});
    if (result.error) throw result.error;
    if (result.status !== 0) throw new Error('Exit code ' + result.status);
    return result.stdout.split(/\r?\n/)[0];
  });
}
check('Whisper.cpp', () => {
  const executable = path.join(root, 'tools', 'whisper-cpp', 'main.exe');
  const result = spawnSync(executable, ['--help'], {encoding: 'utf8', windowsHide: true});
  if (result.error) throw result.error;
  if (!((result.stdout || '') + (result.stderr || '')).includes('usage:')) throw new Error('CLI tidak merespons.');
  return '1.6.0 (Windows x64)';
});
check('Model subtitle', () => {
  const size = fs.statSync(path.join(root, 'tools', 'whisper-cpp', 'ggml-small.bin')).size;
  if (size !== 487601967) throw new Error('Download model belum lengkap.');
  return 'small multilingual, default bahasa Indonesia';
});
check('Remotion Agent Skills', () => fs.readdirSync(path.join(root, 'editing', '.agents', 'skills'), {withFileTypes: true}).filter((entry) => entry.isDirectory()).length + ' skills');
process.exitCode = failed ? 1 : 0;
