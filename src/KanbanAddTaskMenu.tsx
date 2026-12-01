import { useState, type SubmitEvent } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import type { KanbanAddTaskMenuProps } from "@/types/kanban.ts";

function KanbanAddTaskMenu({ onAddTask }: KanbanAddTaskMenuProps) {
  const [title, setTitle] = useState("");

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    onAddTask(trimmedTitle);
    setTitle("");
  }


  return (
    <form onSubmit={handleSubmit} className="w-full sm:w-xl">
      <div className="flex w-full items-center gap-3">
        <Input type="text" placeholder="Add a task..." className="min-w-0 flex-1" value={title} aria-label="Task title" onChange={(e) => setTitle(e.target.value)} 
          name="kanban-new-task-entry"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          data-lpignore="true"
          data-1p-ignore="true"
          data-form-type="other" />
        <Button type="submit" disabled={!title.trim()} className="shrink-0 text-white">Add Task</Button>
      </div>
    </form>

  );
}

export default KanbanAddTaskMenu