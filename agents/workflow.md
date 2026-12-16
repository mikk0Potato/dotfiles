## Development workflow

- For multi-step changes, state the intended outcome and how you will verify it. Work in small increments that can be tested independently. Keep unrelated local edits out of the diff.
- Before introducing a dependency, check the project's existing utilities and standard library. Use Ponytail for a focused simplification pass when available.
- For version-sensitive API questions, check the lockfile and consult Context7 for that version when available. Fall back to official docs.
- For unfamiliar cross-module changes, consult an existing Graphify graph if available. Confirm relationships in current source before editing. Check data-sharing restrictions before generating a graph.
- For UI changes, use Impeccable when available. Check the rendered result at narrow and wide widths, keyboard navigation, focus states and relevant error states. Report what you could not test.
- When editing agent instructions, use writing-for-agents if installed. For a repeatable sequence of manual setup steps, consider Wizard. Keep credentials out of scripts and logs.
- Use Caveman and Humanizer only on request. Preserve exact commands, identifiers and error messages.

## Verification and review

- Run the smallest relevant tests first, then broader checks as warranted. Inspect the final diff for accidental files, secrets and unrelated changes.
- For substantive code changes, use open-code-review-delegate if available. Preview the scope with ocr delegate preview. Use --commit for one commit or --from and --to for a range. Use workspace scope only if all changes belong to the task. For mixed work, review the relevant hunks manually.
- A preview selects files. Complete the actual review against the requested behavior. Check error paths, regressions and missing tests. Verify each finding in context before fixing it. If delegation is unavailable, review the diff directly and disclose the limitation.
- For larger changes, look for redundant logic after correctness fixes. Preserve behavior, rerun affected tests and review the revised diff. Report scope, remaining issues and checks actually run.
- Check the active Git identity and staged paths before committing. Keep personal and work identities separate. Use local-only development servers unless external access is requested.
