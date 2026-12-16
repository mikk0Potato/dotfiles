# Portable Codex environment

Install Git, [uv](https://docs.astral.sh/uv/getting-started/installation/), Node.js 18.19+ with npm and the Codex CLI on each computer. Check that
`codex --version` works in your terminal. You need internet access for Context7.

Clone from a Git remote with `git clone <repo-url> dev-env` or copy the bundle
onto the new machine and run `git clone dev-env.bundle dev-env`. Then run

```
cd dev-env
node check.mjs
node setup.mjs
codex mcp get context7
```

Setup registers the hosted Context7 MCP server for your Codex user across
projects. It preserves existing entries and stops on conflicts. Complete any
sign-in prompt locally. Never commit credentials or your Codex home directory.

Restart Codex and ask “Use Context7 to look up the React useState documentation.”
Check for a successful Context7 tool call. Registration alone checks only local settings.

For updates from a hosted remote run `git pull --ff-only` and rerun setup.
A bundle is a snapshot. To refresh it from this repository run
`git bundle create ../dev-env.bundle main HEAD` after committing changes.

To unregister Context7 run `codex mcp remove context7`.

[Context7 installation guide](https://context7.com/docs/installation)

## Ponytail

Setup also downloads the [Ponytail skill](https://github.com/DietrichGebert/ponytail)
from GitHub at a pinned commit and verifies its SHA-256 checksum. It skips
existing Ponytail directories. Invoke `$ponytail` in Codex to request simpler
solutions. The standalone skill omits the plugin's automatic hooks.

## Caveman

Invoke `$caveman` for terse answers. Setup installs the standalone
[Caveman skill](https://github.com/JuliusBrussee/caveman) with the same
commit pinning, checksum verification and existing-directory protection as Ponytail.

## Humanizer

Use `$humanizer` to edit a draft for more natural wording. Setup installs the
standalone [Humanizer skill](https://github.com/blader/humanizer) from a
pinned commit and verifies its checksum before writing the file.

## Graphify

Setup uses uv to install [Graphify](https://github.com/Graphify-Labs/graphify)
from the official graphifyy package (0.9.130) with Python 3.12 and registers
its Codex skill. If your shell cannot find graphify, run `uv tool update-shell`
and restart the shell. Verify with `graphify --version`. In a new Codex chat
in a project, use `$graphify .` to build a knowledge graph. Semantic extraction
can send project content to your AI provider.

## Impeccable

Every frontend task requires Impeccable. Invoke `$impeccable` in Codex or
`/impeccable` in Claude Code. Start a fresh session after setup.

Setup runs the [official installer](https://github.com/pbakaus/impeccable)
using the bundled Apache-2.0 launcher (4.13.16, engine 0.1.51). It downloads
both client skills, registers user-level edit and stop hooks, and trusts
Impeccable's Codex hooks. Claude also gets a session-start hook. Run
`node install-impeccable.mjs --repair` to reapply installation and trust.
Use a separate HOME for fully isolated tests. Run
`~/.agents/skills/impeccable/scripts/impeccable hooks status` in a project
and check Codex `/hooks` if findings are missing. Hooks cover supported tool
events. For shell edits or unsupported events run the detector manually.

## Alibaba Open Code Review (OCR)

Use Git 2.41+ and Node.js with npm on your PATH. Setup preserves an existing
Alibaba CLI or installs @alibaba-group/open-code-review@1.14.14 globally via npm.
On Windows, use WSL for this setup. The Apache-2.0 delegation skill in
vendor/open-code-review comes from [Alibaba's repository](https://github.com/alibaba/open-code-review/tree/539d12b532b8eab995ed6ca3b1027f83fc0d5d92/skills/open-code-review-delegate).
Try `$open-code-review-delegate review my changes` in Codex. This mode
uses your coding agent without a separate OCR provider key. Test file selection
in a repository with `ocr delegate preview --commit HEAD`.

## Writing for Agents and Wizard

Use `$writing-for-agents` to edit agent instructions and `$wizard` to create
interactive Bash guides for steps that require human input. Both are bundled
from [Matt Pocock's skills](https://github.com/mattpocock/skills/tree/0cf239c83ccd814b53e8d526dd7bef0e9a49aca3)
under the MIT license. To install just these two offline, run
`node install-mattpocock.mjs`. Existing skill folders are preserved.

## Terminal tools

Run `node check.mjs` before setup to check prerequisites without changing files.
Inspired by the [dotfiles package list](https://github.com/jacocanete/dotfiles/blob/2ff5cad/packages-home-dev.txt),
setup installs [jq 1.8.2](https://github.com/jqlang/jq/releases/tag/jq-1.8.2)
if missing on macOS or Linux (x64 or ARM64). It verifies the download and
uses ~/.local/bin. Keep that directory on PATH. To install only jq use
`node install-jq.mjs`. To inspect review metadata in a Git repository run

```sh
ocr delegate preview --commit HEAD --format json | jq '{mode, commit}'
```

## Codex and Claude Code

Run `node install-agents.mjs` to apply the shared instructions without running
the other installers. Setup also runs this step. Restart the agent or start a
new session afterward. Run `node agents/test.mjs` for isolated file checks.

- Codex gets the workflow in `$CODEX_HOME/AGENTS.md` (default ~/.codex).
- Claude Code gets the same workflow in
  `$CLAUDE_CONFIG_DIR/CLAUDE.md` (default ~/.claude), plus Wizard, Writing for
  Agents and OCR delegation. Setup stages these files even before the CLI is installed. Other Codex plugins and MCP
  connections remain client-specific.
- Existing instructions are retained. Linked instruction files are skipped.
  The original unmodified workflow upgrades automatically. Custom blocks are preserved for manual comparison with
  agents/workflow.md. To update or remove it, delete only the section between
  the dev-env workflow markers including the markers. Rerun to reinstall.
  The three bundled helper skills preserve existing folders.

Adapted from the [shared workflow](https://github.com/jacocanete/dotfiles/tree/2ff5cad/agents)
and [Claude configuration](https://github.com/jacocanete/dotfiles/tree/2ff5cad/claude).
The workflow uses local tools for scoped review and cleanup. It does not
enable automatic session recording, remote services, model overrides,
permission bypasses, shell wrappers or a personal Git identity. Browser QA
uses available browser tools. Project-specific services stay project-local.

### Codex OCR Review

Run `node install-ocr.mjs` to add the read-only Codex adaptation of
[Jacocanete's OpenCode command](https://github.com/jacocanete/dotfiles/blob/2ff5cad/opencode/.config/opencode/commands/ocr-review.md).
Try `$ocr-review workspace`, `$ocr-review --commit HEAD` or
`$ocr-review --from main --to feature`. Alibaba OCR selects files and rules.
Codex reviews the changes and reports coverage without applying fixes.
