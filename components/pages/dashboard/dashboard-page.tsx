import { PageHeader } from "@/components/common/page-header";
import { StatCards } from "./stat-cards";
import { RecentActivity } from "./recent-activity";
import { CourseCompletionChart } from "./course-completion-chart";
import { EnrollmentTrend } from "./enrollment-trend";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function DashboardPage() {
  return (
    <div className="pt-16 space-y-6">
      <PageHeader
        title="Dashboard"
        description="Welcome to your LMS dashboard"
      />
      
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="activities">Activities</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="space-y-6">
          <StatCards />
          
          <div className="grid gap-6 md:grid-cols-2">
            <CourseCompletionChart />
            <EnrollmentTrend />
          </div>
          
          <RecentActivity />
        </TabsContent>
        
        <TabsContent value="analytics" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <EnrollmentTrend />
            <CourseCompletionChart />
          </div>
        </TabsContent>
        
        <TabsContent value="activities" className="space-y-6">
          <RecentActivity />
        </TabsContent>
      </Tabs>
    </div>
  );
}