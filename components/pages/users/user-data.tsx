export interface User {
  id: string;
  name: string;
  email: string;
  role: "student" | "instructor" | "admin";
  status: "active" | "inactive";
  joinDate: Date;
  avatar?: string;
  courses?: number; // For instructors
  enrollments?: number; // For students
  completions?: number; // For students
  phone?: string;
  address?: string;
  bio?: string;
}

export const mockUsers: User[] = [
  {
    id: "USR-001",
    name: "Alex Johnson",
    email: "alex.johnson@example.com",
    role: "student",
    status: "active",
    joinDate: new Date(2025, 1, 15),
    enrollments: 3,
    completions: 1,
    phone: "+1 (555) 123-4567",
    address: "123 Main St, Anytown, CA 94538",
    bio: "Computer science student passionate about web development and AI.",
  },
  {
    id: "USR-002",
    name: "Sarah Wilson",
    email: "sarah.wilson@example.com",
    role: "student",
    status: "active",
    joinDate: new Date(2025, 2, 5),
    enrollments: 5,
    completions: 4,
    phone: "+1 (555) 987-6543",
    address: "456 Oak Ave, Springfield, IL 62701",
    bio: "Digital marketing professional looking to expand knowledge in data analytics.",
  },
  {
    id: "USR-003",
    name: "Michael Chen",
    email: "michael.chen@example.com",
    role: "instructor",
    status: "active",
    joinDate: new Date(2024, 11, 10),
    courses: 4,
    phone: "+1 (555) 234-5678",
    address: "789 Pine Rd, Boston, MA 02108",
    bio: "Professor of Computer Science with 15 years of industry experience in machine learning and data science.",
  },
  {
    id: "USR-004",
    name: "Jessica Parker",
    email: "jessica.parker@example.com",
    role: "student",
    status: "inactive",
    joinDate: new Date(2025, 0, 20),
    enrollments: 2,
    completions: 0,
    phone: "+1 (555) 345-6789",
    address: "101 Cedar Ln, Portland, OR 97204",
    bio: "Graphic designer looking to improve UX/UI skills.",
  },
  {
    id: "USR-005",
    name: "David Kim",
    email: "david.kim@example.com",
    role: "instructor",
    status: "active",
    joinDate: new Date(2024, 9, 5),
    courses: 3,
    phone: "+1 (555) 456-7890",
    address: "202 Birch Dr, Seattle, WA 98101",
    bio: "Former software engineer turned educator, specialized in web technologies and JavaScript frameworks.",
  },
  {
    id: "USR-006",
    name: "Emily Wilson",
    email: "emily.wilson@example.com",
    role: "admin",
    status: "active",
    joinDate: new Date(2024, 8, 15),
    phone: "+1 (555) 567-8901",
    address: "303 Elm St, New York, NY 10001",
    bio: "Educational technology specialist with a focus on implementing and improving LMS systems.",
  },
  {
    id: "USR-007",
    name: "Robert Johnson",
    email: "robert.johnson@example.com",
    role: "student",
    status: "active",
    joinDate: new Date(2025, 2, 25),
    enrollments: 8,
    completions: 6,
    phone: "+1 (555) 678-9012",
    address: "404 Maple Ave, Chicago, IL 60601",
    bio: "IT professional seeking to expand skills in cloud computing and DevOps.",
  },
  {
    id: "USR-008",
    name: "Lisa Chen",
    email: "lisa.chen@example.com",
    role: "instructor",
    status: "active",
    joinDate: new Date(2024, 10, 8),
    courses: 5,
    phone: "+1 (555) 789-0123",
    address: "505 Walnut St, San Francisco, CA 94102",
    bio: "Digital marketing expert with 10 years of industry experience at top agencies.",
  },
  {
    id: "USR-009",
    name: "James Wilson",
    email: "james.wilson@example.com",
    role: "admin",
    status: "active",
    joinDate: new Date(2024, 7, 20),
    phone: "+1 (555) 890-1234",
    address: "606 Pineapple Rd, Miami, FL 33101",
    bio: "Former school principal with expertise in educational administration and curriculum development.",
  },
];