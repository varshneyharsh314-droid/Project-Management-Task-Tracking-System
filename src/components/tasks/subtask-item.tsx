import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import type { SubTask } from "@/lib/definitions";

type SubtaskItemProps = {
  subtask: SubTask;
};

export function SubtaskItem({ subtask }: SubtaskItemProps) {
  return (
    <div className="flex items-center space-x-2">
      <Checkbox id={subtask.id} defaultChecked={subtask.isCompleted} />
      <Label
        htmlFor={subtask.id}
        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 data-[checked=true]:line-through"
        data-checked={subtask.isCompleted}
      >
        {subtask.title}
      </Label>
    </div>
  );
}
