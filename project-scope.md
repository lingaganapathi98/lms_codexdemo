# Learning Management System - Project Scope

**Source:** LMSPrd.pdf, Product Requirements Document v1.0, dated 10 December 2026  
**Status:** Draft for stakeholder review

## Purpose and objectives

Build a responsive learning management system for web and mobile browsers. Learners should be able to discover and compare courses, see pricing and access terms, enroll, learn, and track progress. Instructors need a course authoring and submission workflow; administrators need oversight of the catalog, orders, refunds, and learning outcomes.

The launch goal is an end-to-end journey from course discovery through enrollment and completion on desktop, tablet, and phone. The primary product metric is weekly active learners completing at least one lesson.

## Users

- **Prospective learners:** Search and compare courses, review syllabuses and prices, register, and purchase.
- **Enrolled learners:** Access lessons and quizzes, resume learning, track progress, and download completion certificates.
- **Instructors:** Create and preview courses, arrange modules and lessons, submit courses for review, and review learner results.
- **Administrators:** Review courses, manage catalog status and pricing, manage users, inspect orders and reports, and initiate refunds.

## First-release scope

### Discovery and accounts

- Public course catalog with keyword/title search and category, level, price, and duration filters. Only published courses appear in public search.
- Course cards showing the course name and current price; course details showing overview, outcomes, syllabus, instructor, prerequisites, duration, level, currency, price, and rating when available.
- Visible price and access terms before account creation or payment.
- Email/password registration and sign-in, profile, password reset, and role-based access for learners, instructors, and administrators.

### Commerce and enrollment

- Paid checkout through a hosted payment provider, with the order total and applicable tax shown before payment authorization.
- Free enrollment without payment details; free courses display “Free.”
- Successful payment creates one enrollment and a receipt; failed or canceled payment grants no paid access. Handle duplicate payment webhooks safely.
- Order history, transactional receipts, and administrator-initiated refunds.
- Show course name and price consistently on catalog cards, course detail, cart, checkout, confirmation, receipt, and order history. Use locale-aware formatting and a consistent currency code.
- Maintain one active list price and currency per course and retain the purchased price as a historical order snapshot.

### Learning and completion

- Structured modules with video and text lessons, designated previews, and full content limited to active enrollments.
- Lesson completion, resume from the last lesson, and module and course progress.
- Objective quizzes with grading and pass thresholds; downloadable certificates when completion rules are met. Certificates require all required lessons and a passing score on each required quiz.

### Publishing, administration, and reporting

- Instructor studio for course metadata, ordered modules and lessons, saving, previewing, and submitting for review. Draft and rejected courses remain private to their owner and administrators.
- Administrator approval or rejection, catalog status and pricing management, user management, order and enrollment visibility, and refund initiation.
- Transactional email for account, enrollment, payment, refund, and certificate availability.
- Admin reporting by course and date for visitors, conversion, revenue, enrollments, starts, completions, and refunds.
- Analytics for catalog and detail views, add-to-cart, checkout start, payment success/failure, enrollment, lesson starts and completions, quiz passes, course completion, and refunds, segmented by course and device without personally sensitive fields.

## Priorities

The PRD marks catalog/search, course detail, identity/access, checkout/enrollment, learning player, instructor studio, and admin console as **P0**. Quizzes/certificates, notifications, and reporting are **P1**. Both priorities are included in the stated first-release scope; sequencing or deferral requires stakeholder agreement.

## Out of scope for the initial release

Live classes, subscriptions, bundles, coupons, native mobile applications, community discussions, SCORM import, advanced recommendations, and enterprise tenant management are later-release items.

## Experience and technical boundaries

- Mobile-first React frontend with TypeScript; responsive layouts for current major browsers on phones, tablets, and desktops. Test at widths of 360, 768, and 1440 pixels.
- Accessible navigation, focus, labels, contrast, error messages, screen reader names, captions, and text alternatives, targeting WCAG 2.2 AA intent. Tap targets are at least 44 by 44 pixels.
- Node.js and Express REST API with validation, authorization, payment webhooks, business rules, and audit events.
- Relational persistence for core business data and object storage for media and certificates. Version published content edits to avoid unexpectedly changing lessons in progress.
- Integrations for hosted payments, transactional email, video delivery/CDN, and analytics. Operations include CI/CD, secrets management, structured logs, metrics, alerts, backups, and database migrations.

## Quality and operational targets

- Public catalog and course detail: p75 load under 2.5 seconds on a typical mobile connection. API: p95 under 500 ms, excluding external payment calls.
- Target 99.9% monthly availability after launch and document backup and restore procedures.
- Use TLS, salted password hashing, secure sessions or tokens, protected API role checks, rate limiting, and CSRF protection where applicable. Payment data stays with the provider.
- Minimize personal data, provide retention and deletion workflows, and document applicable regional compliance before launch.
- Monitor request errors, payment webhook failures, playback problems, checkout abandonment, and administrative changes, with alerts.

## Delivery phases

1. **Foundation:** Identity, roles, content model, design system, and course browsing.
2. **Commerce:** Price display, checkout, payment webhooks, enrollment, and receipts.
3. **Learning:** Player, progress, quizzes, certificates, and instructor/admin workflows.
4. **Launch readiness:** Accessibility, performance and security review, analytics, support runbook, and production pilot.

## Launch acceptance

- The purchase-to-completion journey passes on mobile, tablet, and desktop.
- All six launch catalog entries show their approved names and prices consistently across commerce screens.
- Access control, duplicate webhook handling, refunds, backups, and critical alerts are verified.
- Product, engineering, design, QA, legal/privacy, and operations sign off on their launch checks.

## Assumptions, dependencies, and open decisions

- The PRD's six course titles and USD prices are illustrative planning assumptions, not approved publication content. The business owner must confirm the catalog and prices.
- Confirm markets, currencies, tax handling, payment provider and methods, refund window, dispute behavior, discount policy, and whether instructors can set prices.
- Confirm whether courses are self-paced only, who can author and approve them, quiz pass thresholds and retake limits, and certificate policy and wording.
- Confirm media rights, caption availability, brand assets, accessibility policies, and data residency constraints.
- The source PRD itself states that an earlier reference PRD was unavailable. Reconcile this scope against that reference if it becomes available.
