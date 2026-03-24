# TaskFlow Lite

Your client-side task management solution.

## Overview

TaskFlow Lite is a single-page task manager built with vanilla JavaScript, modularized by responsibility:

- `index.html`: Application shell and accessible UI structure
- `styles/main.css`: Main visual styling and responsive behavior
- `styles/utilities.css`: Shared utility classes
- `app.js`: Entry point and controller logic
- `modules/storage.js`: localStorage abstraction
- `modules/render.js`: DOM rendering layer
- `modules/validation.js`: Input validation and error handling

## Architecture Decisions

The app follows an MVC-like split:

- Model: In-memory `tasks` array synchronized with localStorage
- View: Pure render helpers in `modules/render.js`
- Controller: Event listeners in `app.js` map user actions to model updates and re-rendering

Why this approach:

- Keeps business logic separated from UI structure
- Makes it easier to test and evolve each layer
- Prevents tightly coupled DOM and storage code

## Core Features Implemented

1. Create tasks with auto-generated IDs and timestamps
2. Read/render tasks with completion states
3. Update tasks by toggling completion and inline editing
4. Delete tasks with confirmation prompts
5. Filter tasks by `All`, `Active`, `Completed`
6. Clear completed tasks with confirmation
7. Real-time validation with user feedback
8. Empty-state rendering when no tasks match the filter
9. Task counters for total/active/completed
10. Dark/light mode toggle persisted in localStorage

## localStorage Schema

### Tasks

Key: `taskflow_tasks`

Example value:

```json
[
  {
    "id": 1700000000000,
    "text": "Learn JavaScript",
    "completed": false,
    "createdAt": "2026-03-24T12:00:00.000Z"
  }
]
```

### Theme

Key: `taskflow_theme`

Possible values:

- `"dark"`
- `"light"`

## Event Flow Diagram

```text
User Action
   |
   v
Controller (app.js event listeners)
   |
   |-- validate input (validation.js)
   |-- mutate tasks state
   |-- persist state (storage.js)
   v
Render UI (render.js)
   |
   v
Updated DOM
```

## Accessibility Notes

- Semantic form and button types
- `aria-live` for task list and status toast
- Error messages announced with `role="alert"`
- Keyboard support for inline edit (`Enter` to save, `Escape` to cancel)

## Manual Test Checklist

1. Add 50+ tasks and verify smooth rendering
2. Reload page and verify data persistence
3. Toggle completion and verify counters update
4. Edit task text and verify validation still applies
5. Delete single tasks and clear completed with confirmation
6. Switch filters and verify list accuracy
7. Test on mobile viewport widths (<= 520px)
8. Toggle dark/light mode and reload

## Run

Open `index.html` in any modern browser.

For production deployment, publish this folder to Netlify or GitHub Pages.
