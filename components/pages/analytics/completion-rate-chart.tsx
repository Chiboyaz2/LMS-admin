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
  Legend,
  ResponsiveContainer 
} from "recharts";

const initialData = [
  { month: "Jan", completion: 58 },
  { month: "Feb", completion: 59 },
  { month: "Mar", completion: 61 },
  { month: "Apr", completion: 64 },
  { month: "May", completion: 63 },
  { month: "Jun", completion: 65 },
  { month: "Jul", completion: 68 },
  { month: "Aug", completion: 67 },
  { month: "Sep", completion: 69 },
  { month: "Oct", completion: 68 },
  { month: "Nov", completion: 66 },
  { month: "Dec", completion: 65 },
];

export function CompletionRateChart() {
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
        <CardTitle>Completion Rates</CardTitle>
        <CardDescription>Course completion rates over time</CardDescription>
      </CardHeader>
      <CardContent className="px-2">
        {loading ? (
          <div className="flex flex-col gap-2 h-[300px]">
            <Skeleton className="h-full w-full" />
          </div>
        ) : (
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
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
                <YAxis 
                  domain={[50, 70]}
                  tick={{ fill: "hsl(var(--muted-foreground))" }}
                  label={{ 
                    value: '%', 
                    angle: -90, 
                    position: 'insideLeft',
                    style: { fill: "hsl(var(--muted-foreground))" } 
                  }}
                />
                <Tooltip 
                  formatter={(value) => [`${value}%`, "Completion Rate"]}
                  contentStyle={{ 
                    backgroundColor: "hsl(var(--background))",
                    borderColor: "hsl(var(--border))",
                    borderRadius: "var(--radius)",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="completion"
                  stroke="hsl(var(--chart-1))"
                  strokeWidth={2}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}