"use client";

import { Pie, PieChart, ResponsiveContainer, Tooltip, Cell } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { Task } from "@/lib/definitions";

type TasksStatusChartProps = {
  tasks: Task[];
};

export function TasksStatusChart({ tasks }: TasksStatusChartProps) {
  const statusCounts = tasks.reduce((acc, task) => {
    acc[task.status] = (acc[task.status] || 0) + 1;
    return acc;
  }, {} as Record<Task["status"], number>);

  const data = [
    { name: "To-Do", value: statusCounts["To-Do"] || 0, color: "hsl(var(--muted-foreground))" },
    { name: "In-Progress", value: statusCounts["In-Progress"] || 0, color: "hsl(var(--primary))" },
    { name: "Done", value: statusCounts["Done"] || 0, color: "hsl(var(--accent))" },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Tasks Status</CardTitle>
        <CardDescription>A breakdown of all tasks by their current status.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Tooltip
                contentStyle={{
                  background: "hsl(var(--background))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "var(--radius)",
                }}
              />
              <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
