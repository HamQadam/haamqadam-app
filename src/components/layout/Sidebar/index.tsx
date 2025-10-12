/**
 * @file Sidebar component and its content, restructured to reflect the new UX philosophy.
 * @description The sidebar now uses categorized sections for "Collaboration" and "Workflow"
 * to provide a clear mental map for desktop users, mirroring the mobile hub structure.
 * @version 4.0.0
 */
"use client";

import { useAppContext } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {motion, AnimatePresence, Variants} from 'framer-motion';
import {useTranslator} from "@/lib/useTranslator";

// --- Animation Variants (unchanged but essential) ---
const textVariant: Variants = {
    hidden: { opacity: 0, x: -10, transition: { duration: 0.2, ease: 'easeOut' } },
    visible: { opacity: 1, x: 0, transition: { duration: 0.2, delay: 0.15, ease: 'easeIn' } },
};

const navContainerVariant = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.04 } }
};

const navItemVariant = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 },
};

/**
 * Represents the type of an item in the sidebar navigation.
 * Can be a link, a divider, or a header for a section.
 */
type NavItem =
    | { type: 'link'; href: string; icon: React.ComponentProps<typeof Icon>['name']; labelKey: string; }
    | { type: 'divider'; }
    | { type: 'header'; labelKey: string; };


// --- Restructured Navigation Items ---
const navItems: NavItem[] = [
    { type: 'link', href: "/panel/home", icon: "House", labelKey: "sidebar.home" },
    // { type: 'divider' },
    // { type: 'header', labelKey: 'sidebar.collaborationHub' },
    { type: 'divider' },

    // { type: 'link', href: "/panel/courses", icon: "School", labelKey: "courses.name" },
    // { type: 'link', href: "/panel/roadmaps", icon: "Map", labelKey: "roadmaps_page_name" },
    // { type: 'link', href: "/panel/collaboration", icon: "Handshake", labelKey: "sidebar.collaborationHub" },
    // { type: 'link', href: "/panel/board", icon: "Footprints", labelKey: "sidebar.workflowHub" },

    // --- Collaboration Hub ---
    // { type: 'header', labelKey: 'sidebar.collaborationHub' },
    { type: 'link', href: "/panel/collaboration", icon: "Handshake", labelKey: "sidebar.collaborationHub" },
    // { type: 'link', href: "/panel/communication", icon: "MessageSquare", labelKey: "sidebar.communication" },
    // { type: 'link', href: "/panel/events", icon: "CalendarDays", labelKey: "sidebar.events" },
    // { type: 'link', href: "/panel/teams", icon: "Users", labelKey: "sidebar.teams" },
    // { type: 'link', href: "/panel/partnerships", icon: "Handshake", labelKey: "sidebar.partnerships" },
    // { type: 'link', href: "/panel/leaderboard", icon: "Trophy", labelKey: "sidebar.leaderboard" },
    // { type: 'divider' },

    // --- Workflow Hub ---
    // { type: 'header', labelKey: 'sidebar.workflowHub' },
    { type: 'link', href: "/panel/workflow", icon: "Footprints", labelKey: "sidebar.workflowHub" },
    // { type: 'link', href: "/panel/projects", icon: "FolderKanban", labelKey: "sidebar.projects" },
    // { type: 'link', href: "/panel/board", icon: "SquareKanban", labelKey: "sidebar.board" },
    // { type: 'link', href: "/panel/tasks", icon: "ListTodo", labelKey: "sidebar.tasks" },
    // { type: 'link', href: "/panel/timelines", icon: "SquareChartGantt", labelKey: "sidebar.timeline" },
    // { type: 'link', href: "/panel/docs", icon: "FileText", labelKey: "sidebar.docs" },
    // { type: 'link', href: "/panel/reports", icon: "ChartBar", labelKey: "sidebar.reports" },
    // { type: 'link', href: "/panel/analysis", icon: "ChartBar", labelKey: "sidebar.analysis" },
    // { type: 'link', href: "/panel/financials", icon: "Landmark", labelKey: "sidebar.financials" },
    { type: 'link', href: "/panel/focus", icon: "BrainCircuit", labelKey: "sidebar.focus" },
    { type: 'divider' },
    // { type: 'header', labelKey: 'sidebar.management' },

    // --- Personal Section ---
    { type: 'link', href: "/panel/profile", icon: "User", labelKey: "sidebar.profile" },
    // { type: 'link', href: "/panel/settings", icon: "Settings", labelKey: "sidebar.settings" },
];


