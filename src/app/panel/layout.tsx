/**
 * @file This file defines the main portal layout for authenticated users.
 * @version 8.0.0 (The Definitive Version: Industry-standard animation and critical mobile layout fix)
 */

'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import {AnimatePresence, motion, PanInfo, Transition, useMotionValue, Variants} from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import LoadingComponent from "@/components/organisms/LoadingComponent";
import Sidebar, { SidebarContent } from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import MobileNav from '@/components/layout/MobileNav';

// --- THE DEFINITIVE ANIMATION: Subtle, Fast, and Professional ---
const pageVariants: Variants = {
    initial: {
        opacity: 0,
        scale: 0.99, // Start slightly smaller to create a subtle depth effect
    },
    in: {
        opacity: 1,
        scale: 1,
    },
    out: {
        opacity: 0,
        scale: 0.99,
    },
};

const pageTransition: Transition = {
    type: "tween",
    ease: "easeInOut",
    duration: 0.3, // A snappy but smooth duration
};


// Define your mobile navigation items here or in a shared file
const mobileNavItems = [
    { href: "/panel/home", icon: "Home", labelKey: "sidebar.home" },
    { href: "/panel/timelines", icon: "GanttChartSquare", labelKey: "sidebar.timeline" },
    { href: "/panel/communication", icon: "MessageSquare", labelKey: "sidebar.communication" },
    { href: "/panel/profile", icon: "User", labelKey: "profile" },
];
// const SWIPE_CONFIDENCE_THRESHOLD = 10000;
const SWIPE_DISTANCE_THRESHOLD = 60; // User must swipe at least 60px
const SWIPE_VELOCITY_THRESHOLD = 0.3; // A moderate velocity check


const PortalLayout = ({ children }: { children: React.ReactNode; }) => {
    const { state, dispatch, t } = useAppContext();
    const router = useRouter();
    const pathname = usePathname();
    const { isLoading, isAuthenticated, isMobileMenuOpen, isMobileView } = state; // <-- Using isMobileView

    // --- Swipe Gesture Logic ---
    const dragX = useMotionValue(0);

    useEffect(() => {
        // Share the dragX motion value with other components via context
        dispatch({ type: 'SET_SWIPE_DRAG_X', payload: dragX });
    }, [dragX, dispatch]);

    // --- Route Protection ---
    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            router.replace('/login');
            // dispatch({
            //     type: 'UPDATE_STATE',
            //     payload: { isAuthenticated: true, authToken: "accessToken", user: {} }
            // });
        }
    }, [isLoading, isAuthenticated, router]);


    const findCurrentIndex = () => mobileNavItems.findIndex(item => pathname.startsWith(item.href));
    const currentIndex = findCurrentIndex();

    const onPanEnd = (e: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
        const { offset, velocity } = info;
        const isRTL = t("dir") === 'rtl';

        // Conditions to change page
        const swipeRight = offset.x > SWIPE_DISTANCE_THRESHOLD && velocity.x > SWIPE_VELOCITY_THRESHOLD;
        const swipeLeft = offset.x < -SWIPE_DISTANCE_THRESHOLD && velocity.x < -SWIPE_VELOCITY_THRESHOLD;

        if (swipeLeft) {
            // Swiping left (physically)
            const nextIndex = isRTL ? currentIndex - 1 : currentIndex + 1;
            if (nextIndex >= 0 && nextIndex < mobileNavItems.length) {
                router.push(mobileNavItems[nextIndex].href);
            }
        } else if (swipeRight) {
            // Swiping right (physically)
            const prevIndex = isRTL ? currentIndex + 1 : currentIndex - 1;
            if (prevIndex >= 0 && prevIndex < mobileNavItems.length) {
                router.push(mobileNavItems[prevIndex].href);
            }
        }
    };

    // --- Edge Swipe to Open Menu ---
    const onEdgePan = (e: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
        const isRTL = t("dir") === 'rtl';
        if ((!isRTL && info.offset.x > 50) || (isRTL && info.offset.x < -50)) {
            dispatch({ type: 'SET_MOBILE_MENU', payload: true });
        }
    };

    // --- Loading and Auth States ---
    if (isLoading) {
        return <LoadingComponent />;
    }
    if (!isAuthenticated) {
        return null;
    }

    // --- CRITICAL FIX: Determine padding based on view mode ---
    const getPadding = () => {
        if (isMobileView) {
            return { paddingLeft: '0', paddingRight: '0' };
        }
        const paddingValue = state.isSidebarCollapsed ? '5rem' : '16rem';
        return t("dir") === 'rtl'
            ? { paddingRight: paddingValue, paddingLeft: '0' }
            : { paddingLeft: paddingValue, paddingRight: '0' };
    };


    // --- Render Component ---
    return (
        <div className="min-h-screen bg-background">
            {/* --- Edge Swipe Handle for Mobile Menu --- */}
            {isMobileView && !isMobileMenuOpen && (
                <motion.div
                    onPan={onEdgePan}
                    className={`absolute top-0 bottom-0 z-50 w-8 ${t("dir") === 'rtl' ? 'right-0' : 'left-0'}`}
                />
            )}

            {/* --- Desktop Sidebar (hidden on mobile by default) --- */}
            <div className="hidden sm:block">
                <Sidebar />
            </div>

            {/* --- Mobile Off-canvas Sidebar --- */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 sm:hidden"
                        onClick={() => dispatch({ type: 'SET_MOBILE_MENU', payload: false })}
                    >
                        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
                        <motion.aside
                            initial={{ x: t("dir") === 'rtl' ? '100%' : '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: t("dir") === 'rtl' ? '100%' : '-100%' }}
                            transition={{ duration: 0.3, ease: 'easeInOut' }}
                            onClick={e => e.stopPropagation()}
                            className="relative w-64 h-full bg-card shadow-xl"
                        >
                            <SidebarContent />
                        </motion.aside>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* --- Main Content Area --- */}
            <motion.div
                className="flex flex-col flex-1 min-h-screen" // <-- Make this container full height
                drag={isMobileView ? "x" : false} // <-- The DRAG HANDLER is now on the main container
                dragConstraints={{ left: 0, right: 0 }}
                onPanEnd={onPanEnd}
                animate={getPadding()} // <-- Applying the corrected padding
                transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
                <Header />
                <main className="flex-grow p-4 sm:p-6 md:p-8 pb-24 sm:pb-8 min-h-full">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={pathname}
                            drag={isMobileView ? "x" : false} // Enable drag only on mobile
                            dragConstraints={{ left: 0, right: 0 }}
                            style={{ x: isMobileView ? dragX : 0 }}
                            onPanEnd={onPanEnd}
                            variants={pageVariants}
                            initial="initial"
                            animate="in"
                            exit="out"
                            transition={pageTransition}
                        >
                            {children}
                        </motion.div>
                    </AnimatePresence>
                </main>
            </motion.div>

            {/* --- Mobile Bottom Navigation --- */}
            <MobileNav />
        </div>
    );
}

export default PortalLayout;