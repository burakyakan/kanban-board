import { useDroppable } from "@dnd-kit/react";
import { Card, CardTitle, CardHeader, CardContent } from "./components/ui/card";
import { Badge } from "./components/ui/badge.tsx";
import KanbanTask from "./KanbanTask.tsx";

import type { Task, KanbanColumnProps } from "@/types/kanban.ts";
import { useSortable } from "@dnd-kit/react/sortable";
import { useState } from "react";


function KanbanColumn(props: KanbanColumnProps) {

  const { ref } = useDroppable({
    id: props.id,
    type: "Column",
    accept: ["Task"]
  });

  return (
    <div ref={ref} className="Column">
      <Card className="p-5 rounded-4xl w-full min-h-71" style={{ backgroundColor: props.bgColor }}>
        <CardHeader className="flex flex-row justify-center items-center ml-7">
          <CardTitle className="text-center font-bold text-2xl" style={{ color: props.accentColor }}>
            {props.columnTitle}
          </CardTitle>
          <Badge className="min-w-7 font-bold text-white" style={{ backgroundColor: props.accentColor }} >{props.tasks.length}</Badge>
        </CardHeader>

        <div className="flex flex-col gap-5">
          {props.tasks.map(({ id, title, status, createdAt, updatedAt }, index) => (
            <KanbanTask
              key={id}
              id={id}
              title={title}
              status={status}
              createdAt={createdAt}
              updatedAt={updatedAt}
              index={index}
              onDeleteTask={props.onDeleteTask}
            />
          ))}
        </div>


      </Card>
    </div>
  );
}

export default KanbanColumn