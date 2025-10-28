/**
 * @file Defines the main MobileNav component with a polished, pill-style active indicator.
 * @description The component implementation is now more robust, using a single map loop
 * and z-indexing to create a clean, animated pill indicator that works flawlessly.
 * @version 8.0.0
 */

"use client";

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { useAppContext } from '@/context/AppContext';
import Icon from "@/components/atoms/Icon";
import { motion } from 'framer-motion';
import {useTranslator} from "@/lib/useTranslator";

interface NavItem {
    href: string;
    icon: React.ComponentProps<typeof Icon>['name'];
    labelKey: string;
}

const navItems: NavItem[] = [
    { href: "/panel/home", icon: "House", labelKey: "sidebar.home" },
    { href: "/panel/collaboration", icon: "Handshake", labelKey: "sidebar.collaborationHub" },
    { href: "/panel/workflow", icon: "Footprints", labelKey: "sidebar.workflowHub" },
    // { href: "/panel/courses", icon: "School", labelKey: "courses.name" },
    { href: "/panel/focus", icon: "BrainCircuit", labelKey: "sidebar.focus" },

    // { href: "/panel/roadmaps", icon: "Map", labelKey: "roadmaps_page_name" },
    { href: "/panel/profile", icon: "User", labelKey: "sidebar.profile" },
];

const MobileNav = () => {
    const pathname = usePathname();
    const { state } = useAppContext();
    const t = useTranslator(state.language)
    const { language } = state;

    return (
        <nav className="fixed bottom-0 inset-x-0 z-40 sm:hidden bg-header/80 backdrop-blur-lg border-t border-border shadow-t-xl">
            <div className="flex justify-around items-center h-16 relative">
                {navItems.map((item) => {
                    const isActive = pathname.startsWith(item.href);
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="relative flex flex-col items-center justify-center w-full h-full"
                        >
                            {/* The Pill Indicator - rendered only for the active item */}
                            {isActive && (
                                <motion.div
                                    layoutId="mobileNavIndicator"
                                    className={`absolute ${item.labelKey === 'sidebar.collaborationHub' && language === 'en' ? 'w-24' : 'w-20'} h-14 bg-primary/10 rounded-2xl`}
                                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                                />
                            )}

                            {/* Icon and Text are always rendered */}
                            <div className="relative z-10 flex flex-col items-center">
                                <Icon
                                    name={item.icon}
                                    className={`w-6 h-6 mb-1 transition-all duration-300 ${isActive ? 'text-primary' : 'text-muted-foreground'}`}
                                />
                                <span className={`text-xs font-bold transition-colors duration-300 ${isActive ? 'text-primary' : 'text-muted-foreground'}`}>
                                    {t(item.labelKey)}
                                </span>
                            </div>
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
};

export default MobileNav;