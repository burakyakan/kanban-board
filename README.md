# 📋 Kanban Board

A clean, responsive Kanban task management board built with React, TypeScript, and Tailwind CSS. Designed for smooth drag-and-drop workflow management with persistent local browser storage.

🔗 **Live Site:** [kanban.yakan.dev](https://kanban.yakan.dev)

![Kanban Board Preview](./src/assets/preview.png)

## ✨ Features

- **Drag & Drop Workflow:** Reorder tasks within columns or move them seamlessly across `Backlog`, `To-Do`, `In Progress`, and `Done` using `@dnd-kit/react`.
- **Automatic Timestamps:** Tracks `Created` timestamps upon task creation and automatically updates `Updated` timestamps whenever a task is dropped into a new column or reordered.
- **Persistent Storage:** All tasks and board states are automatically synced to `localStorage`, preserving your board across browser sessions without requiring a backend.
- **Smooth UI Interactions:** Includes non-destructive exit animations on task deletion and visual drag feedback.
- **Responsive Layout:** Adapts cleanly across desktop and mobile viewports.
- **SEO, PWA & AI Discovery:** Configured with OpenGraph/Twitter meta tags, JSON-LD, Web App Manifest, custom 404 fallback, and agent discovery files

## 🛠️ Tech Stack

- **Framework:** React + TypeScript + Vite
- **UI Components:** shadcn/ui
- **Styling:** Tailwind CSS
- **Drag & Drop:** `@dnd-kit/react`
- **Icons:** Lucide React
- **Deployment:** Vercel
- **Analytics:** Vercel Analytics

## 📁 Project Structure

```text
├── public/
│   ├── .well-known/
│   │   └── ard.json                   # Agentic Resource Discovery (ARD) manifest
│   ├── apple-touch-icon.png           # iOS home screen icon
│   ├── favicon-96x96.png              # PNG favicon
│   ├── favicon.ico                    # Legacy favicon
│   ├── favicon.svg                    # Vector favicon
│   ├── icon.svg                       # Tab icon
│   ├── llms.txt                       # Machine-readable summary for AI agents
│   ├── og-image.png                   # Open Graph / social preview image
│   ├── site.webmanifest               # PWA manifest
│   ├── web-app-manifest-192x192.png   # PWA icon for Android/desktop (192x192)
│   └── web-app-manifest-512x512.png   # PWA splash & install icon (512x512)
├── src/
│   ├── assets/
│   │   └── preview.png                # A preview image of the app for GitHub
│   ├── components/
│   │   ├── ui/                        # Reusable shadcn/ui primitives (Card, Badge, Input, etc.)
│   │   ├── Footer.tsx                 # Minimalist app footer
│   │   ├── Header.tsx                 # Minimalist app header
│   │   ├── KanbanAddTaskMenu.tsx      # Task creation input and submission controls
│   │   ├── KanbanBoard.tsx            # Main board state, DnD provider, and localStorage sync
│   │   ├── KanbanColumn.tsx           # Droppable status columns with task counters
│   │   ├── KanbanTask.tsx             # Sortable task cards with delete transitions
│   │   └── NotFound.tsx               # Custom 404 fallback page
│   ├── lib/
│   │   └── utils.ts                   # Tailwind class merging utility (cn)
│   ├── types/
│   │   └── kanban.ts                  # TypeScript interfaces for tasks and component props
│   ├── App.tsx                        # Root layout wrapper
│   ├── exampleTasks.json              # Initial seed tasks for first-time visitors
│   ├── index.css                      # Global styles and Tailwind CSS directives
│   └── main.tsx                       # React application entry point
├── .gitignore                         # Git ignored files and folders
├── index.html                         # SEO meta tags, OpenGraph, and JSON-LD
├── LICENSE                            # MIT License
├── package.json                       # Project dependencies and scripts
├── README.md                          # Project documentation
├── tsconfig.json                      # TypeScript configuration
├── vercel.json                        # SPA rewrites and HTTP security headers
└── vite.config.ts                     # Vite build configuration
```

## 🚀 Getting Started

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

## 📄 License

[MIT License](./LICENSE), © 2026 Burak Yakan - [yakan.dev](https://yakan.dev)

## 🌐 Check Out My Other Projects

- **Personal Portfolio** *(Next.js, TypeScript & Tailwind CSS)* · [GitHub](https://github.com/burakyakan/yakan.dev) | [Live Site](https://yakan.dev/)
- **E-Commerce Storefront** *(React, CSS & JavaScript)* · [GitHub](https://github.com/burakyakan/react-ecommerce-app) | [Live Site](https://biraziburada.yakan.dev/)
- **Typing Test** *(HTML, CSS & JavaScript)* · [GitHub](https://github.com/burakyakan/typing-test) | [Live Site](https://typingtest.yakan.dev/)
- **Currency Converter** *(HTML, CSS & JavaScript)* · [GitHub](https://github.com/burakyakan/currency-converter-app) | [Live Site](https://currency.yakan.dev/)
- **Weather Forecast** *(HTML, CSS & JavaScript)* · [GitHub](https://github.com/burakyakan/weather-app) | [Live Site](https://weather.yakan.dev/)

## 🤝 Let's Connect

**[yakan.dev](https://yakan.dev)** • **[GitHub](https://github.com/burakyakan)** • **[LinkedIn](https://linkedin.com/in/burakyakan)** • **[burak@yakan.dev](mailto:burak@yakan.dev)**
