import { spawnSync } from 'node:child_process';

function version(cmd) {
  const result = spawnSync(cmd, ['--version'], { encoding: 'utf8' });
  return result.status === 0 ? result.stdout.trim().split('\n')[0] : '';
}
function check(label, ok) {
  console.log(ok ? 'OK  ' : 'NEED', label);
  if (!ok) process.exitCode = 1;
}
const [major, minor] = process.versions.node.split('.').map(Number);
check('Node 18.19+ (' + process.version + ')', major > 18 || major === 18 && minor >= 19);
for (const cmd of ['git', 'codex', 'uv']) {
  const found = version(cmd);
  check(found || cmd, found);
  if (cmd === 'git' && found) {
    const [, major, minor] = found.match(/(\d+)\.(\d+)/) || [];
    if (!(+major > 2 || +major === 2 && +minor >= 41))
      console.warn('OCR needs Git 2.41+ unless its launcher supplies a newer Git.');
  }
}
if (!version('ocr').includes('open-code-review')) check('npm for OCR installation', version('npm'));
else console.log('OK   Alibaba OCR already installed');
console.log('jq:', version('jq') || 'pending setup or missing from PATH');
