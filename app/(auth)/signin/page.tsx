"use client";

import { useState } from "react";
import { Trees, Mail, Lock, Loader2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { auth } from "@/lib/firebase";
import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { useRouter } from "next/navigation";

export default function SignIn() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isGoogleLoading, setIsGoogleLoading] = useState(false);
    const [error, setError] = useState("");
    const router = useRouter();

    const handleEmailSignIn = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");
        try {
            await signInWithEmailAndPassword(auth, email, password);
            router.push("/dashboard");
        } catch (err: any) {
            setError("Email ou mot de passe incorrect.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleGoogleSignIn = async () => {
        setIsGoogleLoading(true);
        setError("");
        const provider = new GoogleAuthProvider();
        try {
            await signInWithPopup(auth, provider);
            router.push("/dashboard");
        } catch (err: any) {
            setError("Erreur lors de la connexion avec Google.");
        } finally {
            setIsGoogleLoading(false);
        }
    };

    return (
        <div className="bg-white/70 backdrop-blur-xl border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-[0_8px_40px_rgb(0,0,0,0.04)] w-full w-max-sm mx-auto">
            <div className="text-center mb-6">
                <h1 className="text-2xl font-bold text-gray-900 mb-1">Bon retour</h1>
                <p className="text-sm text-gray-500">Connectez-vous pour reprendre votre apprentissage</p>
            </div>

            {error && (
                <div className="bg-red-50 text-red-600 p-3 rounded-xl text-sm font-medium mb-6 text-center border border-red-100">
                    {error}
                </div>
            )}

            <form onSubmit={handleEmailSignIn} className="space-y-4">
                <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-700 pl-1">Email</label>
                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                            type="email"
                            placeholder="votre@email.com"
                            className="pl-10 h-11 bg-gray-50/50 border-gray-200 rounded-xl focus-visible:ring-primary/20 text-sm"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                </div>

                <div className="space-y-1">
                    <div className="flex items-center justify-between pl-1">
                        <label className="text-xs font-semibold text-gray-700">Mot de passe</label>
                        <Link href="#" className="text-xs font-medium text-primary hover:text-dark-blue transition-colors">
                            Oublié ?
                        </Link>
                    </div>
                    <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                            type="password"
                            placeholder="••••••••"
                            className="pl-10 h-11 bg-gray-50/50 border-gray-200 rounded-xl focus-visible:ring-primary/20 text-sm"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                </div>

                <Button
                    type="submit"
                    disabled={isLoading || isGoogleLoading}
                    className="w-full h-11 rounded-xl bg-primary hover:bg-dark-blue text-white text-sm font-bold shadow-md shadow-primary/20 transition-all hover:-translate-y-0.5"
                >
                    {isLoading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                        <span className="flex items-center gap-2">Se connecter <ArrowRight className="w-4 h-4" /></span>
                    )}
                </Button>
            </form>

            <div className="my-6 flex items-center gap-4">
                <div className="h-px bg-gray-200 flex-1" />
                <span className="text-xs font-medium text-gray-400">ou</span>
                <div className="h-px bg-gray-200 flex-1" />
            </div>

            <Button
                type="button"
                variant="outline"
                onClick={handleGoogleSignIn}
                disabled={isLoading || isGoogleLoading}
                className="w-full h-11 rounded-xl border-gray-200 hover:bg-gray-50 font-semibold text-gray-700 text-sm"
            >
                {isGoogleLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                    <span className="flex items-center justify-center gap-3">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M22.56 12.25C22.56 11.47 22.49 10.72 22.36 10H12V14.26H17.92C17.66 15.63 16.88 16.81 15.71 17.59V20.34H19.28C21.36 18.42 22.56 15.6 22.56 12.25Z" fill="#4285F4" />
                            <path d="M12 23C14.97 23 17.46 22.02 19.28 20.34L15.71 17.59C14.72 18.25 13.46 18.66 12 18.66C9.17 18.66 6.78 16.75 5.92 14.2H2.24V17.06C4.04 20.62 7.71 23 12 23Z" fill="#34A853" />
                            <path d="M5.92 14.2C5.69 13.54 5.57 12.78 5.57 12C5.57 11.22 5.69 10.46 5.92 9.8V6.94H2.24C1.5 8.42 1.08 10.15 1.08 12C1.08 13.85 1.5 15.58 2.24 17.06L5.92 14.2Z" fill="#FBBC05" />
                            <path d="M12 5.34C13.62 5.34 15.07 5.89 16.22 6.99L19.35 3.86C17.45 2.09 14.97 1 12 1C7.71 1 4.04 3.38 2.24 6.94L5.92 9.8C6.78 7.25 9.17 5.34 12 5.34Z" fill="#EA4335" />
                        </svg>
                        Continuer avec Google
                    </span>
                )}
            </Button>

            <p className="mt-6 text-center text-gray-500 font-medium text-sm">
                Pas encore de compte ?{" "}
                <Link href="/signup" className="text-primary hover:text-dark-blue font-bold transition-colors">
                    S'inscrire
                </Link>
            </p>
        </div>
    );
}
