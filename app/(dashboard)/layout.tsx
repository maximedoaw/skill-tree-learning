"use client";

import { useState } from "react";
import { AppSidebar } from "@/components/dashboard/app-sidebar";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [isSidebarOpen, setSidebarOpen] = useState(true);

    return (
        <div className="flex min-h-screen bg-white font-sans overflow-x-hidden relative">
            {/* Sidebar Container - FIXED on desktop and mobile */}
            <motion.aside
                initial={false}
                animate={{
                    width: isSidebarOpen ? 288 : 0,
                    x: isSidebarOpen ? 0 : -288
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="fixed inset-y-0 left-0 z-50 h-screen bg-white border-r border-blue-50/50 overflow-hidden"
            >
                <div className="w-72 h-full">
                    <AppSidebar isOpen={isSidebarOpen} setOpen={setSidebarOpen} />
                </div>
            </motion.aside>

            {/* Mobile Overlay */}
            <AnimatePresence>
                {isSidebarOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSidebarOpen(false)}
                        className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:hidden"
                    />
                )}
            </AnimatePresence>

            {/* Main Content Area - Properly Offset for fixed sidebar */}
            <main
                className={`flex-1 flex flex-col min-h-screen overflow-x-hidden relative w-full transition-all duration-300 ${isSidebarOpen ? 'md:ml-72' : 'md:ml-0'}`}
            >
                {/* Single Elegant Toggle Button (Visible when sidebar is closed) */}
                <AnimatePresence>
                    {!isSidebarOpen && (
                        <motion.button
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            onClick={() => setSidebarOpen(true)}
                            className="fixed top-6 left-6 z-50 p-3 bg-white border border-blue-100 rounded-2xl shadow-xl shadow-blue-100/20 text-blue-600 hover:scale-105 active:scale-95 transition-all"
                        >
                            <Menu className="w-6 h-6" />
                        </motion.button>
                    )}
                </AnimatePresence>

                {/* Content injection */}
                <div className="flex-1 w-full">
                    {children}
                </div>
            </main>
        </div>
    );
}
