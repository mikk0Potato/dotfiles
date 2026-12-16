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
