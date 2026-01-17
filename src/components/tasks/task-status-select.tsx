"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Task } from "@/lib/definitions";

type TaskStatusSelectProps = {
  currentStatus: Task["status"];
};

export function TaskStatusSelect({ currentStatus }: TaskStatusSelectProps) {
  const statuses: Task["status"][] = ["To-Do", "In-Progress", "Done"];

  return (
    <Select defaultValue={currentStatus}>
      <SelectTrigger className="h-7 w-[120px] text-xs rounded-full px-2 border-dashed">
        <SelectValue placeholder="Status" />
      </SelectTrigger>
      <SelectContent>
        {statuses.map(status => (
          <SelectItem key={status} value={status} className="text-xs">
            {status}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
