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
  ResponsiveContainer 
} from "recharts";

const initialData = [
  { month: "Jan", enrollments: 145 },
  { month: "Feb", enrollments: 168 },
  { month: "Mar", enrollments: 156 },
  { month: "Apr", enrollments: 205 },
  { month: "May", enrollments: 247 },
  { month: "Jun", enrollments: 278 },
  { month: "Jul", enrollments: 304 },
  { month: "Aug", enrollments: 289 },
  { month: "Sep", enrollments: 326 },
  { month: "Oct", enrollments: 362 },
  { month: "Nov", enrollments: 385 },
  { month: "Dec", enrollments: 407 },
];

export function EnrollmentChart() {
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
        <CardTitle>Enrollment Trends</CardTitle>
        <CardDescription>Monthly enrollment statistics</CardDescription>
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
                  top: 5,
                  right: 30,
                  left: 0,
                  bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="month" 
                  tick={{ fill: "hsl(var(--muted-foreground))" }}
                />
                <YAxis tick={{ fill: "hsl(var(--muted-foreground))" }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "hsl(var(--background))",
                    borderColor: "hsl(var(--border))",
                    borderRadius: "var(--radius)",
                  }}
                />
                <Bar 
                  dataKey="enrollments" 
                  fill="hsl(var(--chart-1))" 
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