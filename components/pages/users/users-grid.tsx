"use client";

import { useState, useEffect } from "react";
import { User } from "./user-data";
import { mockUsers } from "./user-data";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, Mail, Calendar, MoreHorizontal, ShieldCheck, ShieldAlert } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { EmptyState } from "@/components/common/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { UserDetails } from "./user-details";

function UserCard({ user }: { user: User }) {
  return (
    <Card className="overflow-hidden transition-all hover:shadow-md">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <Avatar className="h-12 w-12">
            <AvatarImage src={user.avatar} alt={user.name} />
            <AvatarFallback>{user.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
          </Avatar>
          
          <div className="flex-1 space-y-1 min-w-0">
            <div className="flex items-center justify-between">
              <div className="font-medium leading-none truncate">{user.name}</div>
              <Badge variant="outline" className={
                user.status === "active" 
                  ? "bg-green-50 text-green-700 hover:bg-green-100 dark:bg-green-950 dark:text-green-400"
                  : "bg-yellow-50 text-yellow-700 hover:bg-yellow-100 dark:bg-yellow-950 dark:text-yellow-400"
              }>
                {user.status}
              </Badge>
            </div>
            
            <p className="text-sm text-muted-foreground">{user.email}</p>
            
            <div className="flex items-center gap-4 text-xs text-muted-foreground pt-2">
              <div className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                <span>Joined {new Date(user.joinDate).toLocaleDateString()}</span>
              </div>
              {user.role === "instructor" && (
                <div className="flex items-center gap-1">
                  <ShieldCheck className="h-3 w-3" />
                  <span>{user.courses} courses</span>
                </div>
              )}
              {user.role === "student" && (
                <div className="flex items-center gap-1">
                  <ShieldCheck className="h-3 w-3" />
                  <span>{user.enrollments} enrollments</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 bg-muted/20 flex items-center justify-between">
        <Dialog>
          <DialogTrigger asChild>
            <Button size="sm" variant="ghost">View Details</Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>User Details</DialogTitle>
            </DialogHeader>
            <UserDetails user={user} />
          </DialogContent>
        </Dialog>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem 
              onClick={() => navigator.clipboard.writeText(user.email)}
              className="cursor-pointer"
            >
              <Mail className="mr-2 h-4 w-4" />
              <span>Copy email</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer">
              <ShieldCheck className="mr-2 h-4 w-4" />
              <span>Edit permissions</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            {user.status === "active" ? (
              <DropdownMenuItem className="cursor-pointer text-amber-600 dark:text-amber-400">
                <ShieldAlert className="mr-2 h-4 w-4" />
                <span>Suspend User</span>
              </DropdownMenuItem>
            ) : (
              <DropdownMenuItem className="cursor-pointer text-green-600 dark:text-green-400">
                <ShieldCheck className="mr-2 h-4 w-4" />
                <span>Activate User</span>
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </CardFooter>
    </Card>
  );
}

function UserCardSkeleton() {
  return (
    <Card className="overflow-hidden">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <Skeleton className="h-12 w-12 rounded-full" />
          
          <div className="flex-1 space-y-2">
            <div className="flex items-center justify-between">
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-5 w-16 rounded-full" />
            </div>
            
            <Skeleton className="h-4 w-48" />
            
            <div className="flex items-center gap-4 pt-2">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-3 w-24" />
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 bg-muted/20 flex items-center justify-between">
        <Skeleton className="h-9 w-24" />
        <Skeleton className="h-8 w-8 rounded-full" />
      </CardFooter>
    </Card>
  );
}

export function UsersGrid({ userType }: { userType: "student" | "instructor" | "admin" }) {
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState<User[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  
  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setUsers(mockUsers.filter(user => user.role === userType));
      setLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, [userType]);
  
  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder={`Search ${userType}s...`}
          className="pl-8"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          disabled={loading}
        />
      </div>
      
      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array(6).fill(0).map((_, i) => (
            <UserCardSkeleton key={i} />
          ))}
        </div>
      ) : filteredUsers.length === 0 ? (
        <EmptyState
          title={`No ${userType}s found`}
          description={searchQuery ? `Try a different search term` : `Get started by adding your first ${userType}`}
          actionLabel={searchQuery ? undefined : `Add ${userType}`}
          onAction={searchQuery ? undefined : () => {}}
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredUsers.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </div>
  );
}