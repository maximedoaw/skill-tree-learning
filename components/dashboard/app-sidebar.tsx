"use client";

import { Home, Map, BookOpen, Settings, Trees, LogOut, ChevronRight, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import { useAuth } from "@/hooks/useAuth";
import { motion } from "framer-motion";

const items = [
    { title: "Accueil", url: "/dashboard", icon: Home },
    { title: "Parcours", url: "/skills", icon: Map },
    { title: "Apprendre", url: "/learn", icon: BookOpen },
    { title: "Mon Profil", url: "/profile", icon: Settings },
];

interface AppSidebarProps {
    isOpen: boolean;
    setOpen: (open: boolean) => void;
}

export function AppSidebar({ isOpen, setOpen }: AppSidebarProps) {
    const { userProfile } = useAuth();
    const pathname = usePathname();

    const handleSignOut = async () => {
        try {
            await signOut(auth);
        } catch (error) {
            console.error("Erreur de déconnexion", error);
        }
    };

    return (
        <aside className="w-72 h-screen bg-white flex flex-col">
            {/* Header Section */}
            <div className="px-8 py-10 flex items-center justify-between group">
                <Link href="/dashboard" className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-[1.25rem] bg-linear-to-br from-blue-600 to-blue-700 flex items-center justify-center shadow-xl shadow-blue-200/50 transition-all duration-500 group-hover:rotate-6 group-hover:scale-105">
                        <Trees className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xl font-black tracking-tight text-gray-900 leading-none">
                            skilltree
                        </span>
                        <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mt-1 opacity-70">
                            Learning Hub
                        </span>
                    </div>
                </Link>

                {/* Close/Toggle Button */}
                <button
                    onClick={() => setOpen(false)}
                    className="p-2.5 bg-gray-50 hover:bg-blue-50 text-gray-400 hover:text-blue-600 rounded-xl transition-all duration-300"
                >
                    <ChevronRight className="w-5 h-5 rotate-180" />
                </button>
            </div>

            {/* Navigation Section */}
            <nav className="flex-1 px-4 space-y-1.5 pt-4">
                <p className="px-6 text-[10px] font-black text-gray-400 uppercase tracking-[0.25em] mb-6">
                    Navigation
                </p>
                {items.map((item) => {
                    const isActive = pathname === item.url || (item.url !== "/dashboard" && pathname.startsWith(item.url));

                    return (
                        <Link
                            key={item.url}
                            href={item.url}
                            className={`flex items-center justify-between px-6 py-4 rounded-[1.5rem] transition-all duration-500 group relative ${isActive
                                ? 'bg-blue-50/50 text-blue-700 shadow-sm shadow-blue-100/20'
                                : 'text-gray-500 hover:bg-gray-50/80 hover:text-gray-900'
                                }`}
                        >
                            <div className="flex items-center gap-4 relative z-10">
                                <div className={`transition-all duration-500 ${isActive ? 'text-blue-600 scale-110' : 'group-hover:scale-110 group-hover:text-blue-500'}`}>
                                    <item.icon className="h-5 w-5 stroke-[2.5px]" />
                                </div>
                                <span className="text-[15px] font-bold tracking-tight">
                                    {item.title}
                                </span>
                            </div>

                            {isActive && (
                                <motion.div
                                    layoutId="nav-pill"
                                    className="absolute inset-0 bg-blue-50 rounded-[1.5rem] border border-blue-100/50"
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                />
                            )}

                            {isActive && (
                                <ChevronRight className="w-4 h-4 text-blue-400 relative z-10" />
                            )}
                        </Link>
                    );
                })}
            </nav>

            {/* Footer / User Section - Premium & Warm */}
            <div className="p-4 border-t border-blue-50/50 bg-blue-50/10">
                <div className="flex items-center gap-4 p-4 rounded-[1.5rem] bg-white border border-blue-100/40 shadow-sm mb-4">
                    <div className="w-11 h-11 rounded-[1rem] bg-blue-600 flex items-center justify-center text-white font-black text-lg shadow-lg shadow-blue-100">
                        {userProfile?.name?.charAt(0) || "U"}
                    </div>
                    <div className="flex flex-col min-w-0">
                        <span className="text-[14px] font-black text-gray-900 truncate tracking-tight">
                            {userProfile?.name || "Apprenti"}
                        </span>
                        <span className="text-[10px] font-bold text-blue-600/60 uppercase tracking-widest truncate">
                            {userProfile?.preferences?.domain || "Exploration"}
                        </span>
                    </div>
                </div>

                <button
                    onClick={handleSignOut}
                    className="w-full flex items-center gap-4 px-6 py-4 rounded-[1.25rem] text-gray-400 hover:text-red-600 hover:bg-red-50/50 transition-all duration-500 group font-bold text-[13px] tracking-tight"
                >
                    <div className="p-2 rounded-lg bg-gray-50 group-hover:bg-red-50 transition-colors">
                        <LogOut className="h-4 w-4 group-hover:scale-110 transition-transform" />
                    </div>
                    <span>Quitter l'espace</span>
                </button>
            </div>
        </aside>
    );
}
