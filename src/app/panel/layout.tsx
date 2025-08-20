/**
 * @file This file defines the main portal layout for authenticated users.
 * @version 10.0.0 (Native-Grade Fluid Swipe & Layout Fix)
 * @description Implements a fully stable, seamless swipe navigation for mobile. The layout overflow
 * and animation conflicts have been resolved by restructuring the main content area and refining
 * the AnimatePresence logic for perfect RTL/LTR transitions.
 */

'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion, PanInfo, Transition, Variants } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import LoadingComponent from "@/components/organisms/LoadingComponent";
import Sidebar, { SidebarContent } from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import MobileNav from '@/components/layout/MobileNav';

// --- Page Variants for a smooth slide transition ---
const pageVariants: Variants = {
    initial: (direction: number) => ({ x: direction > 0 ? '100%' : '-100%', opacity: 0 }),
    in: { x: 0, opacity: 1 },
    out: (direction: number) => ({ x: direction < 0 ? '100%' : '-100%', opacity: 0 }),
};

const pageTransition: Transition = {
    type: "spring",
    stiffness: 300, // قدرت فنر (هرچه بیشتر، سفت‌تر و سریع‌تر)
    damping: 30,    // میزان جهش (هرچه بیشتر، جهش کمتر)
};

const mobileNavItems = [
    { href: "/panel/home" },
    { href: "/panel/collaboration" },
    { href: "/panel/workflow" },
    { href: "/panel/profile" },
];

const SWIPE_DISTANCE_THRESHOLD = 25;
const SWIPE_VELOCITY_THRESHOLD = 0.5;

const PortalLayout = ({ children }: { children: React.ReactNode; }) => {
    const { state, dispatch, t } = useAppContext();
    const router = useRouter();
    const pathname = usePathname();
    const { isLoading, isAuthenticated, isMobileMenuOpen, isMobileView } = state;
    const [direction, setDirection] = useState(0);

    // This motion value is no longer needed for page transitions but can be kept for other effects if needed.
    // const dragX = useMotionValue(0);

    // --- Route Protection ---
    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            router.replace('/login');
        }
    }, [isLoading, isAuthenticated, router]);

    // useEffect(() => {
    //     if (!isLoading && !isAuthenticated) {
    //         // router.replace('/login');
    //         dispatch({
    //             type: 'UPDATE_STATE',
    //             payload: { isAuthenticated: true, authToken: "accessToken", user: {} }
    //         });
    //     }
    // }, [isLoading, isAuthenticated, router]);

    const findCurrentIndex = () => mobileNavItems.findIndex(item => pathname.startsWith(item.href));

    const onPanEnd = (e: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
        const { offset, velocity } = info;
        const isRTL = t("dir") === 'rtl';
        const currentIndex = findCurrentIndex();
        if (currentIndex === -1) return; // Do not swipe on non-main pages

        const swipeRight = offset.x > SWIPE_DISTANCE_THRESHOLD && velocity.x > SWIPE_VELOCITY_THRESHOLD;
        const swipeLeft = offset.x < -SWIPE_DISTANCE_THRESHOLD && velocity.x < -SWIPE_VELOCITY_THRESHOLD;

        if (swipeLeft) {
            const nextIndex = isRTL ? currentIndex - 1 : currentIndex + 1;
            if (nextIndex >= 0 && nextIndex < mobileNavItems.length) {
                setDirection(1); // Set direction for animation
                router.push(mobileNavItems[nextIndex].href);
            }
        } else if (swipeRight) {
            const prevIndex = isRTL ? currentIndex + 1 : currentIndex - 1;
            if (prevIndex >= 0 && prevIndex < mobileNavItems.length) {
                setDirection(-1); // Set direction for animation
                router.push(mobileNavItems[prevIndex].href);
            }
        }
    };

    if (isLoading) return <LoadingComponent />;
    if (!isAuthenticated) return null;

    // --- Edge Swipe to Open Menu ---
    const onEdgePan = (e: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
        const isRTL = t("dir") === 'rtl';
        if ((!isRTL && info.offset.x > 50) || (isRTL && info.offset.x < -50)) {
            dispatch({ type: 'SET_MOBILE_MENU', payload: true });
        }
    };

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


    return (
        <div className={`min-h-screen bg-background ${isMobileView ? 'overflow-hidden' : ''}`}>

            {/* --- Edge Swipe Handle for Mobile Menu --- */}
            {isMobileView && !isMobileMenuOpen && (
                <motion.div
                    onPan={onEdgePan}
                    className={`absolute top-0 bottom-0 z-50 w-8 ${t("dir") === 'rtl' ? 'right-0' : 'left-0'}`}
                />
            )}

            <div className="hidden sm:block"><Sidebar /></div>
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

            <motion.div
                className="flex flex-col flex-1 min-h-screen"
                animate={getPadding()}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                style={getPadding()}
            >
                <Header />

                <main className="flex-grow relative overflow-hidden">
                    <AnimatePresence initial={false} custom={direction}>
                        <motion.div
                            key={pathname}
                            className="absolute inset-0 h-full w-full"
                            drag={isMobileView ? "x" : false}
                            dragConstraints={{ left: 0, right: 0 }}
                            dragElastic={0.1}
                            onPanEnd={onPanEnd}

                            dragDirectionLock={true}

                            custom={direction}
                            variants={pageVariants}
                            initial="initial"
                            animate="in"
                            exit="out"
                            transition={pageTransition}
                        >
                            <div className="h-full w-full p-4 sm:p-6 md:p-8 pb-16 overflow-y-auto touch-action-pan-y sm:pb-8">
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