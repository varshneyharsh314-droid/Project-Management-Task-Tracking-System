import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { getTasks } from "@/lib/data";
import type { Project } from "@/lib/definitions";
import { ArrowUpRight } from "lucide-react";

type ProjectsOverviewProps = {
  projects: Project[];
};

export async function ProjectsOverview({ projects }: ProjectsOverviewProps) {
  const tasks = await getTasks();
  const activeProjects = projects.filter(p => p.status === 'Active').slice(0, 5);

  const getProjectProgress = (projectId: string) => {
    const projectTasks = tasks.filter(t => t.projectId === projectId);
    if (projectTasks.length === 0) return 0;
    const completedTasks = projectTasks.filter(t => t.status === 'Done').length;
    return Math.round((completedTasks / projectTasks.length) * 100);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center">
        <div className="grid gap-2">
            <CardTitle className="font-headline">Active Projects</CardTitle>
            <CardDescription>An overview of your currently active projects.</CardDescription>
        </div>
        <Button asChild size="sm" className="ml-auto gap-1">
            <Link href="/projects">View All <ArrowUpRight className="h-4 w-4" /></Link>
        </Button>
      </CardHeader>
      <CardContent className="grid gap-6">
        {activeProjects.map(project => (
          <div key={project.id} className="flex items-center gap-4">
            <div className="grid gap-1">
              <p className="text-sm font-medium leading-none">{project.name}</p>
              <p className="text-sm text-muted-foreground truncate">{project.description}</p>
            </div>
            <div className="ml-auto font-medium">{getProjectProgress(project.id)}%</div>
          </div>
        ))}
        {activeProjects.length === 0 && (
            <p className="text-sm text-muted-foreground text-center">No active projects found.</p>
        )}
      </CardContent>
    </Card>
  );
}
