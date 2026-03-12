import Link from "next/link";
import { Trees, Github, Twitter, Linkedin } from "lucide-react";

export const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-16">
                    <div className="md:col-span-5 lg:col-span-4">
                        <Link href="/" className="flex items-center gap-2 mb-6">
                            <Trees className="h-7 w-7 text-primary" />
                            <span className="text-2xl font-extrabold tracking-tight text-gray-900">skilltree</span>
                        </Link>
                        <p className="text-gray-500 text-sm leading-relaxed max-w-sm mb-6">
                            Une nouvelle façon d'apprendre. Explorez des arborescences de compétences infinies et gagnez en expertise grâce à l'intelligence artificielle.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:text-primary hover:bg-primary/10 transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:text-primary hover:bg-primary/10 transition-colors">
                                <Github className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:text-primary hover:bg-primary/10 transition-colors">
                                <Linkedin className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    <div className="md:col-span-3 lg:col-span-2 lg:col-start-7">
                        <h4 className="font-bold text-gray-900 mb-6">Plateforme</h4>
                        <ul className="space-y-4 text-sm text-gray-500">
                            <li><Link href="#features" className="hover:text-primary transition-colors">Fonctionnalités</Link></li>
                            <li><Link href="#pricing" className="hover:text-primary transition-colors">Options & Tarifs</Link></li>
                            <li><Link href="/onboarding" className="hover:text-primary transition-colors">Démo Interactive</Link></li>
                        </ul>
                    </div>

                    <div className="md:col-span-2 lg:col-span-2">
                        <h4 className="font-bold text-gray-900 mb-6">Ressources</h4>
                        <ul className="space-y-4 text-sm text-gray-500">
                            <li><Link href="/blog" className="hover:text-primary transition-colors">Blog & Articles</Link></li>
                            <li><Link href="/documentation" className="hover:text-primary transition-colors">Centre d'Aide</Link></li>
                            <li><Link href="/roadmap" className="hover:text-primary transition-colors">Roadmap</Link></li>
                        </ul>
                    </div>

                    <div className="md:col-span-2 lg:col-span-2">
                        <h4 className="font-bold text-gray-900 mb-6">Légal</h4>
                        <ul className="space-y-4 text-sm text-gray-500">
                            <li><Link href="/privacy" className="hover:text-primary transition-colors">Confidentialité</Link></li>
                            <li><Link href="/terms" className="hover:text-primary transition-colors">CGU / CGV</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
                    <p>© {new Date().getFullYear()} SkillTree AI. Tous droits réservés.</p>
                    <p>Conçu pour l'apprentissage du futur.</p>
                </div>
            </div>
        </footer>
    );
};
