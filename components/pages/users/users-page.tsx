"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/common/page-header";
import { Button } from "@/components/ui/button";
import { Plus, Upload, Download } from "lucide-react";
import { UsersGrid } from "./users-grid";

export function UsersPage() {
  return (
    <div className="pt-16 space-y-6">
      <PageHeader
        title="User Management"
        description="Manage users, roles, and permissions"
      >
        <div className="flex flex-col sm:flex-row items-center gap-2">
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline">
              <Upload className="h-4 w-4 mr-2" />
              Import
            </Button>
            <Button size="sm" variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add User
          </Button>
        </div>
      </PageHeader>
      
      <Tabs defaultValue="students" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="students">Students</TabsTrigger>
          <TabsTrigger value="instructors">Instructors</TabsTrigger>
          <TabsTrigger value="admins">Administrators</TabsTrigger>
        </TabsList>
        
        <TabsContent value="students">
          <UsersGrid userType="student" />
        </TabsContent>
        
        <TabsContent value="instructors">
          <UsersGrid userType="instructor" />
        </TabsContent>
        
        <TabsContent value="admins">
          <UsersGrid userType="admin" />
        </TabsContent>
      </Tabs>
    </div>
  );
}