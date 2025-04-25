"use client";

import { useState, useEffect } from "react";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend,
  ResponsiveContainer 
} from "recharts";

const initialData = [
  { 
    name: "Web Dev", 
    "Video Watched": 85, 
    "Quiz Completion": 68, 
    "Assignment Submission": 52 
  },
  { 
    name: "JavaScript", 
    "Video Watched": 75, 
    "Quiz Completion": 63, 
    "Assignment Submission": 48 
  },
  { 
    name: "UX Design", 
    "Video Watched": 92, 
    "Quiz Completion": 78, 
    "Assignment Submission": 65 
  },
  { 
    name: "Data Science", 
    "Video Watched": 78, 
    "Quiz Completion": 58, 
    "Assignment Submission": 42 
  },
  { 
    name: "Marketing", 
    "Video Watched": 82, 
    "Quiz Completion": 73, 
    "Assignment Submission": 61 
  },
];

export function CourseEngagementChart() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<typeof initialData>([]);
  
  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setData(initialData);
      setLoading(false);
    }, 1200);
    
    return () => clearTimeout(timer);
  }, []);
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>Course Engagement</CardTitle>
        <CardDescription>Engagement metrics by course</CardDescription>
      </CardHeader>
      <CardContent className="px-2">
        {loading ? (
          <div className="flex flex-col gap-2 h-[300px]">
            <Skeleton className="h-full w-full" />
          </div>
        ) : (
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data}
                margin={{
                  top: 20,
                  right: 30,
                  left: 0,
                  bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="name" 
                  tick={{ fill: "hsl(var(--muted-foreground))" }}
                />
                <YAxis 
                  tick={{ fill: "hsl(var(--muted-foreground))" }}
                  label={{ 
                    value: '%', 
                    angle: -90, 
                    position: 'insideLeft',
                    style: { fill: "hsl(var(--muted-foreground))" } 
                  }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "hsl(var(--background))",
                    borderColor: "hsl(var(--border))",
                    borderRadius: "var(--radius)",
                  }}
                />
                <Legend />
                <Bar 
                  dataKey="Video Watched" 
                  fill="hsl(var(--chart-2))" 
                  radius={[4, 4, 0, 0]}
                />
                <Bar 
                  dataKey="Quiz Completion" 
                  fill="hsl(var(--chart-3))" 
                  radius={[4, 4, 0, 0]}
                />
                <Bar 
                  dataKey="Assignment Submission" 
                  fill="hsl(var(--chart-4))" 
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}