"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDistanceToNow } from "date-fns";

interface Activity {
  id: string;
  user: {
    name: string;
    avatar?: string;
    initials: string;
  };
  action: string;
  target: string;
  timestamp: Date;
  type: "enrollment" | "completion" | "content" | "system";
}

const mockActivities: Activity[] = [
  {
    id: "1",
    user: {
      name: "Alex Johnson",
      initials: "AJ",
    },
    action: "enrolled in",
    target: "Advanced JavaScript Course",
    timestamp: new Date(2025, 3, 12, 14, 32),
    type: "enrollment",
  },
  {
    id: "2",
    user: {
      name: "Sarah Wilson",
      initials: "SW",
    },
    action: "completed",
    target: "Introduction to React",
    timestamp: new Date(2025, 3, 12, 12, 15),
    type: "completion",
  },
  {
    id: "3",
    user: {
      name: "Michael Chen",
      initials: "MC",
    },
    action: "added new content to",
    target: "Python for Data Science",
    timestamp: new Date(2025, 3, 12, 10, 45),
    type: "content",
  },
  {
    id: "4",
    user: {
      name: "Jessica Parker",
      initials: "JP",
    },
    action: "submitted assignment for",
    target: "Web Design Fundamentals",
    timestamp: new Date(2025, 3, 11, 16, 20),
    type: "system",
  },
  {
    id: "5",
    user: {
      name: "David Kim",
      initials: "DK",
    },
    action: "enrolled in",
    target: "UX Design Principles",
    timestamp: new Date(2025, 3, 11, 9, 12),
    type: "enrollment",
  },
];

function ActivityItem({ activity }: { activity: Activity }) {
  return (
    <div className="flex items-start space-x-3 py-3">
      <Avatar className="h-8 w-8">
        <AvatarImage src={activity.user.avatar} alt={activity.user.name} />
        <AvatarFallback>{activity.user.initials}</AvatarFallback>
      </Avatar>
      <div className="flex-1 space-y-1">
        <div className="flex items-center gap-2">
          <span className="font-medium">{activity.user.name}</span>
          <Badge
            variant="outline"
            className={
              activity.type === "enrollment"
                ? "bg-blue-50 text-blue-700 hover:bg-blue-100 dark:bg-blue-950 dark:text-blue-400"
                : activity.type === "completion"
                ? "bg-green-50 text-green-700 hover:bg-green-100 dark:bg-green-950 dark:text-green-400"
                : activity.type === "content"
                ? "bg-purple-50 text-purple-700 hover:bg-purple-100 dark:bg-purple-950 dark:text-purple-400"
                : "bg-gray-50 text-gray-700 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-300"
            }
          >
            {activity.type}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground">
          {activity.action}{" "}
          <span className="font-medium text-foreground">{activity.target}</span>
        </p>
        <p className="text-xs text-muted-foreground">
          {formatDistanceToNow(activity.timestamp, { addSuffix: true })}
        </p>
      </div>
    </div>
  );
}

function ActivitySkeleton() {
  return (
    <div className="flex items-start space-x-3 py-3">
      <Skeleton className="h-8 w-8 rounded-full" />
      <div className="flex-1 space-y-2">
        <div className="flex items-center gap-2">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-5 w-16 rounded-full" />
        </div>
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-3 w-24" />
      </div>
    </div>
  );
}

export function RecentActivity() {
  const [loading, setLoading] = useState(true);
  const [activities, setActivities] = useState<Activity[]>([]);
  
  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setActivities(mockActivities);
      setLoading(false);
    }, 1500);
    
    return () => clearTimeout(timer);
  }, []);
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Latest activities from your LMS platform</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="all">
          <TabsList className="mb-4 grid w-full grid-cols-4">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="enrollments">Enrollments</TabsTrigger>
            <TabsTrigger value="completions">Completions</TabsTrigger>
            <TabsTrigger value="content">Content</TabsTrigger>
          </TabsList>
          
          <TabsContent value="all" className="space-y-0 divide-y">
            {loading
              ? Array(5)
                  .fill(0)
                  .map((_, i) => <ActivitySkeleton key={i} />)
              : activities.map((activity) => (
                  <ActivityItem key={activity.id} activity={activity} />
                ))}
          </TabsContent>
          
          <TabsContent value="enrollments" className="space-y-0 divide-y">
            {loading
              ? Array(2)
                  .fill(0)
                  .map((_, i) => <ActivitySkeleton key={i} />)
              : activities
                  .filter((a) => a.type === "enrollment")
                  .map((activity) => (
                    <ActivityItem key={activity.id} activity={activity} />
                  ))}
          </TabsContent>
          
          <TabsContent value="completions" className="space-y-0 divide-y">
            {loading
              ? Array(1)
                  .fill(0)
                  .map((_, i) => <ActivitySkeleton key={i} />)
              : activities
                  .filter((a) => a.type === "completion")
                  .map((activity) => (
                    <ActivityItem key={activity.id} activity={activity} />
                  ))}
          </TabsContent>
          
          <TabsContent value="content" className="space-y-0 divide-y">
            {loading
              ? Array(1)
                  .fill(0)
                  .map((_, i) => <ActivitySkeleton key={i} />)
              : activities
                  .filter((a) => a.type === "content")
                  .map((activity) => (
                    <ActivityItem key={activity.id} activity={activity} />
                  ))}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}