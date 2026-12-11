# Home Page Specification

## Comment

This specification describes the public home page for the learning management system. It is a planning document; implementation must follow [project scope](../project-scope.md). Course names, prices, imagery, and contact details require approval before publication.

## Main Topic

Build a responsive React and TypeScript home page as part of a single-page application (SPA), providing clear entry points to course discovery and registration.

## Sub Topics

### Project setup

- Scaffold the React and TypeScript application using an `npx` command, for example `npx create-vite@latest <app-directory> -- --template react-ts`. Choose an application directory that does not overwrite existing repository files.
- Document the resulting application structure and commands for development, building, and testing. Update the lockfile when dependencies change.
- Implement client-side navigation appropriate for an SPA, with direct links to each destination working on refresh when deployed.

### Navigation and content

- Place a responsive course slider immediately below the navigation, with slides for MEAN stack, MERN stack, Full stack, and Angular. Each slide includes a short course description, price, and 10% winter offer. Prices and offer are illustrative until approved; do not present them as a live promotion.
- Include a relevant picture and an easy-to-find course discovery link on each slide. Imagery requires approval before publication.
- Advance slides every five seconds, with previous and next arrow controls and a pause control. Pause rotation during interaction and respect reduced-motion preferences.
- Provide navigation options for **Home**, **Courses**, **Registration**, **External Data**, **Contact Us**, **Sign In**, and **Help**, in that order. Sign In navigates to `/sign-in` through the application's pathname routing.
- Hovering over Courses reveals a table with MEAN stack, MERN stack, and Full stack in separate rows. Hovering over MEAN stack reveals an adjacent column with Mongo, Express, Angular, and Node in separate rows. Make both tables accessible with keyboard and touch controls.
- Help links to a section displaying emergency contact **1001** and emergency email **emergengy.llm@gmail.com**.
- The footer links to `/dashboard`, which shows all registration counts by location and historical course counts from registrations made before course selection was removed. It identifies leading categories including ties and refreshes from the database. These are registrations, not confirmed admissions.
- Provide a responsive button that fetches users from `https://jsonplaceholder.typicode.com/users` using Axios. Display the results in a styled, responsive table in the page body. Include loading, empty, and error states, with a way to retry a failed request.
- Home navigates back to the course list. The page introduces the learning platform and provides a clear path to explore courses or register.
- Courses leads to course discovery; Registration navigates to `/registration`; Contact Us provides a way to find approved contact information. Define contact details with the product owner where they are not yet available.
- Use approved course content and pricing only; do not present illustrative prices as approved.

### Visual design

- Use **League Spartan** for both body text and headings, with a suitable sans-serif fallback.
- Use solid, muted colors throughout. Do not use vibrant gradients.
- Display images in grayscale by default and reveal their color on interaction. Support both pointer hover and keyboard focus where the image or its associated card is interactive.
- Apply `cubic-bezier(0.16, 1, 0.3, 1)` to all reveal animations for a weighted motion feel. Respect reduced-motion preferences by removing or reducing nonessential animation.

### Responsive behavior and accessibility

- Design mobile-first and adapt the navigation, content, and imagery to phone, tablet, and desktop screens. Verify layouts at 360, 768, and 1440 pixels.
- Use semantic landmarks, accessible labels and image alternatives, visible keyboard focus, sufficient contrast, and touch targets of at least 44 by 44 pixels. Check critical flows with keyboard and screen reader access, targeting WCAG 2.2 AA.

### Acceptance criteria

- The home page renders in a React and TypeScript SPA and its navigation options lead to their intended destinations. Home returns to the course list; the External Data button loads users into a responsive table in the page body; Help displays the emergency contact and email.
- The page remains usable at the specified viewport widths and supports keyboard navigation.
- Body and heading typography uses League Spartan; colors are solid and muted.
- Images start in grayscale and reveal color on interaction; reveal animations use the specified easing and respect reduced-motion settings.
- Application setup, run, build, and test commands are documented when the application is implemented.
