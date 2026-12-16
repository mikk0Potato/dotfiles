import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const hashes = {
  'linux-amd64': 'b1c22172dd303f3be49e935aa56aa48a8b7a46e0bc838b4997d3bb451495870f',
  'linux-arm64': '8b85c817833814ddca00a144c33705546355afccf0cf39b188f3cdb48b852309',
  'macos-amd64': 'e94b266e3c26690550006abe63152b782280f4e14374accdf04cbde844f00bc0',
  'macos-arm64': '2d75340ba57a4b4b4c8708a21c2dc8e958a48aaa8bba13b27f77f6e4c0eca07e'
};
const platform = process.platform === 'darwin' ? 'macos' : process.platform;
const key = platform + '-' + (process.arch === 'x64' ? 'amd64' : process.arch);
const bin = join(homedir(), '.local', 'bin');
const file = join(bin, 'jq');
if (spawnSync('jq', ['--version']).status === 0) {
  console.log('Using existing jq');
} else if (existsSync(file) || !hashes[key]) {
  console.warn('Skipping jq. Check your PATH and platform:', key, file);
} else {
  const response = await fetch('https://github.com/jqlang/jq/releases/download/jq-1.8.2/jq-' + key);
  if (!response.ok) throw new Error('jq download failed: ' + response.status);
  const data = Buffer.from(await response.arrayBuffer());
  if (createHash('sha256').update(data).digest('hex') !== hashes[key]) throw new Error('jq checksum mismatch');
  mkdirSync(bin, {recursive:true});
  writeFileSync(file, data, {flag:'wx', mode:0o755});
  console.log('Installed', file);
}
