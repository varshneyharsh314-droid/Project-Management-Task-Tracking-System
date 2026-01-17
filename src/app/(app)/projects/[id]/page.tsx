import { getProjectById, getTasksByProjectId } from "@/lib/data";
import { notFound } from "next/navigation";
import { ProjectStatusBadge } from "@/components/projects/project-status-badge";
import { TaskList } from "@/components/tasks/task-list";
import { CreateTaskDialog } from "@/components/tasks/create-task-dialog";

type PageProps = {
  params: { id: string };
};

export default async function ProjectDetailPage({ params }: PageProps) {
  const project = await getProjectById(params.id);
  
  if (!project) {
    notFound();
  }

  const tasks = await getTasksByProjectId(project.id);

  return (
    <div className="flex flex-col gap-8">
      <div>
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-3xl font-bold font-headline">{project.name}</h1>
          <ProjectStatusBadge status={project.status} />
        </div>
        <p className="text-muted-foreground mt-2">{project.description}</p>
      </div>

      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold font-headline">Tasks</h2>
        <CreateTaskDialog projectId={project.id} />
      </div>

      <TaskList tasks={tasks} />
    </div>
  );
}
