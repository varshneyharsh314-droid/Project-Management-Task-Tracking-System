import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ProjectStatusBadge } from "@/components/projects/project-status-badge";
import { format } from "date-fns";
import type { Project, Task } from "@/lib/definitions";

type ProjectCardProps = {
  project: Project;
  tasks: Task[];
};

export function ProjectCard({ project, tasks }: ProjectCardProps) {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.status === "Done").length;
  const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  return (
    <Link href={`/projects/${project.id}`}>
        <Card className="flex flex-col h-full hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
                <div className="flex justify-between items-start">
                    <CardTitle className="font-headline text-lg mb-2">{project.name}</CardTitle>
                    <ProjectStatusBadge status={project.status} />
                </div>
                <CardDescription className="line-clamp-2">{project.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
                <div className="text-sm text-muted-foreground">
                    <p>{format(new Date(project.startDate), 'MMM d, yyyy')} - {format(new Date(project.endDate), 'MMM d, yyyy')}</p>
                </div>
            </CardContent>
            <CardFooter className="flex flex-col items-start gap-2">
                <div className="w-full">
                    <div className="flex justify-between items-center mb-1">
                        <span className="text-xs text-muted-foreground">Progress</span>
                        <span className="text-xs font-semibold">{Math.round(progress)}%</span>
                    </div>
                    <Progress value={progress} aria-label={`${Math.round(progress)}% complete`} />
                </div>
                 <p className="text-xs text-muted-foreground">{completedTasks} of {totalTasks} tasks completed</p>
            </CardFooter>
        </Card>
    </Link>
  );
}
