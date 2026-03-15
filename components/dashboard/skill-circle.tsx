"use client";

import { motion } from "framer-motion";
import {
    Code, Briefcase, Palette, Languages,
    BookOpen, Calculator, FlaskConical, PenTool,
    GraduationCap, Lightbulb, Trophy, Target,
    Activity, Shield, Zap, Globe
} from "lucide-react";
import { CircleFlag } from 'react-circle-flags';

interface SkillCircleProps {
    domain: string;
    subDomain?: string;
    lessonTitle: string;
    status: 'locked' | 'unlocked' | 'in-progress' | 'completed';
    isFirstInSkill: boolean;
    skillIndex: number;
}

export function SkillCircle({
    domain,
    subDomain,
    lessonTitle,
    status,
    isFirstInSkill,
    skillIndex
}: SkillCircleProps) {
    const isCurrent = status === 'in-progress' || status === 'unlocked';
    const isCompleted = status === 'completed';

    // Flag codes for languages
    const flagCodes = ["us", "gb", "fr", "jp", "de", "es", "ca", "it", "kr", "br", "nl", "se"];
    const countryCode = flagCodes[skillIndex % flagCodes.length];

    // Icon mapping for other domains
    const getDomainIcon = () => {
        const iconProps = { className: `w-8 h-8 ${isCurrent ? 'text-primary' : 'text-gray-300'}` };

        switch (domain) {
            case 'tech':
                return <Code {...iconProps} />;
            case 'business':
                return <Briefcase {...iconProps} />;
            case 'design':
                return <Palette {...iconProps} />;
            case 'arts':
                return <PenTool {...iconProps} />;
            case 'science':
                return <FlaskConical {...iconProps} />;
            case 'math':
                return <Calculator {...iconProps} />;
            default:
                return <BookOpen {...iconProps} />;
        }
    };

    // Sub-domain or context specific icons for "stylé" touch
    const getContextIcon = () => {
        const iconProps = { className: `w-9 h-9 ${isCurrent ? 'text-primary' : 'text-gray-300'}` };

        // Simple logic to spice up icons based on keywords in title
        const lowerTitle = lessonTitle.toLowerCase();
        if (lowerTitle.includes('intro') || lowerTitle.includes('début')) return <Lightbulb {...iconProps} />;
        if (lowerTitle.includes('défi') || lowerTitle.includes('projet')) return <Target {...iconProps} />;
        if (lowerTitle.includes('test') || lowerTitle.includes('examen')) return <Trophy {...iconProps} />;
        if (lowerTitle.includes('avance') || lowerTitle.includes('expert')) return <Activity {...iconProps} />;

        return getDomainIcon();
    };

    return (
        <div className="w-[80%] h-[80%] rounded-full overflow-hidden flex items-center justify-center bg-gray-50 border border-gray-100 shadow-inner group">
            {domain === 'languages' ? (
                <CircleFlag countryCode={countryCode} className="w-[130%] h-[130%] object-cover opacity-90 transition-transform duration-500 group-hover:scale-110" />
            ) : (
                <motion.div
                    initial={false}
                    animate={{ scale: isCurrent ? 1.1 : 1 }}
                    className="relative z-10"
                >
                    {getContextIcon()}
                </motion.div>
            )}
        </div>
    );
}
