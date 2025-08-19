/**
 * @file Sidebar component and its content.
 * @version 3.1.0 (Corrected RTL layout using flex gap)
 */
"use client";

import { useAppContext } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from 'framer-motion';

// Animation variants remain the same
const textVariant = {
    hidden: { opacity: 0, width: 0, transition: { duration: 0.2 } },
    visible: { opacity: 1, width: 'auto', transition: { duration: 0.2, delay: 0.1 } },
};

const navContainerVariant = {
    hidden: { },
    visible: {
        transition: {
            staggerChildren: 0.05,
        }
    }
};

const navItemVariant = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 },
};


export const SidebarContent = () => {
    const { state, dispatch, t } = useAppContext();
    const { isSidebarCollapsed } = state;
    const pathname = usePathname();
    const isRTL = t("dir") === 'rtl';

    const navItems = [
        // --- Core Workflow ---
        { href: "/panel/home", icon: "house", labelKey: "sidebar.home" },
        { href: "/panel/timelines", icon: "SquareChartGantt", labelKey: "sidebar.timeline" },
        { href: "/panel/board", icon: "SquareKanban", labelKey: "sidebar.board" },
        { href: "/panel/tasks", icon: "ListTodo", labelKey: "sidebar.tasks" },
        { href: "/panel/projects", icon: "ListTodo", labelKey: "sidebar.projects" },
        { href: "/panel/teams", icon: "ListTodo", labelKey: "sidebar.teams" },

        // --- Social & Communication ---
        { href: "/panel/communication", icon: "MessageSquare", labelKey: "sidebar.communication" },
        { href: "/panel/events", icon: "CalendarDays", labelKey: "sidebar.events" },
        { href: "/panel/leaderboard", icon: "Trophy", labelKey: "sidebar.leaderboard" },
        { href: "/panel/profile", icon: "User", labelKey: "sidebar.profile" },

        // --- Management & Content ---
        { href: "/panel/settings", icon: "Settings", labelKey: "sidebar.settings" },
        { href: "/panel/content", icon: "FileText", labelKey: "sidebar.content" },
        { href: "/panel/docs", icon: "FileText", labelKey: "sidebar.docs" },
        { href: "/panel/reports", icon: "ChartBar", labelKey: "sidebar.reports" },
        { href: "/panel/analysis", icon: "ChartBar", labelKey: "sidebar.analysis" },
        { href: "/panel/financials", icon: "Landmark", labelKey: "sidebar.financials" },
        { href: "/panel/partnerships", icon: "Handshake", labelKey: "sidebar.partnerships" },
    ];

    return (
        <div className="flex flex-col h-full bg-card overflow-hidden">
            <div className={`flex items-center h-20 border-b border-border shrink-0 ${isSidebarCollapsed ? 'justify-center' : 'px-6'}`}>
                {/* Logo and App Name */}
                <div className="flex items-center gap-3">
                    <Icon name="SquareKanban" className="text-primary h-8 w-8 shrink-0" />
                    <AnimatePresence>
                        {!isSidebarCollapsed && (
                            <motion.span
                                variants={textVariant}
                                initial="hidden"
                                animate="visible"
                                exit="hidden"
                                className="text-2xl font-bold gradient-text whitespace-nowrap"
                            >
                                {t('appName')}
                            </motion.span>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            <motion.nav
                variants={navContainerVariant}
                initial="hidden"
                animate="visible"
                className="flex-grow px-3 py-4 space-y-2 overflow-y-auto"
            >
                {navItems.map(item => (
                    <motion.div variants={navItemVariant} key={item.href}>
                        <Link
                            onClick={() => dispatch({ type: 'SET_MOBILE_MENU', payload: false })}
                            href={item.href}
                            className={`sidebar-link gap-4 ${pathname.startsWith(item.href) ? 'active' : ''} ${isSidebarCollapsed ? 'justify-center' : ''}`}
                            title={t(item.labelKey) as string}
                        >
                            <Icon name={item.icon as never} className="w-6 h-6 shrink-0" />
                            <AnimatePresence>
                                {!isSidebarCollapsed && (
                                    <motion.span
                                        variants={textVariant}
                                        className="font-semibold whitespace-nowrap"
                                    >
                                        {t(item.labelKey)}
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </Link>
                    </motion.div>
                ))}
            </motion.nav>

            <div className="px-3 py-4 border-t border-border shrink-0 hidden sm:block">
                <button
                    onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR_COLLAPSE' })}
                    className={`sidebar-link w-full gap-4 ${isSidebarCollapsed ? 'justify-center' : ''}`}
                    title={isSidebarCollapsed ? t('sidebar.expand') as string : t('sidebar.collapse') as string}
                >
                    <Icon name={isSidebarCollapsed ? (isRTL ? "PanelLeftOpen" : "PanelRightOpen") : (isRTL ? "PanelRightOpen" : "PanelLeftOpen")} className="w-6 h-6" />
                </button>
            </div>
        </div>
    );
};

// The main Sidebar component does not need changes, so it's omitted for brevity.
// Make sure it remains in your file.
const Sidebar = () => {
    const { state, t } = useAppContext();
    const { isSidebarCollapsed } = state;

    return (
        <motion.aside
            className={`fixed top-0 inset-y-0 z-40 h-screen border-border
                ${t("dir") === 'rtl' ? 'right-0 border-l' : 'left-0 border-r'}`
            }
            animate={{ width: isSidebarCollapsed ? '5rem' : '16rem' }} // 80px or 256px
            transition={{ duration: 0.3, ease: 'easeInOut' }}
        >
            <SidebarContent />
        </motion.aside>
    );
};

export default Sidebar;