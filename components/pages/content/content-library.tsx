"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  Folder, 
  FileText, 
  Image, 
  Video, 
  FileQuestion, 
  Copy, 
  Download, 
  Trash, 
  Search,
  MoreHorizontal
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { EmptyState } from "@/components/common/empty-state";

interface ContentItem {
  id: string;
  name: string;
  type: "folder" | "document" | "image" | "video" | "quiz";
  size?: string;
  modified: Date;
  author: string;
}

const mockContent: ContentItem[] = [
  {
    id: "folder-1",
    name: "Course Materials",
    type: "folder",
    modified: new Date(2025, 3, 10),
    author: "John Smith",
  },
  {
    id: "folder-2",
    name: "Assignments",
    type: "folder",
    modified: new Date(2025, 3, 8),
    author: "Sarah Johnson",
  },
  {
    id: "doc-1",
    name: "Introduction to HTML.docx",
    type: "document",
    size: "2.4 MB",
    modified: new Date(2025, 3, 5),
    author: "John Smith",
  },
  {
    id: "img-1",
    name: "CSS Box Model Diagram.png",
    type: "image",
    size: "1.2 MB",
    modified: new Date(2025, 3, 3),
    author: "Michael Chen",
  },
  {
    id: "vid-1",
    name: "JavaScript Functions Tutorial.mp4",
    type: "video",
    size: "45.7 MB",
    modified: new Date(2025, 3, 1),
    author: "Sarah Johnson",
  },
  {
    id: "quiz-1",
    name: "Web Development Basics Quiz",
    type: "quiz",
    size: "245 KB",
    modified: new Date(2025, 2, 28),
    author: "John Smith",
  },
];

function getContentIcon(type: ContentItem["type"]) {
  switch (type) {
    case "folder":
      return <Folder className="h-4 w-4 text-blue-500" />;
    case "document":
      return <FileText className="h-4 w-4 text-emerald-500" />;
    case "image":
      return <Image className="h-4 w-4 text-purple-500" />;
    case "video":
      return <Video className="h-4 w-4 text-red-500" />;
    case "quiz":
      return <FileQuestion className="h-4 w-4 text-orange-500" />;
  }
}

export function ContentLibrary() {
  const [loading, setLoading] = useState(true);
  const [contentItems, setContentItems] = useState<ContentItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  
  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setContentItems(mockContent);
      setLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);
  
  const filteredContent = contentItems.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  return (
    <Card>
      <CardContent className="p-6 space-y-4">
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search content..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        {loading ? (
          <div className="space-y-4">
            <div className="space-y-2">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="flex items-center justify-between p-2">
                  <div className="flex items-center gap-2">
                    <Skeleton className="h-6 w-6 rounded" />
                    <Skeleton className="h-4 w-40" />
                  </div>
                  <div className="flex items-center gap-4">
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-8 w-8 rounded-full" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : filteredContent.length === 0 ? (
          <EmptyState
            title="No content found"
            description={searchQuery ? "Try a different search term" : "Get started by creating or uploading content"}
            actionLabel={searchQuery ? undefined : "Create Content"}
            onAction={searchQuery ? undefined : () => {}}
          />
        ) : (
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[400px]">Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Size</TableHead>
                  <TableHead>Modified</TableHead>
                  <TableHead>Author</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredContent.map((item) => (
                  <TableRow key={item.id} className="group">
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {getContentIcon(item.type)}
                        <span className="font-medium group-hover:text-primary transition-colors">
                          {item.name}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="capitalize">{item.type}</TableCell>
                    <TableCell>{item.size || "-"}</TableCell>
                    <TableCell>{item.modified.toLocaleDateString()}</TableCell>
                    <TableCell>{item.author}</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          {item.type !== "folder" && (
                            <DropdownMenuItem>
                              <Download className="mr-2 h-4 w-4" />
                              <span>Download</span>
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem>
                            <Copy className="mr-2 h-4 w-4" />
                            <span>Duplicate</span>
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive">
                            <Trash className="mr-2 h-4 w-4" />
                            <span>Delete</span>
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}