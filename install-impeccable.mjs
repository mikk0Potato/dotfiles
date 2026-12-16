import { cpSync, existsSync, mkdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const skills = join(process.env.CODEX_HOME || join(homedir(), '.codex'), 'skills');
const target = join(skills, 'impeccable');
const shared = join(homedir(), '.agents', 'skills', 'impeccable');
if (existsSync(target) || existsSync(shared)) {
  console.log('Preserved existing Impeccable directory');
} else {
  mkdirSync(skills, { recursive: true });
  cpSync(new URL('./vendor/impeccable/', import.meta.url), target,
    { recursive: true, force: false, errorOnExist: true });
  console.log('Installed Impeccable');
}
