import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  change?: number;
  description?: string;
  className?: string;
  loading?: boolean;
}

export function StatCard({
  title,
  value,
  icon,
  change,
  description,
  className,
  loading = false,
}: StatCardProps) {
  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        {loading ? (
          <Skeleton className="h-5 w-24" />
        ) : (
          <CardTitle className="text-sm font-medium">{title}</CardTitle>
        )}
        {loading ? <Skeleton className="h-8 w-8 rounded-full" /> : icon}
      </CardHeader>
      <CardContent>
        {loading ? (
          <>
            <Skeleton className="h-8 w-20 mb-1" />
            <Skeleton className="h-4 w-32" />
          </>
        ) : (
          <>
            <div className="text-2xl font-bold">{value}</div>
            {(change !== undefined || description) && (
              <p className="text-xs text-muted-foreground">
                {change !== undefined && (
                  <span
                    className={cn(
                      "mr-2 font-medium",
                      change > 0 && "text-emerald-500",
                      change < 0 && "text-destructive"
                    )}
                  >
                    {change > 0 ? "+" : ""}
                    {change}%
                  </span>
                )}
                {description}
              </p>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}