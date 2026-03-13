"use client";

import React, { createContext, useEffect, useState } from "react";
import { onAuthStateChanged, User } from "firebase/auth";
import { auth, db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";
import { useRouter, usePathname } from "next/navigation";
import { UserProfile } from "@/types";

interface AuthContextType {
    user: User | null;
    userProfile: UserProfile | null;
    loading: boolean;
}

export const AuthContext = createContext<AuthContextType>({
    user: null,
    userProfile: null,
    loading: true,
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();
    const pathname = usePathname();

    // 1. Subscribe to Auth State (runs once)
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            if (firebaseUser) {
                setUser(firebaseUser);
                try {
                    const userDocRef = doc(db, "users", firebaseUser.uid);
                    const userDocSnap = await getDoc(userDocRef);

                    if (userDocSnap.exists()) {
                        setUserProfile(userDocSnap.data() as UserProfile);
                    } else {
                        setUserProfile(null);
                    }
                } catch (error) {
                    console.error("Error fetching user profile:", error);
                }
            } else {
                setUser(null);
                setUserProfile(null);
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    // 2. Handle Routing/Redirections (runs on pathname or auth state changes)
    useEffect(() => {
        if (loading) return; // Wait until initial auth state is resolved

        const isOnboardingPage = pathname?.startsWith('/onboarding');
        const isAuthPage = pathname?.startsWith('/signin') || pathname?.startsWith('/signup');
        const isProtectedRoute = pathname?.startsWith('/dashboard') || pathname?.startsWith('/skills');

        if (user) {
            // User is logged in
            if (userProfile) {
                if (!userProfile.onboardingCompleted && !isOnboardingPage && pathname !== '/') {
                    router.push('/onboarding');
                } else if (userProfile.onboardingCompleted && (isOnboardingPage || isAuthPage || pathname === '/')) {
                    router.push('/dashboard');
                }
            } else {
                // No profile, needs onboarding
                if (!isOnboardingPage && pathname !== '/') {
                    router.push('/onboarding');
                }
            }
        } else {
            // User is not logged in
            if (isProtectedRoute || isOnboardingPage) {
                router.push('/signin');
            }
        }

    }, [user, userProfile, loading, pathname, router]);

    return (
        <AuthContext.Provider value={{ user, userProfile, loading }}>
            {children}
        </AuthContext.Provider>
    );
};
