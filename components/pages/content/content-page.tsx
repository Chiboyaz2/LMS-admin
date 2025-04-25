"use client";

import { PageHeader } from "@/components/common/page-header";
import { Button } from "@/components/ui/button";
import { Plus, Upload, FolderPlus } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ContentEditor } from "./content-editor";
import { ContentLibrary } from "./content-library";

export function ContentPage() {
  return (
    <div className="pt-16 space-y-6">
      <PageHeader
        title="Content Management"
        description="Create and manage course content"
      >
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Upload className="h-4 w-4 mr-2" />
            Upload
          </Button>
          <Button variant="outline" size="sm">
            <FolderPlus className="h-4 w-4 mr-2" />
            New Folder
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Create Content
          </Button>
        </div>
      </PageHeader>
      
      <Tabs defaultValue="editor" className="space-y-4">
        <TabsList>
          <TabsTrigger value="editor">Content Editor</TabsTrigger>
          <TabsTrigger value="library">Content Library</TabsTrigger>
        </TabsList>
        
        <TabsContent value="editor">
          <ContentEditor />
        </TabsContent>
        
        <TabsContent value="library">
          <ContentLibrary />
        </TabsContent>
      </Tabs>
    </div>
  );
}