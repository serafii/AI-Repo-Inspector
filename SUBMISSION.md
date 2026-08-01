# Submission

## What did you investigate first, and why?

I started by running the CLI tool against local and invalid repository paths to compare its behavior with the documented behavior.

## What did you choose to implement or fix?

- Fixed the MCP `repo_path` input mismatch.
- Preserved CLI repository paths containing spaces.
- Reported failed validation commands instead of stopping the whole review.
- Added a 60-second timeout for validation commands.
- Added empty-result messages to reports.
- Added working JSON output for CLI and MCP.
- Fixed the packaged CLI binary path.
- Made MCP inspection-only by removing validation command execution.

## What did you intentionally not do?

I did not implement all Git edge cases, such as handling repositories without a `main` branch, untracked-file detection, or others.

## Interface decision

- Decision: Hybrid, CLI-first
- Primary user and execution environment: Developers running the CLI locally in repositories they control. MCP is available for AI coding clients in the same local workspace.
- Trust boundary and allowed capabilities: The CLI can execute requested validation commands, while the MCP is inspection-only and does not execute additional commands.
- Reliability, discoverability, latency/context, and output tradeoffs: CLI is the clear interface for deliberate validation. MCP avoids command execution to reduce risk and latency for agent users. Validation commands have a 60-second timeout.
- How supported interfaces remain consistent: CLI and MCP use the same core repository-review logic and support Markdown and JSON reports. The only intentional difference is that validation execution is CLI-only.
- Evidence that would change this decision: I would reconsider MCP validation if there were a strong need to run validation commands and it could require explicit approval and repository restrictions.

## How did you use an AI coding agent?

I used Claude Code and Codex through VS Code to inspect the repository, suggest changes, and help verify the implementation.

## Where did you check, correct, or reject an AI suggestion? (required)

I checked the MCP tool schema and corrected the repository input from `repoPath` to `repo_path`, because the schema advertised `repo_path`. I also corrected the existing JSON option and implemented a real output format.

## Commands used to verify the result, with outcomes

- `npm run typecheck` — passed.
- `npm test` — passed.
- `npm run build` — passed.
- `git diff --check` — passed.
- Ran the compiled CLI with `--format json` and parsed the generated JSON report successfully.

## A blocker you hit and how you approached it

I first tested the CLI against a local repository with:

`npm run inspector -- review --repo ../TradingBot --format markdown`

It did not work as expected, so I inspected the CLI and Git-review flow, then tested the tool using valid local repository paths and explicit base references where needed.

## Known limitations and the next three things you would do

Known limitations:

- Git change detection does not cover all branches, untracked-files, and working-tree edge cases.
- Validation output does not have a size limit.
- More tests are needed to evaluate edge cases.

Next three things:

1. Limit validation output size.
2. Add more tests for the CLI and MCP server.
3. Improve Git change detection.

## Approximate focused-work time

- Start: 12:05 AM
- Finish: 1:35 AM
