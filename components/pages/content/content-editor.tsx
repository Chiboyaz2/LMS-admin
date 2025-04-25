"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Bold, Italic, List, ListOrdered, Link as LinkIcon, ImageIcon, Video, Undo, Redo, Code, FileText, Save } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function ContentEditor() {
  const [title, setTitle] = useState("Untitled Content");
  const [contentType, setContentType] = useState("lesson");
  const [course, setCourse] = useState<string | undefined>();

  return (
    <div className="space-y-4">
      <Card className="p-6">
        <div className="mb-6">
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="text-xl font-semibold border-none px-0 text-primary focus-visible:ring-0"
            placeholder="Content Title"
          />
          <Separator className="my-4" />
        </div>
        
        <Tabs defaultValue="editor" className="space-y-4">
          <div className="flex items-center justify-between">
            <TabsList>
              <TabsTrigger value="editor">Editor</TabsTrigger>
              <TabsTrigger value="preview">Preview</TabsTrigger>
            </TabsList>
            
            <div className="space-x-2">
              <Button variant="outline" size="sm">
                <Undo className="h-4 w-4 mr-2" />
                Undo
              </Button>
              <Button variant="outline" size="sm">
                <Redo className="h-4 w-4 mr-2" />
                Redo
              </Button>
              <Button variant="default" size="sm">
                <Save className="h-4 w-4 mr-2" />
                Save
              </Button>
            </div>
          </div>
          
          <TabsContent value="editor" className="space-y-4">
            <div className="border rounded-md p-1 flex flex-wrap items-center gap-1">
              <Button variant="ghost" size="sm" className="h-8 px-2">
                <Bold className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="h-8 px-2">
                <Italic className="h-4 w-4" />
              </Button>
              <Separator orientation="vertical" className="h-8 mx-1" />
              <Button variant="ghost" size="sm" className="h-8 px-2">
                <List className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="h-8 px-2">
                <ListOrdered className="h-4 w-4" />
              </Button>
              <Separator orientation="vertical" className="h-8 mx-1" />
              <Button variant="ghost" size="sm" className="h-8 px-2">
                <LinkIcon className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="h-8 px-2">
                <ImageIcon className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="h-8 px-2">
                <Video className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="h-8 px-2">
                <Code className="h-4 w-4" />
              </Button>
              <Separator orientation="vertical" className="h-8 mx-1" />
              <Select defaultValue="paragraph">
                <SelectTrigger className="h-8 w-[130px] text-xs">
                  <SelectValue placeholder="Style" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="paragraph">Paragraph</SelectItem>
                  <SelectItem value="heading1">Heading 1</SelectItem>
                  <SelectItem value="heading2">Heading 2</SelectItem>
                  <SelectItem value="heading3">Heading 3</SelectItem>
                  <SelectItem value="quote">Quote</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <Textarea
              placeholder="Start typing your content here..."
              className="min-h-[300px] resize-y"
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Content Type</Label>
                <Select 
                  value={contentType}
                  onValueChange={setContentType}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select content type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="lesson">Lesson</SelectItem>
                    <SelectItem value="quiz">Quiz</SelectItem>
                    <SelectItem value="assignment">Assignment</SelectItem>
                    <SelectItem value="resource">Resource</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Associated Course</Label>
                <Select 
                  value={course}
                  onValueChange={setCourse}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a course (optional)" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="course1">Introduction to Web Development</SelectItem>
                    <SelectItem value="course2">Advanced JavaScript Patterns</SelectItem>
                    <SelectItem value="course3">UX Design Principles</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="preview">
            <div className="border rounded-md p-6 min-h-[400px]">
              <h1 className="text-2xl font-bold mb-4">{title}</h1>
              <p className="text-muted-foreground">Content preview would appear here, showing the formatted version of the editor content.</p>
            </div>
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  );
}