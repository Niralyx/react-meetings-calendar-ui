# React Meetings & Calendar UI

A crisp, full-featured SaaS **Meetings & Calendar Scheduling UI** built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS v4**. Designed for customer-facing teams, CRMs, and productivity suites that need Day/Week/Month calendar views, conflict-aware scheduling, and rich meeting drawers.

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-7.x-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?style=flat-square&logo=vite&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## Features

- **Day, Week & Month Calendar Views:** Switch effortlessly between a focused single-day timeline, a 7-day hourly grid with overlap lane layout and live time indicator, and a compact dot-row month view.
- **Compact Mini Calendar & Active Week Strip:** Right-side overview calendar highlighting the active week band, selected day, Today badge, and color-coded event indicator dots.
- **Up Next Chronological Feed:** Real-time list of upcoming meetings with customer emblems and quick access to meeting details (plus responsive slide-over drawer on mobile/tablet).
- **4-Step Split Schedule Wizard:** Interactive `+ New meeting` (or click-any-slot) flow with live visual previews:
  1. **Details:** Title presets and custom customer selector with invitation card preview.
  2. **Attendees:** Customer contacts and team member chips with circular orbit preview.
  3. **Date & Time:** Mini calendar, duration picker (`15m`–`60m`), automatic greying-out of busy slots, and single-day timeline preview.
  4. **Video & Agenda:** `Google Meet`, `Zoom`, and `Microsoft Teams` room setup, color label, and agenda.
- **Right-Side Meeting Detail Drawer:** Copy join links, launch rooms, inline reschedule with automatic **overlap conflict detection**, manage attendees, add/delete meeting notes, edit agenda, and cancel meetings with two-step confirmation.
- **Filters, Shortcuts & Persistence:** Filter by color track or video provider, search meetings (`⌘ F`), navigate with keyboard shortcuts (`T` Today, `D` Day, `W` Week, `M` Month, `N` New meeting), and persist edits in `localStorage`.

## Tech Stack

- **Framework:** React 19 + React Router DOM 7
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** Lucide React
- **Tooling:** Vite 8 + Oxlint

## Getting Started

> Requires **Node.js 20.19+** (or 22.12+).

```bash
git clone https://github.com/Niralyx/react-meetings-calendar-ui.git
cd react-meetings-calendar-ui
npm install
npm run dev
```

The development server runs at **`http://localhost:3000`** and opens directly on `/meetings`.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server on port `3000` |
| `npm run build` | Type-check (`tsc -b`) and build for production |
| `npm run lint` | Run `oxlint` checks |
| `npm run preview` | Preview the production build on port `3000` |

## Project Structure

```text
src/
├── components/
│   ├── common/          # Reusable Avatar, Badge, Button, EmptyState, Input, Modal, SearchInput
│   └── layout/          # AppLayout, Sidebar, MobileNavigation, Navbar, QuickChatModal
├── contexts/            # UI state provider
├── data/                # Seed meetings and navigation config JSON
├── hooks/               # useSidebar, useMobileMenu, useUIContext
├── pages/
│   ├── Meetings/        # Day/Week/Month grids, MiniCalendar, UpNextList, 4-step Wizard, Detail Drawer
│   └── Placeholder/     # Lightweight placeholder view for non-meeting sidebar routes
├── routes/              # AppRoutes (/ -> /meetings) and route metadata
└── styles/              # Tailwind v4 @theme design tokens and base rules
```

## Related UI Projects

Part of the **Locally inc. Workspace UI Collection**:
- [react-app-library-ui](https://github.com/Niralyx/react-app-library-ui) — App Library & Integrations Marketplace UI
- [react-workspace-chatbot-ui](https://github.com/Niralyx/react-workspace-chatbot-ui) — Workspace Chat Bot & Prompt Composer UI

## License

MIT © 2026 [Niralyx](https://github.com/Niralyx)
