import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export function NotificationSettings() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Email Notifications</CardTitle>
          <CardDescription>Configure which email notifications are sent to users</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-sm font-medium">Student Notifications</h3>
            
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="enrollment-confirmation">Enrollment Confirmation</Label>
                <p className="text-sm text-muted-foreground">Send email when a student enrolls in a course</p>
              </div>
              <Switch id="enrollment-confirmation" defaultChecked />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="course-updates">Course Updates</Label>
                <p className="text-sm text-muted-foreground">Notify students when course content is updated</p>
              </div>
              <Switch id="course-updates" defaultChecked />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="assignment-reminders">Assignment Reminders</Label>
                <p className="text-sm text-muted-foreground">Send reminders for upcoming assignment deadlines</p>
              </div>
              <Switch id="assignment-reminders" defaultChecked />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="grade-notifications">Grade Notifications</Label>
                <p className="text-sm text-muted-foreground">Notify students when assignments are graded</p>
              </div>
              <Switch id="grade-notifications" defaultChecked />
            </div>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-sm font-medium">Instructor Notifications</h3>
            
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="new-enrollment">New Enrollments</Label>
                <p className="text-sm text-muted-foreground">Notify instructors when new students enroll</p>
              </div>
              <Switch id="new-enrollment" defaultChecked />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="assignment-submissions">Assignment Submissions</Label>
                <p className="text-sm text-muted-foreground">Notify instructors when assignments are submitted</p>
              </div>
              <Switch id="assignment-submissions" defaultChecked />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="course-reviews">Course Reviews</Label>
                <p className="text-sm text-muted-foreground">Notify instructors when students leave reviews</p>
              </div>
              <Switch id="course-reviews" defaultChecked />
            </div>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-sm font-medium">Admin Notifications</h3>
            
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="new-courses">New Courses</Label>
                <p className="text-sm text-muted-foreground">Receive notifications when new courses are created</p>
              </div>
              <Switch id="new-courses" defaultChecked />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="user-registrations">User Registrations</Label>
                <p className="text-sm text-muted-foreground">Receive notifications for new user registrations</p>
              </div>
              <Switch id="user-registrations" defaultChecked />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="system-alerts">System Alerts</Label>
                <p className="text-sm text-muted-foreground">Receive notifications for system errors and issues</p>
              </div>
              <Switch id="system-alerts" defaultChecked />
            </div>
          </div>
        </CardContent>
        <CardFooter className="justify-end">
          <Button>Save Changes</Button>
        </CardFooter>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>In-App Notifications</CardTitle>
          <CardDescription>Configure in-app notification preferences</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="enable-notifications">Enable In-App Notifications</Label>
              <p className="text-sm text-muted-foreground">Show notifications in the app interface</p>
            </div>
            <Switch id="enable-notifications" defaultChecked />
          </div>
          
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="notification-sound">Notification Sounds</Label>
              <p className="text-sm text-muted-foreground">Play a sound when new notifications arrive</p>
            </div>
            <Switch id="notification-sound" />
          </div>
          
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="browser-notifications">Browser Notifications</Label>
              <p className="text-sm text-muted-foreground">Show notifications even when the browser is minimized</p>
            </div>
            <Switch id="browser-notifications" />
          </div>
        </CardContent>
        <CardFooter className="justify-end">
          <Button>Save Changes</Button>
        </CardFooter>
      </Card>
    </div>
  );
}