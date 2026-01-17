import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/definitions";

type ProjectStatusBadgeProps = {
  status: Project["status"];
  className?: string;
};

export function ProjectStatusBadge({ status, className }: ProjectStatusBadgeProps) {
  return (
    <Badge
      className={cn(
        "capitalize",
        status === "Active" && "bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300",
        status === "Completed" && "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300",
        className
      )}
      variant="outline"
    >
      {status}
    </Badge>
  );
}
