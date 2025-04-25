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
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";

interface EnrollmentData {
  month: string;
  enrollments: number;
}

const initialData: EnrollmentData[] = [
  { month: "Jan", enrollments: 165 },
  { month: "Feb", enrollments: 190 },
  { month: "Mar", enrollments: 210 },
  { month: "Apr", enrollments: 242 },
  { month: "May", enrollments: 276 },
  { month: "Jun", enrollments: 304 },
];

export function EnrollmentTrend() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<EnrollmentData[]>([]);
  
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
        <CardTitle>Enrollment Trend</CardTitle>
        <CardDescription>Monthly student enrollments</CardDescription>
      </CardHeader>
      <CardContent className="px-2">
        {loading ? (
          <div className="flex flex-col gap-2 h-[250px]">
            <Skeleton className="h-full w-full" />
          </div>
        ) : (
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={data}
                margin={{
                  top: 5,
                  right: 30,
                  left: 20,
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
                <Line
                  type="monotone"
                  dataKey="enrollments"
                  stroke="hsl(var(--chart-1))"
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--chart-1))" }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}