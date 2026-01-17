import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type StatsCardProps = {
  title: string;
  value: number | string;
  icon: React.ElementType;
  variant?: "default" | "destructive";
};

export function StatsCard({ title, value, icon: Icon, variant = "default" }: StatsCardProps) {
  return (
    <Card className={cn(
      "transition-all hover:shadow-md",
      variant === "destructive" && "bg-destructive/10 border-destructive/50 text-destructive-foreground"
    )}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className={cn("text-sm font-medium", variant === "destructive" && "text-destructive")}>{title}</CardTitle>
        <Icon className={cn("h-5 w-5 text-muted-foreground", variant === "destructive" && "text-destructive")} />
      </CardHeader>
      <CardContent>
        <div className={cn("text-2xl font-bold", variant === "destructive" && "text-destructive")}>{value}</div>
      </CardContent>
    </Card>
  );
}
