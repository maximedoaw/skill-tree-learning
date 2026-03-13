"use client";

import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarSeparator,
} from "@/components/ui/sidebar";
import { Home, Map, BookOpen, Settings, Trees, LogOut } from "lucide-react";
import Link from "next/link";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import { useAuth } from "@/hooks/useAuth";

const items = [
    { title: "Accueil", url: "/dashboard", icon: Home },
    { title: "Mon Arbre", url: "#", icon: Map },
    { title: "Ressources", url: "#", icon: BookOpen },
    { title: "Paramètres", url: "#", icon: Settings },
];

export function AppSidebar() {
    const { userProfile } = useAuth();

    const handleSignOut = async () => {
        try {
            await signOut(auth);
        } catch (error) {
            console.error("Erreur de déconnexion", error);
        }
    };

    return (
        <Sidebar collapsible="icon" className="border-r border-gray-100 bg-white">
            <SidebarContent>
                {/* Header / Logo */}
                <SidebarGroup>
                    <SidebarGroupContent className="pt-4 pb-2 px-2">
                        <Link href="/dashboard" className="flex items-center gap-2 px-2">
                            <Trees className="h-6 w-6 text-primary" />
                            <span className="text-lg font-extrabold tracking-tight text-gray-900">
                                skilltree
                            </span>
                        </Link>
                    </SidebarGroupContent>
                </SidebarGroup>

                <SidebarSeparator className="mx-4 my-2 opacity-50" />

                <SidebarGroup>
                    <SidebarGroupLabel className="text-xs font-semibold text-gray-400 tracking-wider">
                        NAVIGATION
                    </SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {items.map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton asChild className="hover:bg-primary/5 hover:text-primary transition-colors text-gray-600 font-medium py-5">
                                        <Link href={item.url}>
                                            <item.icon className="h-5 w-5" />
                                            <span>{item.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>

                <div className="mt-auto mb-4">
                    <SidebarSeparator className="mx-4 my-4 opacity-50" />
                    <SidebarGroup>
                        <SidebarGroupContent>
                            <div className="px-4 mb-4">
                                <div className="flex flex-col">
                                    <span className="text-sm font-bold text-gray-900">{userProfile?.name || "Profil"}</span>
                                    <span className="text-xs text-primary">{userProfile?.preferences?.domain || "Découverte"}</span>
                                </div>
                            </div>
                            <SidebarMenu>
                                <SidebarMenuItem>
                                    <SidebarMenuButton onClick={handleSignOut} className="text-red-600 hover:bg-red-50 hover:text-red-700 font-medium py-5 transition-colors">
                                        <LogOut className="h-5 w-5" />
                                        <span>Déconnexion</span>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            </SidebarMenu>
                        </SidebarGroupContent>
                    </SidebarGroup>
                </div>
            </SidebarContent>
        </Sidebar>
    );
}
