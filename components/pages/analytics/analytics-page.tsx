"use client";

import { PageHeader } from "@/components/common/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DatePickerWithRange } from "./date-range-picker";
import { EnrollmentChart } from "./enrollment-chart";
import { CourseEngagementChart } from "./course-engagement-chart";
import { UserDemographicsChart } from "./user-demographics-chart";
import { CompletionRateChart } from "./completion-rate-chart";

export function AnalyticsPage() {
  return (
    <div className="pt-16 space-y-6">
      <PageHeader
        title="Analytics"
        description="View analytics and insights"
      >
        <DatePickerWithRange />
      </PageHeader>
      
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="courses">Courses</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="revenue">Revenue</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Total Enrollments</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">2,856</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-emerald-500 font-medium">+12.5%</span> from last month
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Active Students</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1,428</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-emerald-500 font-medium">+4.3%</span> from last month
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">65.2%</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-destructive font-medium">-2.1%</span> from last month
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Avg. Engagement</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">4.2 hrs</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-emerald-500 font-medium">+0.8 hrs</span> from last month
                </p>
              </CardContent>
            </Card>
          </div>
          
          <div className="grid gap-4 md:grid-cols-2">
            <EnrollmentChart />
            <CompletionRateChart />
          </div>
          
          <div className="grid gap-4 md:grid-cols-2">
            <CourseEngagementChart />
            <UserDemographicsChart />
          </div>
        </TabsContent>
        
        <TabsContent value="courses" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Course Analytics</CardTitle>
              <CardDescription>Detailed metrics for all courses</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Course analytics content would go here...</p>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="users" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>User Analytics</CardTitle>
              <CardDescription>Detailed metrics for all users</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">User analytics content would go here...</p>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="revenue" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Revenue Analytics</CardTitle>
              <CardDescription>Revenue and financial metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Revenue analytics content would go here...</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}