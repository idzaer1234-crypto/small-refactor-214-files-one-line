# Example input

Review the staged and unstaged Git changes before I commit. The task is described as a “small refactor”. Check whether the actual diff supports that description, identify unrelated edits and risk areas, and draft one factual commit subject plus one humorous alternative.

# Example output

**Verdict:** Mixed-scope change; the “small refactor” label is not supported by the observed scope.

**Observed scope:** 18 distinct changed paths in the supplied name-status output: 12 modified, 3 added, and 3 deleted. This count is based on Git output, not the task title.

**Findings**
- **Medium — `config/auth.ts`:** The diff changes the default token-expiry value. That is a behavior change, not only a refactor.
- **Low — `docs/old-setup.md`:** The file is deleted; no replacement documentation is visible in the supplied diff.
- **Info — tests:** No test-run output was supplied, so test status is unverified.

**Commit messages**
- Recommended: `refactor: reorganize auth configuration`
- Humorous: `refactor: moved the furniture; changed the thermostat`

**Limitation:** The full working tree was not inspected; this assessment covers only the supplied output.
