import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";

export function SecuritySettings() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Authentication</CardTitle>
          <CardDescription>Configure authentication settings for your application</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="two-factor">Two-Factor Authentication</Label>
              <p className="text-sm text-muted-foreground">Require two-factor authentication for all admin users</p>
            </div>
            <Switch id="two-factor" defaultChecked />
          </div>
          
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="force-password-reset">Force Password Reset</Label>
              <p className="text-sm text-muted-foreground">Force users to reset their password after 90 days</p>
            </div>
            <Switch id="force-password-reset" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="session-timeout">Session Timeout (minutes)</Label>
              <div className="pt-2">
                <Slider defaultValue={[30]} max={120} step={5} />
              </div>
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>5 min</span>
                <span>30 min</span>
                <span>60 min</span>
                <span>120 min</span>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="login-attempts">Max Login Attempts</Label>
              <Select defaultValue="5">
                <SelectTrigger id="login-attempts">
                  <SelectValue placeholder="Select max attempts" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="3">3 attempts</SelectItem>
                  <SelectItem value="5">5 attempts</SelectItem>
                  <SelectItem value="10">10 attempts</SelectItem>
                  <SelectItem value="unlimited">Unlimited</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
        <CardFooter className="justify-end">
          <Button>Save Changes</Button>
        </CardFooter>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Password Policy</CardTitle>
          <CardDescription>Configure password requirements for your users</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="password-length">Minimum Password Length</Label>
            <div className="pt-2">
              <Slider defaultValue={[8]} max={16} step={1} />
            </div>
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>6</span>
              <span>8</span>
              <span>12</span>
              <span>16</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="require-uppercase">Require Uppercase Letters</Label>
              <p className="text-sm text-muted-foreground">Passwords must include at least one uppercase letter</p>
            </div>
            <Switch id="require-uppercase" defaultChecked />
          </div>
          
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="require-numbers">Require Numbers</Label>
              <p className="text-sm text-muted-foreground">Passwords must include at least one number</p>
            </div>
            <Switch id="require-numbers" defaultChecked />
          </div>
          
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="require-symbols">Require Special Characters</Label>
              <p className="text-sm text-muted-foreground">Passwords must include at least one special character</p>
            </div>
            <Switch id="require-symbols" />
          </div>
        </CardContent>
        <CardFooter className="justify-end">
          <Button>Save Changes</Button>
        </CardFooter>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>API Keys</CardTitle>
          <CardDescription>Manage API keys for external integrations</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Current API Key</Label>
            <div className="flex">
              <Input defaultValue="sk_test_51KdG7sLkj23kjLKASD897asdAS" type="password" className="rounded-r-none" />
              <Button variant="outline" className="rounded-l-none">Show</Button>
            </div>
            <p className="text-xs text-muted-foreground mt-1">This key was created on Apr 12, 2025</p>
          </div>
          
          <div className="flex justify-end space-x-2">
            <Button variant="outline">Regenerate Key</Button>
            <Button variant="destructive">Revoke Key</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}