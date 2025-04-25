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
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

interface CourseData {
  name: string;
  value: number;
  color: string;
}

const initialData: CourseData[] = [
  { name: "Completed", value: 63, color: "hsl(var(--chart-2))" },
  { name: "In Progress", value: 27, color: "hsl(var(--chart-4))" },
  { name: "Not Started", value: 10, color: "hsl(var(--chart-3))" },
];

export function CourseCompletionChart() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<CourseData[]>([]);
  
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
        <CardTitle>Course Completion</CardTitle>
        <CardDescription>Student progress across all courses</CardDescription>
      </CardHeader>
      <CardContent className="px-2">
        {loading ? (
          <div className="flex items-center justify-center h-[250px]">
            <Skeleton className="h-[200px] w-[200px] rounded-full" />
          </div>
        ) : (
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  labelLine={false}
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value) => [`${value}%`, "Percentage"]}
                  contentStyle={{ 
                    backgroundColor: "hsl(var(--background))",
                    borderColor: "hsl(var(--border))",
                    borderRadius: "var(--radius)",
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}