export const SidebarContent = () => {
    const { state, dispatch, toggleSidebar } = useAppContext();
    const t = useTranslator(state.language)
    const { isSidebarCollapsed, isMobileView } = state;
    const pathname = usePathname();
    const isRTL = t("dir") === 'rtl';

    const renderNavItem = (item: NavItem) => {
        if (item.type === 'link') {
            return (
                <Link
                    onClick={() => {
                        dispatch({ type: 'SET_MOBILE_MENU', payload: false })
                        if (!isMobileView && !state.isSidebarLocked) {
                            localStorage.setItem('sidebarCollapsed', String(true));
                            dispatch({ type: 'SET_STATE', payload: { key: 'isSidebarCollapsed', value: true } })
                        }
                    }}
                    href={item.href}
                    className={`sidebar-link gap-4 ${pathname.startsWith(item.href) ? 'active' : ''} ${isSidebarCollapsed ? 'justify-center' : ''}`}
                    title={t(item.labelKey) as string}
                >
                    <Icon name={item.icon} className="w-5 h-5 shrink-0" />
                    <AnimatePresence>
                        {!isSidebarCollapsed && (
                            <motion.span
                                variants={textVariant}
                                initial="hidden"
                                animate="visible"
                                exit="hidden"
                                className="font-semibold whitespace-nowrap"
                            >
                                {t(item.labelKey)}
                            </motion.span>
                        )}
                    </AnimatePresence>
                </Link>
            );
        }
        if (item.type === 'header') {
            return (
                <AnimatePresence>
                    {!isSidebarCollapsed && (
                        <motion.h3
                            variants={textVariant}
                            className="px-4 pt-4 pb-1 text-xs font-bold text-muted-foreground uppercase tracking-wider whitespace-nowrap"
                        >
                            {t(item.labelKey)}
                        </motion.h3>
                    )}
                </AnimatePresence>
            );
        }
        if (item.type === 'divider') {
            return <div className={`my-2 border-t border-border/50 ${isSidebarCollapsed ? 'mx-4' : 'mx-2'}`}></div>;
        }
        return null;
    };


    return (
        <div className="flex flex-col h-full bg-card overflow-hidden">
            <div className={`flex items-center h-20 border-b border-border shrink-0 ${isSidebarCollapsed ? 'justify-center' : 'px-6'}`}>
                <Link href={'/ham-qadam'}>
                    <div className="flex items-center gap-3 cursor-pointer">
                        <Icon name="Footprints" className="text-primary h-8 w-8 shrink-0" />
                        <AnimatePresence>
                            {!isSidebarCollapsed && (
                                <motion.span
                                    variants={textVariant} initial="hidden" animate="visible" exit="hidden"
                                    className="text-2xl font-bold gradient-text whitespace-nowrap"
                                >
                                    {t('appName')}
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </div>
                </Link>
            </div>

            <motion.nav
                variants={navContainerVariant} initial="hidden" animate="visible"
                className="flex-grow px-3 py-4 space-y-1 overflow-y-auto overflow-x-hidden"
            >
                {navItems.map((item, index) => (
                    <motion.div variants={navItemVariant} key={index}>
                        {renderNavItem(item)}
                    </motion.div>
                ))}
            </motion.nav>

            <div className="px-3 py-4 border-t border-border shrink-0 hidden sm:flex items-center justify-center gap-3">
                <div className={`flex w-full items-center ${!isSidebarCollapsed && 'bg-muted/40'} rounded-full p-1`}>
                    {/* دکمه قفل */}
                    { !isSidebarCollapsed && (<>
                            <button
                                onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR_LOCK' })}
                                title={state.isSidebarLocked ? t('sidebar.unlock') as string : t('sidebar.lock') as string}
                                className={`flex items-center justify-center h-10 w-14 rounded-full transition-all
                                    ${state.isSidebarLocked ? 'text-primary bg-primary/10' : 'text-muted-foreground hover:bg-muted/70'}`}
                            >
                                <Icon name={state.isSidebarLocked ? "Lock" : "LockOpen"} className="w-5 h-5" />
                            </button>
                            <div className="w-px h-6 bg-border mx-1" />
                        </>)
                    }

                    {/* دکمه باز/بسته کردن */}
                    <button
                        onClick={toggleSidebar}
                        title={isSidebarCollapsed ? t('sidebar.expand') as string : t('sidebar.collapse') as string}
                        className={`flex w-full items-center justify-center h-10 w-10 rounded-full transition-all
        hover:bg-muted/70 text-muted-foreground`}
                    >
                        <Icon
                            name={
                                isSidebarCollapsed
                                    ? (isRTL ? "PanelRightOpen" : "PanelLeftOpen")
                                    : (isRTL ? "PanelLeftOpen" : "PanelRightOpen")
                            }
                            className="w-6 h-6"
                        />
                    </button>
                </div>
            </div>

        </div>
    );
};

const Sidebar = () => {
    const { state } = useAppContext();
    const t = useTranslator(state.language)

    const { isSidebarCollapsed } = state;

    return (
        <motion.aside
            className={`fixed top-0 inset-y-0 z-40 h-screen border-border
                ${t("dir") === 'rtl' ? 'right-0 border-l' : 'left-0 border-r'}`
            }
            animate={{ width: isSidebarCollapsed ? '5rem' : '16rem' }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
        >
            <SidebarContent />
        </motion.aside>
    );
};

export default Sidebar;