import { format } from "date-fns";
import { Calendar, ChevronsUpDown, MoreVertical } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SubtaskItem } from "@/components/tasks/subtask-item";
import { TaskPriorityIcon } from "@/components/tasks/task-priority-icon";
import type { Task } from "@/lib/definitions";
import { TaskStatusSelect } from "./task-status-select";

type TaskItemProps = {
  task: Task;
};

export function TaskItem({ task }: TaskItemProps) {
    const isOverdue = new Date(task.deadline) < new Date() && task.status !== 'Done';
    
  return (
    <Card>
      <CardContent className="p-4">
        <Accordion type="single" collapsible>
          <AccordionItem value={task.id} className="border-b-0">
            <div className="flex items-start justify-between">
                <AccordionTrigger className="p-0 hover:no-underline flex-1 text-left">
                    <div className="flex items-start gap-3">
                        <TaskPriorityIcon priority={task.priority} />
                        <h3 className="font-semibold text-base">{task.title}</h3>
                    </div>
                </AccordionTrigger>
                <Button variant="ghost" size="icon" className="h-8 w-8 ml-2 shrink-0">
                    <MoreVertical className="h-4 w-4" />
                </Button>
            </div>
            <div className="flex items-center justify-between mt-2 pl-8">
              <div className={`flex items-center gap-2 text-xs ${isOverdue ? 'text-destructive' : 'text-muted-foreground'}`}>
                <Calendar className="h-3.5 w-3.5" />
                <span>{format(new Date(task.deadline), "MMM d")}</span>
              </div>
              <TaskStatusSelect currentStatus={task.status} />
            </div>

            <AccordionContent className="pt-4 pl-8">
              <p className="text-sm text-muted-foreground mb-4">{task.description}</p>
              {task.subTasks.length > 0 && (
                <div className="flex flex-col gap-2">
                    <h4 className="text-sm font-semibold">Sub-tasks</h4>
                    {task.subTasks.map(subtask => (
                        <SubtaskItem key={subtask.id} subtask={subtask} />
                    ))}
                </div>
              )}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
}
