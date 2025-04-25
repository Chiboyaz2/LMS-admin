"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Course, getStatusBadgeVariant } from "./courses-table";
import { EmptyState } from "@/components/common/empty-state";
import { Heart, MoreHorizontal, Users } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

const mockCourses: Course[] = [
  {
    id: "COURSE-001",
    title: "Introduction to Web Development",
    instructor: "John Smith",
    category: "Development",
    status: "published",
    price: 49.99,
    enrollments: 254,
    updatedAt: new Date(2025, 3, 10),
  },
  {
    id: "COURSE-002",
    title: "Advanced JavaScript Patterns",
    instructor: "Sarah Johnson",
    category: "Development",
    status: "published",
    price: 79.99,
    enrollments: 128,
    updatedAt: new Date(2025, 3, 8),
  },
  {
    id: "COURSE-003",
    title: "UX Design Principles",
    instructor: "Michael Chen",
    category: "Design",
    status: "draft",
    price: 59.99,
    enrollments: 0,
    updatedAt: new Date(2025, 3, 12),
  },
  {
    id: "COURSE-004",
    title: "Digital Marketing Fundamentals",
    instructor: "Emily Wilson",
    category: "Marketing",
    status: "published",
    price: 39.99,
    enrollments: 186,
    updatedAt: new Date(2025, 3, 5),
  },
  {
    id: "COURSE-005",
    title: "Project Management Professional",
    instructor: "David Kim",
    category: "Business",
    status: "published",
    price: 99.99,
    enrollments: 75,
    updatedAt: new Date(2025, 3, 1),
  },
  {
    id: "COURSE-006",
    title: "Data Science with Python",
    instructor: "Lisa Thompson",
    category: "Data Science",
    status: "archived",
    price: 69.99,
    enrollments: 142,
    updatedAt: new Date(2025, 2, 25),
  },
];

function CourseCard({ course }: { course: Course }) {
  return (
    <Card className="overflow-hidden transition-all hover:shadow-md">
      <div className="h-40 bg-muted relative">
        <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
          Course Image
        </div>
        <Badge 
          variant="outline" 
          className={`absolute top-3 right-3 ${getStatusBadgeVariant(course.status)}`}
        >
          {course.status.charAt(0).toUpperCase() + course.status.slice(1)}
        </Badge>
      </div>
      <CardHeader className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold leading-tight">{course.title}</h3>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem>Edit course</DropdownMenuItem>
              <DropdownMenuItem>View content</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <p className="text-sm text-muted-foreground">{course.instructor}</p>
      </CardHeader>
      <CardContent className="p-4 pt-0 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Category:</span>
          <span className="font-medium">{course.category}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Price:</span>
          <span className="font-medium">
            {new Intl.NumberFormat("en-US", {
              style: "currency",
              currency: "USD",
            }).format(course.price)}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Last Updated:</span>
          <span className="font-medium">
            {new Date(course.updatedAt).toLocaleDateString()}
          </span>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex items-center justify-between">
        <div className="flex items-center gap-1 text-muted-foreground">
          <Users className="h-4 w-4" />
          <span className="text-xs">{course.enrollments}</span>
        </div>
        <Button variant="outline" size="sm">
          <Heart className="h-4 w-4 mr-1" />
          Edit
        </Button>
      </CardFooter>
    </Card>
  );
}

function CourseCardSkeleton() {
  return (
    <div className="rounded-lg border bg-card text-card-foreground shadow-sm overflow-hidden">
      <Skeleton className="h-40" />
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <Skeleton className="h-5 w-2/3" />
          <Skeleton className="h-8 w-8 rounded-full" />
        </div>
        <Skeleton className="h-3 w-1/2 mt-2" />
      </div>
      <div className="p-4 pt-0">
        <Skeleton className="h-3 w-full mt-2" />
        <Skeleton className="h-3 w-full mt-2" />
        <Skeleton className="h-3 w-full mt-2" />
      </div>
      <div className="p-4 pt-0 flex items-center justify-between">
        <Skeleton className="h-4 w-6" />
        <Skeleton className="h-8 w-16" />
      </div>
    </div>
  );
}

export function CoursesGrid() {
  const [loading, setLoading] = useState(true);
  const [courses, setCourses] = useState<Course[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  
  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setCourses(mockCourses);
      setLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);
  
  const filteredCourses = courses.filter(course =>
    course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.instructor.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.category.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  if (loading) {
    return (
      <div>
        <div className="relative mb-4">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Skeleton className="h-10 w-full" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array(6).fill(0).map((_, i) => (
            <CourseCardSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  }
  
  if (courses.length === 0) {
    return (
      <EmptyState
        title="No courses found"
        description="Get started by creating your first course"
        actionLabel="Add Course"
        onAction={() => {}}
      />
    );
  }
  
  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search courses by title, instructor or category..."
          className="pl-8"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      
      {filteredCourses.length === 0 ? (
        <EmptyState
          title="No matching courses"
          description="Try a different search term"
          className="h-48"
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}