"use client";

import { StatCard } from "@/components/common/stat-card";
import { Book, GraduationCap, Users, Award } from "lucide-react";
import { useEffect, useState } from "react";

export function StatCards() {
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);
  
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="Active Courses"
        value={loading ? "" : "42"}
        icon={<Book className="h-5 w-5 text-chart-1" />}
        change={8.2}
        description="from last month"
        loading={loading}
      />
      <StatCard
        title="Total Students"
        value={loading ? "" : "2,856"}
        icon={<Users className="h-5 w-5 text-chart-2" />}
        change={12.5}
        description="from last month"
        loading={loading}
      />
      <StatCard
        title="Course Completions"
        value={loading ? "" : "186"}
        icon={<GraduationCap className="h-5 w-5 text-chart-3" />}
        change={-2.4}
        description="from last month"
        loading={loading}
      />
      <StatCard
        title="Certifications"
        value={loading ? "" : "94"}
        icon={<Award className="h-5 w-5 text-chart-4" />}
        change={4.3}
        description="from last month"
        loading={loading}
      />
    </div>
  );
}