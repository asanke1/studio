import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
  SidebarRail,
} from "@/components/ui/sidebar";
import { MainSidebar } from "@/components/main-sidebar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { GraduationCap } from "lucide-react";
import Link from "next/link";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const userAvatar = PlaceHolderImages.find(p => p.id === "user-avatar-1");

  if (!userAvatar) {
    // This should not happen if placeholder-images.json is configured correctly.
    throw new Error("User avatar placeholder not found.");
  }
  
  return (
    <SidebarProvider>
      <MainSidebar userAvatar={userAvatar} />
      <SidebarRail />
      <SidebarInset>
        <header className="flex h-16 items-center justify-between border-b bg-background px-4 md:px-6 md:justify-end">
          <Link
            href="/"
            className="flex items-center gap-2 font-semibold md:hidden"
          >
            <GraduationCap className="h-6 w-6" />
            <span>EduCore AI</span>
          </Link>
          <SidebarTrigger className="md:hidden" />
        </header>
        <main className="flex-1 p-4 md:p-6 lg:p-8">
            {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
