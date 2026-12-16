import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const check = () => spawnSync('ocr', ['--version'], { encoding: 'utf8' });
let result = check();
if (result.error?.code === 'ENOENT') {
  const install = spawnSync('npm', ['install', '-g', '@alibaba-group/open-code-review@1.14.14'],
    { stdio: 'inherit', shell: process.platform === 'win32' });
  if (install.status !== 0) throw new Error('Install npm and retry, or install the Alibaba ocr CLI manually.');
  result = check();
}
if (result.status !== 0 || !result.stdout.includes('open-code-review')) {
  throw new Error('Expected Alibaba Open Code Review on PATH. Check the existing ocr command.');
}
console.log(result.stdout.split('\n')[0]);
const skills = join(process.env.CODEX_HOME || join(homedir(), '.codex'), 'skills');
const target = join(skills, 'open-code-review-delegate');
if (!existsSync(target)) {
  mkdirSync(skills, { recursive: true });
  cpSync(new URL('./vendor/open-code-review/', import.meta.url), target,
    { recursive: true, force: false, errorOnExist: true });
  console.log('Installed Open Code Review delegation skill');
}

const review = join(skills, 'ocr-review');
if (!existsSync(review)) {
  cpSync(new URL('./agents/ocr-review/', import.meta.url), review,
    { recursive: true, force: false, errorOnExist: true });
  console.log('Installed Codex OCR Review skill');
}
