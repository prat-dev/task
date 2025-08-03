import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

type KpiCardProps = {
  title: string;
  value: string;
  icon: LucideIcon;
  change: string;
  isPositive: boolean;
  className?: string;
};

export function KpiCard({ title, value, icon: Icon, change, isPositive, className }: KpiCardProps) {
  return (
    <Card className={cn("shadow-sm hover:shadow-lg transition-shadow duration-300", className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground flex items-center">
            <span className={cn("flex items-center mr-1", isPositive ? "text-emerald-500" : "text-destructive")}>
                {isPositive ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
                {change}
            </span>
          from last month
        </p>
      </CardContent>
    </Card>
  );
}
