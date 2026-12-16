import { existsSync, mkdirSync, readFileSync, writeFileSync, lstatSync, cpSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { createHash } from 'node:crypto';

const body = readFileSync(new URL('./agents/workflow.md', import.meta.url), 'utf8').trim();
const start = '<!-- dev-env workflow begin -->';
const end = '<!-- dev-env workflow end -->';
function install(dir, name) {
  mkdirSync(dir, {recursive:true});
  const file = join(dir, name);
  const stat = lstatSync(file, {throwIfNoEntry:false});
  if (stat && !stat.isFile()) return console.warn('Preserved linked or special file:', file);
  const old = stat ? readFileSync(file,'utf8') : '';
  const block = start + '\n' + body + '\n' + end;
  if (old.includes(block)) return console.log('Already configured:', file);
  const previous = old.split(start + '\n')[1]?.split('\n' + end)[0];
  // Migrate only the exact workflow shipped in b3e5689.
  if (previous && old.split(start).length === 2 && old.split(end).length === 2 &&
      createHash('sha256').update(previous + '\n').digest('hex') ===
      'b83f994f97ea1b652148440abff0d3ab21123561d11070bf83d08d8f511716e9') {
    return writeFileSync(file, old.replace(start + '\n' + previous + '\n' + end, () => block));
  }
  if (old.includes(start) || old.includes(end)) return console.warn('Preserved customized or older workflow. Compare with agents/workflow.md:', file);
  if (old.includes('\0')) throw new Error('Unexpected encoding: ' + file);
  writeFileSync(file, (old ? '\n\n' : '') + block + '\n', {flag:stat ? 'a' : 'wx', mode:0o600});
  console.log('Added workflow:', file);
}
const codex = process.env.CODEX_HOME || join(homedir(), '.codex');
if (existsSync(join(codex,'AGENTS.override.md'))) console.warn('AGENTS.override.md may supersede the global workflow');
install(codex, 'AGENTS.md');
const isolated = codex !== join(homedir(), '.codex') && !process.env.CLAUDE_CONFIG_DIR;
if (process.argv.includes('--claude') || !isolated) {
  const dir = process.env.CLAUDE_CONFIG_DIR || join(homedir(), '.claude');
  install(dir, 'CLAUDE.md');
  for (const [name, source] of [['wizard','mattpocock/wizard'], ['writing-for-agents','mattpocock/writing-for-agents'], ['open-code-review-delegate','open-code-review']]) {
    const target = join(dir, 'skills', name);
    if (!existsSync(target)) cpSync(new URL('./vendor/' + source, import.meta.url), target, {recursive:true,force:false,errorOnExist:true});
  }
} else console.log('Skipped Claude configuration (isolated setup or CLI absent).');
