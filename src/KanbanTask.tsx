import { Card, CardHeader, CardContent, CardFooter } from "./components/ui/card";
import { Badge } from "./components/ui/badge";
import { Button } from "@base-ui/react/button";
import { useSortable } from "@dnd-kit/react/sortable";

import { Trash } from 'lucide-react';

import type { Task, KanbanColumnProps, KanbanAddTaskMenuProps, KanbanTaskProps } from "@/types/kanban.ts";



function KanbanTask({ id, status, title, updatedAt, createdAt, index, onDeleteTask }: KanbanTaskProps) {

  const { ref, isDragging } = useSortable({ id, index, type: "Task", accept: "Task" });

  function getBadgeColor(status: string) {

    if (status === "Backlog") return 'bg-red-400';
    if (status === "To-Do") return 'bg-blue-400';
    if (status === "In Progress") return 'bg-orange-400';
    if (status === "Done") return 'bg-green-500';

    return 'bg-gray-500';

  }

  return (
    <div ref={ref} className={`${isDragging ? 'opacity-60' : ''}`}>
      <Card key={id} id={id} className="bg-white flex flex-col cursor-grab">
        <CardHeader className="w-full flex flex-row items-center justify-between pb-2">
          <Badge className={`${getBadgeColor(status)}    `}>{status}</Badge>
          <p>{index + 1}</p>
          <Button onPointerDown={(e) => e.stopPropagation()} type="button" onClick={() => onDeleteTask(id)} className="bg-gray-400 hover:bg-gray-500 rounded-xl h-5 pl-2 pr-2"><Trash size={14} color="white" /></Button>

        </CardHeader>
        <CardContent className="text-2xl text-center">
          <p>{title}</p>
        </CardContent>
        <CardFooter className="flex flex-col italic">
          <p>Updated: {updatedAt}</p>
          <p>Created: {createdAt}</p>
        </CardFooter>
      </Card>

    </div>
  );

}

export default KanbanTask