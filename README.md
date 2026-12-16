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
persistence.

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
