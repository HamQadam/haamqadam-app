/**
 * @file Defines the MobileNav component, a bottom navigation bar for screen sizes sm and smaller.
 * It provides quick access to the most important sections of the application on mobile devices.
 * @version 2.0.0
 */

"use client";

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { useAppContext } from '@/context/AppContext';
import Icon from "@/components/atoms/Icon";
import { motion } from 'framer-motion';

const MobileNav = () => {
    const pathname = usePathname();
    const { t } = useAppContext();

    const navItems = [
        { href: "/panel/home", icon: "Home", labelKey: "sidebar.home" },
        { href: "/panel/tasks", icon: "CheckSquare", labelKey: "sidebar.tasks" },
        { href: "/panel/communication", icon: "MessageSquare", labelKey: "sidebar.communication" },
        { href: "/panel/timelines", icon: "GitCommitHorizontal", labelKey: "sidebar.timeline" },
        { href: "/panel/profile", icon: "User", labelKey: "profile" },
    ];

    return (
        <nav className="fixed bottom-0 inset-x-0 z-40 sm:hidden bg-header backdrop-blur-lg border-t border-border-color shadow-t-xl">
            <div className="flex justify-around items-center h-16">
                {navItems.map(item => {
                    const isActive = pathname.startsWith(item.href);
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`relative flex flex-col items-center justify-center w-full h-full transition-colors duration-200
                            ${isActive ? 'text-accent-primary' : 'text-text-secondary hover:text-text-primary'}`}
                        >
                            <Icon name={item.icon as any} className="w-6 h-6" />
                            <span className="text-xs font-medium mt-1">{t(item.labelKey)}</span>

                            {/* Animated indicator for active item */}
                            {isActive && (
                                <motion.div
                                    layoutId="mobileNavIndicator"
                                    className="absolute bottom-0 h-1 w-8 bg-accent-primary rounded-full"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                                />
                            )}
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
};

export default MobileNav;