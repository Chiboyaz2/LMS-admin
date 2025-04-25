"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { 
  BarChart, 
  BookOpen, 
  ChevronDown, 
  ChevronRight, 
  FileText, 
  Home, 
  Layers, 
  Menu, 
  Settings, 
  Users, 
  X 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

interface NavItemProps {
  href: string;
  icon: React.ReactNode;
  title: string;
  isActive?: boolean;
  isCollapsed?: boolean;
}

function NavItem({ href, icon, title, isActive, isCollapsed }: NavItemProps) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center py-2 px-3 rounded-md transition-colors group",
        isActive 
          ? "bg-primary/10 text-primary" 
          : "hover:bg-secondary text-muted-foreground hover:text-foreground"
      )}
    >
      <span className="mr-3">{icon}</span>
      {!isCollapsed && <span>{title}</span>}
      {isCollapsed && (
        <span className="absolute left-full rounded-md px-2 py-1 ml-6 bg-background text-foreground shadow-md invisible opacity-0 -translate-x-3 group-hover:visible group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">
          {title}
        </span>
      )}
    </Link>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);
  
  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden",
          isCollapsed ? "hidden" : "block"
        )}
        onClick={() => setIsCollapsed(true)}
      />
      
      <aside 
        className={cn(
          "fixed top-16 bottom-0 left-0 z-40 bg-card border-r transition-all duration-300 flex flex-col",
          isCollapsed 
            ? "w-16" 
            : "w-64"
        )}
      >
        <div className="flex items-center justify-between h-14 px-4 border-b">
          {!isCollapsed && (
            <h2 className="text-sm font-semibold text-muted-foreground">MAIN NAVIGATION</h2>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="lg:flex hidden"
          >
            {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="lg:hidden flex"
          >
            {isCollapsed ? <Menu className="h-4 w-4" /> : <X className="h-4 w-4" />}
          </Button>
        </div>
        
        <div className={cn("px-3 py-2 flex-1 overflow-auto")}>
          <nav className="space-y-1">
            <NavItem
              href="/"
              icon={<Home className="h-5 w-5" />}
              title="Dashboard"
              isActive={pathname === "/"}
              isCollapsed={isCollapsed}
            />
            <NavItem
              href="/courses"
              icon={<BookOpen className="h-5 w-5" />}
              title="Courses"
              isActive={pathname.startsWith("/courses")}
              isCollapsed={isCollapsed}
            />
            <NavItem
              href="/users"
              icon={<Users className="h-5 w-5" />}
              title="Users"
              isActive={pathname.startsWith("/users")}
              isCollapsed={isCollapsed}
            />
            <NavItem
              href="/content"
              icon={<FileText className="h-5 w-5" />}
              title="Content"
              isActive={pathname.startsWith("/content")}
              isCollapsed={isCollapsed}
            />
            <NavItem
              href="/analytics"
              icon={<BarChart className="h-5 w-5" />}
              title="Analytics"
              isActive={pathname.startsWith("/analytics")}
              isCollapsed={isCollapsed}
            />
            
            <Separator className="my-3" />
            
            {!isCollapsed && (
              <h3 className="text-xs font-medium text-muted-foreground mb-2 px-3">SYSTEM</h3>
            )}
            
            <NavItem
              href="/settings"
              icon={<Settings className="h-5 w-5" />}
              title="Settings"
              isActive={pathname.startsWith("/settings")}
              isCollapsed={isCollapsed}
            />
          </nav>
        </div>
        
        <div className="p-3 border-t">
          <div className={cn(
            "flex items-center py-2",
            isCollapsed ? "justify-center" : "px-3"
          )}>
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              A
            </div>
            {!isCollapsed && (
              <div className="ml-3">
                <p className="text-sm font-medium">Admin User</p>
                <p className="text-xs text-muted-foreground">admin@edulms.com</p>
              </div>
            )}
          </div>
        </div>
      </aside>
      
      <div 
        className={cn(
          "transition-all duration-300",
          isCollapsed ? "lg:ml-16" : "lg:ml-64"
        )} 
      />
    </>
  );
}