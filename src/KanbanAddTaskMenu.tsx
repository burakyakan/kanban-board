import { useState, type SubmitEvent } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import type { KanbanAddTaskMenuProps } from "@/types/kanban.ts";

function KanbanAddTaskMenu({onAddTask}: KanbanAddTaskMenuProps) {
  const [title, setTitle] = useState("");

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    onAddTask(trimmedTitle);
    setTitle("");
  }


  return (
    <form onSubmit={handleSubmit}>
      <div className="flex items-center gap-4">
        <Input type="text" placeholder="Add a task..." className="max-w-md w-3xl" value={title} aria-label="Task title" onChange={(e) => setTitle(e.target.value)} />
        <Button type="submit" disabled={!title.trim()}>Add Task</Button>
      </div>
    </form>

  );
}

export default KanbanAddTaskMenu