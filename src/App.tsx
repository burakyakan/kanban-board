import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

import KanbanBoard from "./KanbanBoard";
import Header from "./Header";
import Footer from "./Footer";

import { DragDropProvider } from "@dnd-kit/react";

function App() {


  return (
    <div className="flex min-h-screen flex-col">
      <Header/>
      <main className="flex-1">
        <KanbanBoard></KanbanBoard>
      </main>
      <Footer />
      </div>
    )
  }

export default App
