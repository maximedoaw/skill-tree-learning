"use client";

import Link from "next/link";
import { Trees, Menu, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-4 pointer-events-none">
            <nav
                className={`pointer-events-auto w-full max-w-5xl rounded-full transition-all duration-300 ${scrolled
                    ? "bg-white/90 backdrop-blur-md shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-gray-100 py-3 px-6"
                    : "bg-white border border-gray-200 shadow-sm py-4 px-8"
                    }`}
            >
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2">
                        <Trees className="h-6 w-6 text-primary" />
                        <span className="text-xl font-extrabold tracking-tight text-gray-900">
                            skilltree
                        </span>
                    </Link>

                    {/* Desktop Links (Centered) */}
                    <div className="hidden md:flex items-center gap-8">
                        <div className="flex items-center gap-1 cursor-pointer group">
                            <span className="text-sm font-semibold text-gray-700 group-hover:text-primary transition-colors">Produit</span>
                            <ChevronDown className="h-4 w-4 text-gray-400 group-hover:text-primary transition-colors" />
                        </div>
                        <Link href="#features" className="text-sm font-semibold text-gray-700 hover:text-primary transition-colors">
                            Fonctionnalités
                        </Link>
                        <Link href="#pricing" className="text-sm font-semibold text-gray-700 hover:text-primary transition-colors">
                            Tarifs
                        </Link>
                    </div>

                    {/* Desktop CTA */}
                    <div className="hidden md:flex items-center gap-4">
                        <Link href="/signin" className="text-sm font-semibold text-gray-700 hover:text-primary transition-colors">
                            Connexion
                        </Link>
                        <Link href="/onboarding">
                            <Button className="bg-primary hover:bg-dark-blue text-white rounded-full px-6 font-semibold shadow-sm transition-all shadow-primary/20">
                                Créer un compte gratuit
                            </Button>
                        </Link>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <div className="md:hidden flex items-center">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700 p-2">
                            <Menu className="h-6 w-6" />
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Navigation Dropdown */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.95 }}
                        className="absolute top-24 left-4 right-4 bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden pointer-events-auto"
                    >
                        <div className="p-6 flex flex-col gap-4">
                            <Link href="#features" className="text-lg font-semibold text-gray-700" onClick={() => setIsOpen(false)}>
                                Fonctionnalités
                            </Link>
                            <Link href="#pricing" className="text-lg font-semibold text-gray-700" onClick={() => setIsOpen(false)}>
                                Tarifs
                            </Link>
                            <div className="h-px bg-gray-100 my-2" />
                            <Link href="/signin" onClick={() => setIsOpen(false)}>
                                <Button variant="outline" className="w-full justify-center rounded-xl h-12 text-base font-semibold">
                                    Connexion
                                </Button>
                            </Link>
                            <Link href="/onboarding" onClick={() => setIsOpen(false)}>
                                <Button className="w-full justify-center rounded-xl h-12 text-base font-semibold bg-primary hover:bg-dark-blue text-white">
                                    Créer un compte gratuit
                                </Button>
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
