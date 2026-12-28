# React Practice Projects

Small, focused React projects by **Muhammad Hamza Khan** for practising
component design, state management, accessibility, and testing — the same
fundamentals used in production React and Next.js work.

## Projects

### Task Tracker

An accessible task tracker built with React hooks:

- Add tasks with a controlled form (blank tasks are rejected)
- Mark tasks complete, delete tasks, and clear completed tasks
- Filter by **All / Active / Completed** with `aria-pressed` toggle buttons
- Live active/completed counts derived from state with `useMemo`
- Tasks persist in `localStorage` and are restored on reload
- Screen-reader announcements (`aria-live`) for add/delete/clear actions
- Visible focus states and a responsive layout

Source: [`src/components/TaskTracker.js`](src/components/TaskTracker.js)

### Searchable Project Table

An accessible data table for practising derived state and table semantics:

- Live search across project name, stack, type, and year, with a clear button
- Sortable columns (click again to reverse) with `aria-sort` on the active
  column header and a visual direction indicator
- Semantic table markup: `caption`, `scope="col"` / `scope="row"` headers
- `aria-live` result count and a clear empty state when nothing matches
- Filtering/sorting logic in a pure, unit-tested helper
  (`filterAndSortProjects`) that never mutates its input
- Horizontally scrollable on small screens instead of squashing columns

Source: [`src/components/ProjectTable.js`](src/components/ProjectTable.js)

### Accessible FAQ Accordion

The WAI-ARIA accordion pattern, practised properly:

- One answer open at a time; clicking the open question closes it
- `aria-expanded` / `aria-controls` on each header button, answer panels as
  labelled `region`s, questions as real headings
- Full keyboard support: **ArrowUp / ArrowDown** (with wrap-around),
  **Home**, and **End** move between question headers
- Focus movement logic in a pure, unit-tested helper
  (`getNextHeaderIndex`)

Source: [`src/components/FaqAccordion.js`](src/components/FaqAccordion.js)

### Accessible Contact Form

Form validation practised the accessible way:

- Pure, unit-tested `validateContactForm` helper (name, email format,
  project type, message length 20–500) — every broken rule reported at once
- Inline errors linked to their fields with `aria-invalid` +
  `aria-describedby`, not colour alone
- Submitting with errors moves focus to the first invalid field
- Fixing a field clears only that field's error
- Success is announced via `role="status"` and the form resets
  (demo only — nothing is sent)

Source: [`src/components/ContactForm.js`](src/components/ContactForm.js)

## Getting started

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Tests

```bash
npm test
```

Component tests (React Testing Library) cover adding tasks, rejecting blank
input, filtering, toggling completion, deleting, and `localStorage`
persistence, plus project-table search, sorting (including `aria-sort`),
empty state, and the pure filter/sort helper, plus accordion
open/close behaviour, ARIA wiring, keyboard navigation, and the pure
focus-movement helper, plus contact-form validation rules, linked inline
errors with focus management, per-field error clearing, and the success
announcement.

## Production build

```bash
npm run build
```

## Tech stack

- React 19
- Create React App (`react-scripts`)
- Bootstrap 5 (navbar)
- React Testing Library + Jest

## Author

Muhammad Hamza Khan — Full-Stack Developer (Frontend-Focused)

- GitHub: [@hamza31202](https://github.com/hamza31202)
- LinkedIn: [hamza-khan-fullstack-developer](https://www.linkedin.com/in/hamza-khan-fullstack-developer/)
- Portfolio: [hamzakhan-com.netlify.app](https://hamzakhan-com.netlify.app)
