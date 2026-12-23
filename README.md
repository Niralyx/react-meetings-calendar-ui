<div align="center">

# 📅 React Meetings & Calendar UI

**Clean SaaS Meetings & Calendar Scheduling UI built with React 19, TypeScript, Vite, and Tailwind CSS v4.**

<p>
  <img src="https://img.shields.io/badge/React-19-087EA4?style=for-the-badge&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-7.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Vite-8.x-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/License-MIT-10B981?style=for-the-badge" alt="MIT License" />
</p>

<p>
  <a href="#-ui-showcase">Screenshots</a> •
  <a href="#-key-features">Features</a> •
  <a href="#-quick-start">Quick Start</a> •
  <a href="#-keyboard-shortcuts">Shortcuts</a> •
  <a href="#-workspace-ui-collection">UI Collection</a>
</p>

<br />

<img src="./docs/screenshots/meetings-week.png" alt="React Meetings UI — Weekly Calendar, Mini Calendar & Up Next" width="100%" />

</div>

---

## ✨ UI Showcase

<table>
  <tr>
    <td width="50%" align="center">
      <strong>🗓️ Clean Dot-Row Month Calendar View</strong>
      <br /><br />
      <img src="./docs/screenshots/meetings-month.png" alt="Month Calendar View" width="100%" />
    </td>
    <td width="50%" align="center">
      <strong>📋 Slide-Over Meeting Detail Drawer</strong>
      <br /><br />
      <img src="./docs/screenshots/meetings-drawer.png" alt="Meeting Detail Drawer" width="100%" />
    </td>
  </tr>
  <tr>
    <td colspan="2" align="center">
      <strong>✨ 4-Step Split Schedule Meeting Wizard</strong>
      <br /><br />
      <img src="./docs/screenshots/meetings-wizard.png" alt="4-Step Schedule Meeting Wizard" width="88%" />
    </td>
  </tr>
</table>

---

## 🚀 Key Features

| Area | What's Included |
| :--- | :--- |
| **Day, Week & Month Views** | Switch cleanly between a focused **Day** timeline, a 7-day **Week** hourly grid with overlap lane layout and current-time line, and a compact dot-row **Month** grid. |
| **Mini Calendar & Active Week Strip** | Compact overview calendar highlighting the currently viewed week band, active day tile, Today indicator, and color-coded meeting dots. |
| **Up Next Chronological Feed** | Live upcoming meetings list with customer emblems and quick-open detail drawers (plus slide-over overview drawer on mobile/tablet). |
| **4-Step Split Schedule Wizard** | Create meetings via `+ New meeting` or by clicking any open calendar slot: Title & Customer → Attendees → Date/Time with busy slot detection → Video Provider & Agenda. |
| **Meeting Detail Drawer** | Copy video room links (`Google Meet`, `Zoom`, `Microsoft Teams`), inline reschedule with **overlap conflict detection**, manage attendees, add/delete notes, edit agenda, and cancel with confirmation. |
| **Filters & Persistence** | Filter by category color or video platform, search meetings (`⌘ F`), and persist all changes automatically in `localStorage`. |

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `T` | Jump to **Today** (`Oct 27`) |
| `D` / `W` / `M` | Switch between **Day**, **Week**, and **Month** views |
| `N` | Open the **New meeting** wizard |
| `⌘ F` / `Ctrl + F` | Focus meeting search bar |
| `⌘ K` / `Ctrl + K` | Focus sidebar navigation search |

---

## 🛠️ Quick Start

> **Prerequisites:** Node.js `20.19+` (or `22.12+`) and npm `10+`.

```bash
# Clone the repository
git clone https://github.com/Niralyx/react-meetings-calendar-ui.git
cd react-meetings-calendar-ui

# Install dependencies
npm install

# Start development server at http://localhost:3000
npm run dev
```

| Script | Purpose |
| :--- | :--- |
| `npm run dev` | Start Vite dev server on port `3000` (opens `/meetings`) |
| `npm run build` | Type-check (`tsc -b`) and create production bundle |
| `npm run lint` | Run `oxlint` static analysis |
| `npm run preview` | Preview production build on port `3000` |

---

## 📁 Project Structure

```text
src/
├── components/
│   ├── common/          # Avatar, Badge, Button, EmptyState, Input, Modal, SearchInput
│   └── layout/          # AppLayout, Sidebar, MobileNavigation, Navbar, QuickChatModal
├── contexts/            # UI state context
├── data/                # Seed meetings & workspace navigation JSON
├── hooks/               # useSidebar, useMobileMenu, useUIContext
├── pages/
│   ├── Meetings/        # Day/Week/Month grids, MiniCalendar, UpNextList, 4-step Wizard, Detail Drawer
│   └── Placeholder/     # Lightweight placeholder view for non-meeting sidebar routes
├── routes/              # AppRoutes (/ -> /meetings) & route metadata
└── styles/              # Tailwind CSS v4 @theme tokens & utility rules
```

---

## 🎨 Workspace UI Collection

Explore the other standalone SaaS UIs built with the same clean design system:

| Project | Description | Repository |
| :--- | :--- | :--- |
| **App Library UI** | Integrations marketplace with card/table views, OAuth wizard & Manage View drawer | [Niralyx/react-app-library-ui](https://github.com/Niralyx/react-app-library-ui) |
| **Workspace Chatbot UI** | Editorial prompt composer, structured output cards, persistent history & memory manager | [Niralyx/react-workspace-chatbot-ui](https://github.com/Niralyx/react-workspace-chatbot-ui) |

---

<div align="center">

MIT © 2026 [Niralyx](https://github.com/Niralyx) — Built with React 19, TypeScript & Tailwind CSS v4

</div>
