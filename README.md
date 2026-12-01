# Kanban Board

A clean, responsive Kanban task management board built with React, TypeScript, and Tailwind CSS. Designed for smooth drag-and-drop workflow management with persistent local browser storage.

🔗 **Live Demo:** [kanban.yakan.dev](https://kanban.yakan.dev)

![Kanban Board Preview](./src/assets/preview.png)

## Features

- **Drag & Drop Workflow:** Reorder tasks within columns or move them seamlessly across `Backlog`, `To-Do`, `In Progress`, and `Done` using `@dnd-kit/react`.
- **Automatic Timestamps:** Tracks `Created` timestamps upon task creation and automatically updates `Updated` timestamps whenever a task is dropped into a new column or reordered.
- **Persistent Storage:** All tasks and board states are automatically synced to `localStorage`, preserving your board across browser sessions without requiring a backend.
- **Smooth UI Interactions:** Includes non-destructive exit animations on task deletion and visual drag feedback.
- **Responsive Layout:** Adapts cleanly across desktop and mobile viewports.

## Tech Stack

- **Framework:** React + TypeScript + Vite
- **UI Components:** shadcn/ui
- **Styling:** Tailwind CSS
- **Drag & Drop:** `@dnd-kit/react`
- **Icons:** Lucide React
- **Deployment:** Vercel

## Project Structure

```text
src/
├── assets/
│   ├── icon.png              # Browser tab icon image
│   └── preview.png           # A preview image of the app for GitHub
├── components/
│   └── ui/                   # Reusable shadcn/ui primitives (Card, Badge, Input, etc.)
├── lib/
│   └── utils.ts              # Tailwind class merging utility (cn)
├── types/
│   └── kanban.ts             # TypeScript interfaces for tasks and component props
├── App.tsx                   # Root layout wrapper
├── exampleTasks.json         # Initial seed tasks for first-time visitors
├── Footer.tsx                # Minimalist app footer
├── Header.tsx                # Minimalist app header
├── KanbanAddTaskMenu.tsx     # Task creation input and submission controls
├── KanbanBoard.tsx           # Main board state, DnD provider, and localStorage sync
├── KanbanColumn.tsx          # Droppable status columns with task counters
├── KanbanTask.tsx            # Sortable task cards with delete transitions
└── main.tsx                  # React application entry point
```

## Getting Started

1. **Clone the repository**

   ```bash
   git clone https://github.com/burakyakan/kanban-board.git
   cd kanban-board
   ```
2. **Install dependencies**

   ```bash
   npm install
   ```
3. **Start the development server**

   ```bash
   npm run dev
   ```

## License

[MIT License](./LICENSE), © 2026 Burak Yakan - [yakan.dev](https://yakan.dev)
