/**
 * @file app/panel/layout.tsx
 * @version 11.0.0
 * @description Defines the main portal layout for authenticated users, featuring a robust,
 * native-grade fluid swipe navigation for mobile. This version includes critical security
 * fixes for route protection and performance optimizations using memoization hooks.
 */

'use client';

import { useEffect, useState, useCallback, useMemo } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion, PanInfo, Transition, Variants } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import LoadingComponent from "@/components/organisms/LoadingComponent";
import Sidebar, { SidebarContent } from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import MobileNav from '@/components/layout/MobileNav';

// --- Constants (defined outside the component to prevent recreation) ---

const PAGE_VARIANTS: Variants = {
    initial: (direction: number) => ({ x: direction > 0 ? '100%' : '-100%', opacity: 0 }),
    in: { x: 0, opacity: 1 },
    out: (direction: number) => ({ x: direction < 0 ? '100%' : '-100%', opacity: 0 }),
};

const PAGE_TRANSITION: Transition = {
    type: "spring",
    stiffness: 300,
    damping: 30,
};

const MOBILE_NAV_ITEMS = [
    { href: "/panel/home" },
    { href: "/panel/collaboration" },
    { href: "/panel/workflow" },
    { href: "/panel/profile" },
];

const SWIPE_DISTANCE_THRESHOLD = 50; // Increased for better intent detection
const SWIPE_VELOCITY_THRESHOLD = 0.3; // Adjusted for smoother swipes

// --- Main Layout Component ---

const PortalLayout = ({ children }: { children: React.ReactNode; }) => {
    // --- Hooks ---
    const { state, dispatch, t } = useAppContext();
    const router = useRouter();
    const pathname = usePathname();
    const [animationDirection, setAnimationDirection] = useState(0);

    const { isLoading, isAuthenticated, isMobileMenuOpen, isMobileView, isSidebarCollapsed } = state;

    // useEffect(() => {
    //     if (pathname !== '/forms/join') {
    //         // The previous logic was a security risk. This correctly redirects unauthenticated users.
    //         router.replace('/forms/join');
    //         // dispatch({
    //         //     type: 'HYDRATE_STATE',
    //         //     payload: { isAuthenticated: true, authToken: "accessToken", user: {} }
    //         // });
    //     }
    // }, [pathname, router]);

    // --- Critical Security Fix: Route Protection ---
    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            // The previous logic was a security risk. This correctly redirects unauthenticated users.
            router.replace('/login');
            // dispatch({
            //     type: 'HYDRATE_STATE',
            //     payload: { isAuthenticated: true, authToken: "accessToken", user: {} }
            // });
        }
    }, [isLoading, isAuthenticated, router]);

    // --- Memoized Handlers for Performance ---

    const handlePanEnd = useCallback((event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
        const { offset, velocity } = info;
        const isRTL = t("dir") === 'rtl';
        const currentIndex = MOBILE_NAV_ITEMS.findIndex(item => pathname.startsWith(item.href));

        // Disable swiping on pages not in the main navigation (e.g., detail pages)
        if (currentIndex === -1) return;

        const swipeLeft = offset.x < -SWIPE_DISTANCE_THRESHOLD && velocity.x < -SWIPE_VELOCITY_THRESHOLD;
        const swipeRight = offset.x > SWIPE_DISTANCE_THRESHOLD && velocity.x > SWIPE_VELOCITY_THRESHOLD;

        if (swipeLeft) {
            const nextIndex = isRTL ? currentIndex - 1 : currentIndex + 1;
            if ((!isRTL && nextIndex < MOBILE_NAV_ITEMS.length) || (isRTL && nextIndex >= 0 )) {
                setAnimationDirection(1);
                router.push(MOBILE_NAV_ITEMS[nextIndex].href);
            }
        } else if (swipeRight) {
            const prevIndex = isRTL ? currentIndex + 1 : currentIndex - 1;
            if ((!isRTL && prevIndex >= 0) || (isRTL && prevIndex < MOBILE_NAV_ITEMS.length)) {
                setAnimationDirection(-1);
                router.push(MOBILE_NAV_ITEMS[prevIndex].href);
            }
        }
    }, [pathname, router, t]);

    const handleEdgePan = useCallback((event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
        const isRTL = t("dir") === 'rtl';
        // Open menu on a decisive swipe from the edge
        if ((!isRTL && info.offset.x > 50) || (isRTL && info.offset.x < -50)) {
            dispatch({ type: 'SET_MOBILE_MENU', payload: true });
        }
    }, [dispatch, t]);

    // --- Memoized Styles for Layout Animation ---
    const paddingStyles = useMemo(() => {
        if (isMobileView) return { paddingLeft: '0rem', paddingRight: '0rem' };

        const paddingValue = isSidebarCollapsed ? '5rem' : '16rem';
        return t("dir") === 'rtl'
            ? { paddingRight: paddingValue }
            : { paddingLeft: paddingValue };
    }, [isMobileView, isSidebarCollapsed, t]);

    // --- Render Logic ---

    if (isLoading) return <LoadingComponent />;
    // Return null while redirecting to prevent flashing content
    if (!isAuthenticated) return null;

    const isWorkflowPage = pathname.startsWith('/panel/workflow');

    return (
        <div className={`min-h-screen bg- transparent bg-background ${isMobileView ? 'overflow-x-hidden' : ''}`}>
            {/* Desktop-only Sidebar */}
            <div className="hidden sm:block"><Sidebar /></div>

            {/* Edge Swipe Handle for Mobile Menu */}
            {isMobileView && !isMobileMenuOpen && (
                <motion.div
                    onPan={handleEdgePan}
                    className={`absolute top-0 bottom-0 z-40 w-8 ${t("dir") === 'rtl' ? 'right-0' : 'left-0'}`}
                />
            )}

            {/* Mobile Off-canvas Sidebar with Backdrop */}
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

            {/* Main Content Area */}
            <motion.div
                className="flex flex-col flex-1 min-h-screen"
                animate={paddingStyles}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
                {!isWorkflowPage && <Header />}

                <main className="flex-grow relative overflow-hidden">
                    <AnimatePresence initial={false} custom={animationDirection}>
                        <motion.div
                            key={pathname}
                            className="absolute inset-0 h-full w-full"
                            // Gesture controls
                            drag={isMobileView ? "x" : false}
                            dragConstraints={{ left: 0, right: 0 }}
                            dragElastic={0.1}
                            onPanEnd={handlePanEnd}
                            dragDirectionLock
                            // Animation controls
                            custom={animationDirection}
                            variants={PAGE_VARIANTS}
                            initial="initial"
                            animate="in"
                            exit="out"
                            transition={PAGE_TRANSITION}
                        >
                            {/* Scrollable content area within the animated view */}
                            <div className="h-full w-full p-4 sm:p-6 md:p-8 pb-20 sm:pb-8 overflow-y-auto touch-action-pan-y">
                                {children}
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </main>
            </motion.div>

            <MobileNav />
        </div>
    );
};

export default PortalLayout;