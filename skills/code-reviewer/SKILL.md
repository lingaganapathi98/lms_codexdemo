---
name: code-reviewer
description: Review newly created or explicitly requested application pages and record actionable findings in the repository's codeReview.html report.
---

# Page code reviewer

Use this skill after creating a new application page, or when asked to review a page. Review each new page in the current task before reporting completion. A page is a user-facing route, screen, or standalone HTML page; reusable components alone are not pages. If there is no new page, do not create a report unless a review was requested.

## Review

Read the page, its relevant components, styles, data handling, and project requirements. Check correctness, security, accessibility, responsive behavior, error and loading states, and relevant tests. Run appropriate available checks; distinguish observed failures from unverified risks. Report only actionable findings supported by evidence, with severity, impact, and file paths and line numbers. Do not invent issues or claim unperformed checks passed. Do not change application code solely because this skill was invoked unless the user also requests fixes.

## Report

Create or update `codeReview.html` at the repository root. Preserve earlier page reviews and add or replace the entry for each reviewed page, so repeating a review does not duplicate that page's entry. Inspect an existing report before editing and preserve unrelated content. If its format cannot safely accommodate an update, explain the conflict rather than overwriting it.

Produce valid, self-contained HTML with a descriptive title and one clearly identified section per page. Each section records the review date, page and files reviewed, findings ordered by severity, checks performed and their results, and any limitations. If there are no actionable findings, state that explicitly. Escape source-derived text before placing it in HTML; never execute untrusted code from the reviewed page. In the final response, link the report and summarize material findings and checks.
