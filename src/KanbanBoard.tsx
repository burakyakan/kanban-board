import KanbanAddTaskMenu from "./KanbanAddTaskMenu";
import KanbanColumn from "./KanbanColumn";
import { DragDropProvider, type DragOverEvent } from "@dnd-kit/react";
import exampleTasks from "./exampleTasks.json";

import { useEffect, useState } from "react";

import { move } from "@dnd-kit/helpers";

import type { Task } from "@/types/kanban.ts";

const columns = [
  { id: "backlog", status: "Backlog" },
  { id: "toDo", status: "To-Do" },
  { id: "inProgress", status: "In Progress" },
  { id: "done", status: "Done" },
];

function KanbanBoard() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const savedTasks = localStorage.getItem("kanban-tasks");

    if (savedTasks) {
      try {
        return JSON.parse(savedTasks);
      } catch {
        console.error("ERROR: Local storage cannot be parsed!");
      }
    }
    return exampleTasks;
  });

  useEffect(() => {
    localStorage.setItem("kanban-tasks", JSON.stringify(tasks));
  }, [tasks]);

  function formatDate(date: Date) {
    return date.toLocaleString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  }

  function handleAddTask(title: string) {
    const now = new Date();
    const timestamp = formatDate(now);

    const newTask = {
        id: crypto.randomUUID(),
        title,
        status: "Backlog",
        createdAt: timestamp,
        updatedAt: timestamp,

      };

    setTasks((currentTasks: any) => [newTask, ...currentTasks]);
  }

  function handleDeleteTask(taskId: string) {
  setTasks((currentTasks) =>
    currentTasks.filter((task) => task.id !== taskId)
  );
}
  /*
  function handleDragOver(event: DragOverEvent) {
    const targetId = String(event.operation.target?.id ?? "");
    const destinationStatus =
      columns.find((column) => column.id === targetId)?.status ??
      tasks.find((task: any) => task.id === targetId)?.status;

    if (!destinationStatus) return;

    setTasks((currentTasks: any) => {
      const movedTasks = move(currentTasks, event);

      return movedTasks.map((task: any) =>
        task.id === String(event.operation.source?.id ?? "")
          ? { ...task, status: destinationStatus }
          : task
      );
    });
  }
  */

function handleDragOver(event: DragOverEvent) {
  const sourceId = String(event.operation.source?.id ?? "");
  const targetId = String(event.operation.target?.id ?? "");

  const destinationStatus =
    columns.find((column) => column.id === targetId)?.status ??
    tasks.find((task: any) => task.id === targetId)?.status;

  if (!destinationStatus) return;

  setTasks((currentTasks: any) => {
    const prevIndex = currentTasks.findIndex((t: any) => t.id === sourceId);
    const movedTasks = move(currentTasks, event);
    const nextIndex = movedTasks.findIndex((t: any) => t.id === sourceId);

    return movedTasks.map((task: any) => {
      if (task.id === sourceId) {
        const isStatusChanged = task.status !== destinationStatus;
        const isOrderChanged = prevIndex !== nextIndex;

        if (isStatusChanged || isOrderChanged) {
          return {
            ...task,
            status: destinationStatus,
            updatedAt: formatDate(new Date()),
          };
        }
      }
      return task;
    });
  });
}

  return (
    <div>
      <div className="flex justify-center px-5 py-6 sm:px-8 sm:py-10 lg:px-16">
        <KanbanAddTaskMenu onAddTask={handleAddTask} />
      </div>

      <DragDropProvider onDragOver={handleDragOver}>
        <div className="mx-auto grid w-full max-w-[1920px] grid-cols-1 gap-5 px-5 pb-6 sm:grid-cols-2 sm:px-8 lg:px-16 xl:grid-cols-4">
  
            <KanbanColumn
              key={'backlog'}
              id="backlog"
              index={1}
              columnTitle="Backlog"
              accentColor="#F87171"
              bgColor="#FDF2F2"
              onDeleteTask={handleDeleteTask}
              tasks={tasks.filter((task: any) => task.status === "Backlog")}
            />

            <KanbanColumn
              key={'toDo'}
              id="toDo"
              index={2}
              columnTitle="To-Do"
              accentColor="#60A5FA"
              bgColor="#F0F7FF"
              onDeleteTask={handleDeleteTask}
              tasks={tasks.filter((task: any) => task.status === "To-Do")}
            />

            <KanbanColumn
              key={'inProgress'}
              id="inProgress"
              index={3}
              columnTitle="In Progress"
              accentColor="#FB923C"
              bgColor="#FFF7ED"
              onDeleteTask={handleDeleteTask}
              tasks={tasks.filter((task: any) => task.status === "In Progress")}
            />

            <KanbanColumn
              key={'done'}
              id="done"
              index={4}
              columnTitle="Done"
              accentColor="#4ADE80"
              bgColor="#F0FDF4"
              onDeleteTask={handleDeleteTask}
              tasks={tasks.filter((task: any) => task.status === "Done")}
            />
  
        </div>
      </DragDropProvider>

    </div>
  );
}

export default KanbanBoard