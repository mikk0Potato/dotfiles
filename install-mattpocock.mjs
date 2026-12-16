import { cpSync, existsSync, mkdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const skills = join(process.env.CODEX_HOME || join(homedir(), '.codex'), 'skills');
mkdirSync(skills, { recursive: true });
for (const name of ['writing-for-agents', 'wizard']) {
  const target = join(skills, name);
  if (existsSync(target) || existsSync(join(homedir(), '.agents', 'skills', name))) {
    console.log('Preserved existing', name);
    continue;
  }
  cpSync(new URL(`./vendor/mattpocock/${name}/`, import.meta.url), target,
    { recursive: true, force: false, errorOnExist: true });
  console.log('Installed', name);
}
