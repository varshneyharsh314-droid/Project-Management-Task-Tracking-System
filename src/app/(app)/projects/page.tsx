import { getProjects, getTasks } from "@/lib/data";
import { ProjectCard } from "@/components/projects/project-card";
import { CreateProjectDialog } from "@/components/projects/create-project-dialog";

export default async function ProjectsPage() {
  const projects = await getProjects();
  const tasks = await getTasks();

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline">Projects</h1>
          <p className="text-muted-foreground">Manage and track all your projects.</p>
        </div>
        <CreateProjectDialog />
      </div>

      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {projects.map(project => (
          <ProjectCard key={project.id} project={project} tasks={tasks.filter(t => t.projectId === project.id)} />
        ))}
      </div>
    </div>
  );
}
