import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";

interface PageHeaderProps {
  title: string;
  description?: string;
  children?: React.ReactNode;
  backLink?: string;
  className?: string;
}

export function PageHeader({
  title,
  description,
  children,
  backLink,
  className,
}: PageHeaderProps) {
  return (
    <div className={cn("mb-8", className)}>
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-2">
            {backLink && (
              <Button asChild variant="ghost" size="icon" className="h-7 w-7">
                <Link href={backLink}>
                  <ChevronLeft className="h-4 w-4" />
                </Link>
              </Button>
            )}
            <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
          </div>
          {description && (
            <p className="text-sm text-muted-foreground">{description}</p>
          )}
        </div>
        {children}
      </div>
    </div>
  );
}