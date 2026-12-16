## Development workflow

- For multi-step changes, state the intended outcome and how you will verify it. Work in small increments that can be tested independently. Keep unrelated local edits out of the diff.
- Before introducing a dependency, check the project's existing utilities and standard library. Use Ponytail for a focused simplification pass when available.
- For version-sensitive API questions, check the lockfile and consult Context7 for that version when available. Fall back to official docs.
- For unfamiliar cross-module changes, consult an existing Graphify graph if available. Confirm relationships in current source before editing. Check data-sharing restrictions before generating a graph.

## Mandatory Impeccable workflow

- Invoke Impeccable before every frontend task, including planning, implementation, bug fixes, reviews, styling, accessibility and UI copy. Use `$impeccable` in Codex or `/impeccable` in Claude Code. Load project context and the relevant playbook before making changes. If the skill is unavailable, restore it or report the blocker before proceeding.
- Follow the project's design system and the user's brief. Check hierarchy, typography, color, spacing, responsiveness and accessibility. For reviews, report findings without editing unless asked.
- Before completing frontend changes, critique the result, audit accessibility and polish in scope. Inspect rendered narrow and wide layouts, focus, keyboard interaction and relevant error states. Review automatic design findings. If hooks did not cover an edit, run Impeccable's detector manually on the affected files. Fix confirmed issues and recheck. Report unverified items and never claim a skipped check passed.

## Writing and setup
- When editing agent instructions, use writing-for-agents if installed. For a repeatable sequence of manual setup steps, consider Wizard. Keep credentials out of scripts and logs.
- Use Caveman and Humanizer only on request. Preserve exact commands, identifiers and error messages.

## Verification and review

- Run the smallest relevant tests first, then broader checks as warranted. Inspect the final diff for accidental files, secrets and unrelated changes.
- For substantive code changes, use open-code-review-delegate if available. Preview the scope with ocr delegate preview. Use --commit for one commit or --from and --to for a range. Use workspace scope only if all changes belong to the task. For mixed work, review the relevant hunks manually.
- A preview selects files. Complete the actual review against the requested behavior. Check error paths, regressions and missing tests. Verify each finding in context before fixing it. If delegation is unavailable, review the diff directly and disclose the limitation.
- For larger changes, look for redundant logic after correctness fixes. Preserve behavior, rerun affected tests and review the revised diff. Report scope, remaining issues and checks actually run.
- Check the active Git identity and staged paths before committing. Keep personal and work identities separate. Use local-only development servers unless external access is requested.
