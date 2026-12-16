import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { readFileSync, existsSync } from 'node:fs';

const home = homedir();
const codex = process.env.CODEX_HOME || join(home, '.codex');
const claude = process.env.CLAUDE_CONFIG_DIR || join(home, '.claude');
if (codex !== join(home, '.codex') && !process.env.CLAUDE_CONFIG_DIR)
  throw new Error('Set both CODEX_HOME and CLAUDE_CONFIG_DIR or use a separate HOME for isolated setup.');

function wired(file, events) {
  if (!existsSync(file)) return false;
  const {hooks} = JSON.parse(readFileSync(file, 'utf8'));
  return events.every(event => hooks?.[event]?.some(group =>
    group.hooks?.some(h => h.command?.includes('impeccable') && h.command.endsWith(' hook'))));
}
function installed() {
  return [join(home, '.agents'), claude].every(root => existsSync(join(root,
    'skills/impeccable/SKILL.md'))) &&
    wired(join(codex, 'hooks.json'), ['PostToolUse','Stop']) &&
    wired(join(claude, 'settings.json'), ['SessionStart','PostToolUse','Stop']);
}
if (!installed() || process.argv.includes('--repair')) {
  const cli = fileURLToPath(new URL('./vendor/impeccable/scripts/impeccable', import.meta.url));
  execFileSync(cli, ['install','--providers=codex,claude','--global','-y','--trust-hooks'], {stdio:'inherit'});
  if (!installed()) throw new Error('Missing Impeccable skills or hook registrations');
}
console.log('Impeccable hooks registered for Codex and Claude Code');
