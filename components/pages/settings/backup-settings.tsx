import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Download, Upload, HardDrive, Cloud, Calendar } from "lucide-react";

export function BackupSettings() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Automated Backups</CardTitle>
          <CardDescription>Configure automatic backup settings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="enable-auto-backup">Enable Automated Backups</Label>
              <p className="text-sm text-muted-foreground">Automatically create regular backups of your data</p>
            </div>
            <Switch id="enable-auto-backup" defaultChecked />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="backup-frequency">Backup Frequency</Label>
              <Select defaultValue="weekly">
                <SelectTrigger id="backup-frequency">
                  <SelectValue placeholder="Select frequency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="biweekly">Bi-weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="backup-retention">Backup Retention</Label>
              <Select defaultValue="3months">
                <SelectTrigger id="backup-retention">
                  <SelectValue placeholder="Select retention period" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1month">1 Month</SelectItem>
                  <SelectItem value="3months">3 Months</SelectItem>
                  <SelectItem value="6months">6 Months</SelectItem>
                  <SelectItem value="1year">1 Year</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="backup-location">Backup Storage Location</Label>
            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline" className="justify-start">
                <HardDrive className="mr-2 h-4 w-4" />
                <span>Local Storage</span>
              </Button>
              <Button variant="outline" className="justify-start bg-primary/5">
                <Cloud className="mr-2 h-4 w-4" />
                <span>Cloud Storage</span>
              </Button>
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="cloud-credentials">Cloud Storage Credentials (if applicable)</Label>
            <Input id="cloud-credentials" placeholder="Enter API key or connection string" />
          </div>
        </CardContent>
        <CardFooter className="justify-end">
          <Button>Save Changes</Button>
        </CardFooter>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Manual Backup & Restore</CardTitle>
          <CardDescription>Create a backup now or restore from a previous backup</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-2">
            <Button className="flex-1">
              <Download className="mr-2 h-4 w-4" />
              Create Backup Now
            </Button>
            <Button variant="outline" className="flex-1">
              <Upload className="mr-2 h-4 w-4" />
              Restore from Backup
            </Button>
          </div>
          
          <div className="space-y-2">
            <Label>Recent Backups</Label>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date & Time</TableHead>
                  <TableHead>Size</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">Apr 12, 2025, 02:30 AM</TableCell>
                  <TableCell>245 MB</TableCell>
                  <TableCell>Automated</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Apr 5, 2025, 02:30 AM</TableCell>
                  <TableCell>242 MB</TableCell>
                  <TableCell>Automated</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Apr 1, 2025, 10:15 AM</TableCell>
                  <TableCell>240 MB</TableCell>
                  <TableCell>Manual</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Schedule Maintenance</CardTitle>
          <CardDescription>Schedule system maintenance and downtime</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="schedule-maintenance">Schedule Maintenance Window</Label>
              <p className="text-sm text-muted-foreground">Notify users of planned system maintenance</p>
            </div>
            <Button variant="outline" size="sm">
              <Calendar className="mr-2 h-4 w-4" />
              Schedule
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}