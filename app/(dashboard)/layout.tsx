"use client";

import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/dashboard/app-sidebar";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <SidebarProvider>
            <AppSidebar />
            <div className="flex-1 flex flex-col min-h-screen bg-gray-50/30 overflow-x-hidden relative w-full">
                {children}
            </div>
        </SidebarProvider>
    );
}
