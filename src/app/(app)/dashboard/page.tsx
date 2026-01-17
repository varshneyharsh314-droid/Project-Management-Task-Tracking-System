import { getProjects, getTasks, MOCK_USER } from "@/lib/data";
import { StatsCard } from "@/components/dashboard/stats-card";
import { TasksStatusChart } from "@/components/dashboard/tasks-status-chart";
import { ProjectsOverview } from "@/components/dashboard/projects-overview";
import { FolderKanban, ListChecks, Clock, AlertTriangle } from "lucide-react";

export default async function DashboardPage() {
  const projects = await getProjects();
  const tasks = await getTasks();

  const totalProjects = projects.length;
  const completedTasks = tasks.filter(task => task.status === 'Done').length;
  const pendingTasks = tasks.filter(task => task.status === 'In-Progress' || task.status === 'To-Do').length;
  const overdueTasks = tasks.filter(task => new Date(task.deadline) < new Date() && task.status !== 'Done').length;

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Welcome back, {MOCK_USER.name}!</h1>
        <p className="text-muted-foreground">Here's a summary of your projects and tasks.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard title="Total Projects" value={totalProjects} icon={FolderKanban} />
        <StatsCard title="Completed Tasks" value={completedTasks} icon={ListChecks} />
        <StatsCard title="Pending Tasks" value={pendingTasks} icon={Clock} />
        <StatsCard title="Overdue Tasks" value={overdueTasks} icon={AlertTriangle} variant={overdueTasks > 0 ? "destructive" : "default"} />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-2">
            <TasksStatusChart tasks={tasks} />
        </div>
        <div>
            <ProjectsOverview projects={projects} />
        </div>
      </div>
    </div>
  );
}
