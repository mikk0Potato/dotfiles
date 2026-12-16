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
async function installSkill(name, repo, revision, checksum, path = `skills/${name}/SKILL.md`) {
  const skill = join(home, 'skills', name);
  if (existsSync(skill)) {
    console.log('Preserved existing directory:', skill);
    return;
  }
  const response = await fetch(`https://raw.githubusercontent.com/${repo}/${revision}/${path}`);
  if (!response.ok) throw new Error(`${name} download failed: ${response.status}`);
  const data = Buffer.from(await response.arrayBuffer());
  if (createHash('sha256').update(data).digest('hex') !== checksum) {
    throw new Error(`${name} checksum mismatch`);
  }
  mkdirSync(skill, { recursive: true });
  writeFileSync(join(skill, 'SKILL.md'), data, { flag: 'wx' });
  console.log('Installed', name);
}

await installSkill('ponytail', 'DietrichGebert/ponytail',
  'c01848810e995f356b91dfcf5d1d24fa8c5dda67',
  '9badd22a32e19cb884e46dfa8d3aae82bb81dfa5484105b8b4f0262df823a509');
await installSkill('caveman', 'JuliusBrussee/caveman',
  'c5fea1e0b4f1a619f1c92f0ca5faa78d746bff97',
  '415d43518f2b1a9498c15a445d4657117b129ee5e81b19454ce348439cc6672b');
await installSkill('humanizer', 'blader/humanizer',
  'a7d8ee075f06e624024beac0d4485b179a5e16ab',
  '27056f29f711f28d4f397cb2d8df448f96fac1fa52d1cf90da4feee17690ff62',
  'SKILL.md');

function run(command, ...args) {
  const result = spawnSync(command, args, { encoding: 'utf8', stdio: ['inherit', 'pipe', 'inherit'] });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(command + ' failed');
  return result.stdout.trim();
}

const version = '0.9.130';
const bin = run('uv', 'tool', 'dir', '--bin');
const exe = join(bin, process.platform === 'win32' ? 'graphify.exe' : 'graphify');
if (!existsSync(exe)) {
  run('uv', 'tool', 'install', '--python', '3.12', 'graphifyy==' + version);
}
if (run(exe, '--version') !== 'graphify ' + version) {
  throw new Error('Existing Graphify differs from ' + version + '. Preserved it for review.');
}
const graphSkill = join(home, 'skills', 'graphify');
if (!existsSync(graphSkill)) run(exe, 'install', '--platform', 'codex');
if (!existsSync(join(graphSkill, 'SKILL.md'))) throw new Error('Check Graphify skill installation');
console.log('Graphify', version, 'available in', bin);
await import('./install-impeccable.mjs');
await import('./install-ocr.mjs');
await import('./install-mattpocock.mjs');
await import('./install-jq.mjs');
await import('./install-agents.mjs');
