# Repository Guidelines

## Project Structure & Scope

This repository currently contains planning documents, not an LMS implementation. Read `project-scope.md` for the first-release boundaries and `LMSPrd.pdf` for the source requirements. `package.json` and `package-lock.json` currently declare the Codex CLI dependency; `node_modules/` contains installed dependencies. There are no application source, test, or asset directories yet. Establish and document those directories when implementation begins.

The planned architecture is a React and TypeScript frontend with a Node.js and Express API, relational persistence, and object storage. Keep proposed functionality within the documented release scope and identify unresolved product decisions rather than treating illustrative catalog prices as approved.

## Development Commands

- `npm ci` installs the dependencies exactly as recorded in `package-lock.json`.
- `npm run` lists available package scripts. No build, development, lint, or test scripts are currently defined.

When adding an application, provide scripts and document the commands needed to run, build, and test it. Update the lockfile when dependencies change.

## Style & Naming

Use clear, descriptive names and consistent formatting within each file. Keep Markdown headings descriptive and use relative links for repository documents. The intended frontend language is TypeScript; follow the project's formatter and linter once configured. Do not claim a particular indentation or naming convention is established before tooling or source code exists.

## Testing & Review

No test framework or coverage threshold is configured. Add meaningful tests alongside implementation, document their location and command, and cover changed behavior. For learner-facing work, check responsive layouts at 360, 768, and 1440 pixels and test keyboard and screen reader access on critical flows. Verify payment and enrollment behavior, including duplicate webhooks, when those features are implemented.

After creating a new application page, read and follow [the code-reviewer skill](skills/code-reviewer/SKILL.md) to review it and update the root `codeReview.html` before completing the task. Apply it also when a page review is requested.

## Commits & Pull Requests

No Git history is available here to establish a commit convention. Write concise, imperative commit subjects that describe the change. In pull requests, explain the behavior and motivation, link relevant issues or decisions, list verification performed, and include screenshots for visible UI changes.

## Security & Configuration

Keep credentials and environment secrets out of version control. Apply authorization to protected APIs, minimize personal data, and leave payment data with the hosted provider. Document required configuration and provide safe examples when services are introduced.
