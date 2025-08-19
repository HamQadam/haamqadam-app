/**
 * @file Defines the MobileNav component with a correctly synced live swipe indicator.
 * @version 4.0.0
 */

"use client";

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { useAppContext } from '@/context/AppContext';
import Icon from "@/components/atoms/Icon";
import { motion, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import {MotionValue} from "motion-dom";

// This list should be defined in a shared file and imported
const navItems = [
    { href: "/panel/home", icon: "House", labelKey: "sidebar.home" },
    { href: "/panel/timelines", icon: "SquareChartGantt", labelKey: "sidebar.timeline" },
    { href: "/panel/communication", icon: "MessageSquare", labelKey: "sidebar.communication" },
    { href: "/panel/profile", icon: "User", labelKey: "profile" },
];

const MobileNav = () => {
    const pathname = usePathname();
    const { t, state } = useAppContext();
    const { swipeDragX } = state;

    const [itemWidth, setItemWidth] = useState(0);
    const navRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const measureWidth = () => {
            if (navRef.current) {
                setItemWidth(navRef.current.clientWidth / navItems.length);
            }
        };
        measureWidth();
        window.addEventListener('resize', measureWidth);
        return () => window.removeEventListener('resize', measureWidth);
    }, []);

    // const isRTL = t("dir") === 'rtl';

    // CORRECTED LOGIC: The indicator should always follow the finger physically.
    // Swiping left (negative x) moves the indicator left (negative itemWidth).
    // The RTL logic is handled in the router, not here.
    const indicatorX = useTransform(
        swipeDragX || { get: () => 0 } as MotionValue,
        [-window.innerWidth, 0, window.innerWidth],
        [-itemWidth, 0, itemWidth]
    );

    return (
        <nav className="fixed bottom-0 inset-x-0 z-40 sm:hidden bg-header backdrop-blur-lg border-t border-border shadow-t-xl">
            <div ref={navRef} className="flex justify-around items-center h-16">
                {navItems.map((item) => {
                    const isActive = pathname.startsWith(item.href);
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`relative flex flex-col items-center justify-center w-full h-full transition-colors duration-200
                            ${isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                        >
                            <Icon name={item.icon as never} className="w-6 h-6" />
                            <span className="text-xs font-medium mt-1">{t(item.labelKey)}</span>

                            {isActive && (
                                <motion.div
                                    layoutId="mobileNavIndicator"
                                    className="absolute bottom-0 h-1 w-8 bg-primary rounded-full"
                                    style={{ x: indicatorX }}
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