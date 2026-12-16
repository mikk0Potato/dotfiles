import { spawnSync } from 'node:child_process';

const url = 'https://mcp.context7.com/mcp';
function codex(...args) {
  const result = spawnSync('codex', ['mcp', ...args], { encoding: 'utf8' });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(result.stderr || result.stdout);
  return result.stdout;
}

const findServer = () => JSON.parse(codex('list', '--json')).find(s => s.name === 'context7');
if (!findServer()) console.log(codex('add', 'context7', '--url', url));
const server = findServer();
if (!server?.enabled || server.transport.url !== url) {
  throw new Error('Review the existing configuration with codex mcp get context7. Setup will not replace it.');
}
console.log('Context7 is configured. Start a new Codex session to test it.');

import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { createHash } from 'node:crypto';

const home = process.env.CODEX_HOME || join(homedir(), '.codex');
const skill = join(home, 'skills', 'ponytail');
if (existsSync(skill)) {
  console.log('Existing Ponytail directory preserved:', skill);
} else {
  const revision = 'c01848810e995f356b91dfcf5d1d24fa8c5dda67';
  const response = await fetch(`https://raw.githubusercontent.com/DietrichGebert/ponytail/${revision}/skills/ponytail/SKILL.md`);
  if (!response.ok) throw new Error('Ponytail download failed: ' + response.status);
  const data = Buffer.from(await response.arrayBuffer());
  if (createHash('sha256').update(data).digest('hex') !==
      '9badd22a32e19cb884e46dfa8d3aae82bb81dfa5484105b8b4f0262df823a509') {
    throw new Error('Ponytail checksum mismatch');
  }
  mkdirSync(skill, { recursive: true });
  writeFileSync(join(skill, 'SKILL.md'), data, { flag: 'wx' });
  console.log('Installed Ponytail');
}
