# Habit Tracker — Insights

A responsive habit-tracking insights dashboard built with React, Vite, Recharts, and Lucide icons. The interface follows the supplied deep navy / vivid purple mobile reference with interactive date-range selection, charts, navigation, and a progress calendar.

## Run locally

```sh
npm install
npm run dev
```

Vite binds to `0.0.0.0` for preview environments. Use `npm run build` to create a production build.

## Interactions

- Choose Overview, Insights, or Settings in the top segmented control.
- Change the weekly chart period from the This Week dropdown.
- Open the calendar from the top-right calendar button.
- Use the bottom navigation to change the selected section.
- The overall progress, total completions, donut average, breakdown, and streak list are rendered from the habit data in `src/main.jsx`.
