"use client";

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  BookCheck,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  Settings,
  ShieldAlert,
  Trophy,
  Wallet,
  GraduationCap,
  ClipboardCheck
} from "lucide-react";
import type { ImagePlaceholder } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

type NavItem = {
  href: string;
  label: string;
  icon: React.ReactNode;
  active?: boolean;
};

const teacherNav: NavItem[] = [
  { href: "/teacher", label: "Dashboard", icon: <LayoutDashboard /> },
  { href: "/teacher/grade-assignments", label: "Grade Assignments", icon: <ClipboardCheck /> },
  { href: "/teacher/verify-curriculum", label: "Verify Curriculum", icon: <BookCheck /> },
  { href: "/teacher/at-risk-students", label: "At-Risk Students", icon: <ShieldAlert /> },
];

const studentNav: NavItem[] = [
  { href: "/student", label: "Dashboard", icon: <LayoutDashboard /> },
  { href: "/student/qa-sessions", label: "Q&A Sessions", icon: <HelpCircle /> },
];

const parentNav: NavItem[] = [
  { href: "/parent", label: "Dashboard", icon: <LayoutDashboard /> },
  { href: "/parent/billing", label: "Billing", icon: <Wallet /> },
];

export function MainSidebar({ userAvatar }: { userAvatar: ImagePlaceholder }) {
  const pathname = usePathname();
  const { state } = useSidebar();

  const getNavItems = () => {
    if (pathname.startsWith("/teacher")) return teacherNav;
    if (pathname.startsWith("/student")) return studentNav;
    if (pathname.startsWith("/parent")) return parentNav;
    return [];
  };

  const getUser = () => {
    if (pathname.startsWith("/teacher")) return { name: "Dr. Anya Sharma", role: "Teacher" };
    if (pathname.startsWith("/student")) return { name: "Ravi Kumar", role: "Student" };
    if (pathname.startsWith("/parent")) return { name: "Mr. & Mrs. Kumar", role: "Parent" };
    return { name: "User", role: "Role" };
  }

  const navItems = getNavItems().map((item) => ({
    ...item,
    active: pathname === item.href,
  }));
  
  const currentUser = getUser();

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <GraduationCap className="size-8 text-primary" />
          <div
            className={cn(
              "text-lg font-semibold",
              state === "collapsed" && "hidden"
            )}
          >
            EduCore AI
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={item.active}
                tooltip={{ children: item.label }}
              >
                <Link href={item.href}>
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip={{ children: "Settings" }}>
              <Link href="#">
                <Settings />
                <span>Settings</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
           <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip={{ children: "Logout" }}>
              <Link href="/">
                <LogOut />
                <span>Logout</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <div className="flex items-center gap-2 p-2 mt-2 border-t">
          <Avatar className="size-10">
            <AvatarImage src={userAvatar.imageUrl} alt={currentUser.name} data-ai-hint={userAvatar.imageHint} />
            <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className={cn("flex flex-col", state === "collapsed" && "hidden")}>
            <span className="text-sm font-semibold">{currentUser.name}</span>
            <span className="text-xs text-muted-foreground">{currentUser.role}</span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
