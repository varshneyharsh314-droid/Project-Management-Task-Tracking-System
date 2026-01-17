import { ArrowUpCircle, MinusCircle, ArrowDownCircle } from "lucide-react";
import type { Task } from "@/lib/definitions";
import { cn } from "@/lib/utils";

type TaskPriorityIconProps = {
  priority: Task["priority"];
  className?: string;
};

const priorityMap = {
  High: { icon: ArrowUpCircle, color: "text-red-500" },
  Medium: { icon: MinusCircle, color: "text-yellow-500" },
  Low: { icon: ArrowDownCircle, color: "text-green-500" },
};

export function TaskPriorityIcon({ priority, className }: TaskPriorityIconProps) {
  const { icon: Icon, color } = priorityMap[priority];
  return <Icon className={cn("h-5 w-5 mt-0.5 shrink-0", color, className)} aria-label={`Priority: ${priority}`} />;
}
