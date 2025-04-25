"use client";

import { useState, useEffect } from "react";
import { DataTable } from "@/components/common/data-table/data-table";
import { EmptyState } from "@/components/common/empty-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown, Edit, MoreHorizontal, Pencil, Plus, Trash } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SkeletonTable } from "./skeleton-table";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export interface Course {
  id: string;
  title: string;
  instructor: string;
  category: string;
  status: "published" | "draft" | "archived";
  price: number;
  enrollments: number;
  updatedAt: Date;
}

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

function getStatusBadgeVariant(status: Course["status"]) {
  switch (status) {
    case "published":
      return "bg-green-50 text-green-700 hover:bg-green-100 dark:bg-green-950 dark:text-green-400";
    case "draft":
      return "bg-yellow-50 text-yellow-700 hover:bg-yellow-100 dark:bg-yellow-950 dark:text-yellow-400";
    case "archived":
      return "bg-gray-50 text-gray-700 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-300";
  }
}

export function CoursesTable() {
  const [loading, setLoading] = useState(true);
  const [courses, setCourses] = useState<Course[]>([]);
  
  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setCourses(mockCourses);
      setLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);
  
  const columns: ColumnDef<Course>[] = [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() && "indeterminate")
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "title",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Course Title
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => (
        <div className="font-medium max-w-[250px] truncate">{row.getValue("title")}</div>
      ),
    },
    {
      accessorKey: "instructor",
      header: "Instructor",
      cell: ({ row }) => <div>{row.getValue("instructor")}</div>,
    },
    {
      accessorKey: "category",
      header: "Category",
      cell: ({ row }) => <div>{row.getValue("category")}</div>,
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        const status = row.getValue("status") as Course["status"];
        return (
          <Badge variant="outline" className={getStatusBadgeVariant(status)}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </Badge>
        );
      },
    },
    {
      accessorKey: "price",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Price
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => {
        const price = parseFloat(row.getValue("price"));
        const formatted = new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
        }).format(price);
        return <div>{formatted}</div>;
      },
    },
    {
      accessorKey: "enrollments",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Enrollments
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => <div>{row.getValue("enrollments")}</div>,
    },
    {
      accessorKey: "updatedAt",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Last Updated
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => {
        const date = new Date(row.getValue("updatedAt"));
        return <div>{date.toLocaleDateString()}</div>;
      },
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const course = row.original;
        
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem
                onClick={() => navigator.clipboard.writeText(course.id)}
              >
                Copy course ID
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <Pencil className="mr-2 h-4 w-4" />
                <span>Edit</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Edit className="mr-2 h-4 w-4" />
                <span>View content</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">
                <Trash className="mr-2 h-4 w-4" />
                <span>Delete</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];
  
  if (loading) {
    return <SkeletonTable />;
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
      <Alert>
        <AlertTitle>Bulk Actions</AlertTitle>
        <AlertDescription className="flex items-center justify-between">
          <span>Select multiple courses to perform bulk actions.</span>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline">Export</Button>
            <Button size="sm" variant="outline">Duplicate</Button>
            <Button size="sm" variant="destructive">Delete</Button>
          </div>
        </AlertDescription>
      </Alert>
      
      <DataTable columns={columns} data={courses} filterColumn="title" />
    </div>
  );
}

export { getStatusBadgeVariant }