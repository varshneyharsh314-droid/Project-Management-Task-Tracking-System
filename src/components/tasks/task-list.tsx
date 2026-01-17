import { TaskItem } from "@/components/tasks/task-item";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Task } from "@/lib/definitions";

type TaskListProps = {
  tasks: Task[];
};

export function TaskList({ tasks }: TaskListProps) {
  const columns: Task['status'][] = ['To-Do', 'In-Progress', 'Done'];

  const tasksByStatus = columns.reduce((acc, status) => {
    acc[status] = tasks.filter(task => task.status === status);
    return acc;
  }, {} as Record<Task['status'], Task[]>);

  return (
    <div className="grid md:grid-cols-3 gap-6 items-start">
      {columns.map(status => (
        <Card key={status} className="bg-muted/50">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center justify-between">
              <span>{status}</span>
              <span className="text-sm font-normal bg-primary/10 text-primary rounded-full px-2 py-0.5">
                {tasksByStatus[status].length}
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {tasksByStatus[status].length > 0 ? (
                tasksByStatus[status].map(task => <TaskItem key={task.id} task={task} />)
            ) : (
                <p className="text-sm text-muted-foreground p-4 text-center">No tasks in this stage.</p>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
