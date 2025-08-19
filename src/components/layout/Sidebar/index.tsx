/**
 * @file Sidebar component and its content.
 * Features a collapsible sidebar for desktop and is used inside an off-canvas menu on mobile.
 * @version 2.1.0 (Revised for mobile collapse and smoother animations)
 */
"use client";

import { useAppContext } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { translations } from "@/lib/translations";

export const SidebarContent = () => {
    const { state, dispatch, t } = useAppContext();
    const { isSidebarCollapsed, language } = state;
    const pathname = usePathname();
    const isRTL = translations[language]?.dir === 'rtl';

    const navItems = [
        { href: "/panel/home", icon: "House", labelKey: "sidebar.home" },
        { href: "/panel/timelines", icon: "GitCommitHorizontal", labelKey: "sidebar.timeline" },
        { href: "/panel/board", icon: "LayoutGrid", labelKey: "sidebar.board" },
        { href: "/panel/tasks", icon: "SquareCheck", labelKey: "sidebar.tasks" },
        { href: "/panel/communication", icon: "MessageSquare", labelKey: "sidebar.communication" },
    ];

    return (
        <div className="flex flex-col h-full bg-bg-secondary overflow-hidden">
            <div className={`flex items-center h-20 border-b border-border-color shrink-0 ${isSidebarCollapsed ? 'px-2 justify-center' : 'px-6'}`}>
                <Icon name="SquareKanban" className={`text-primary transition-all duration-300 ${isSidebarCollapsed ? 'h-8 w-8' : 'h-10 w-10'}`} />
                {/* Smoothly fade out text */}
                <span className={`ms-3 text-2xl font-bold gradient-text transition-opacity duration-300 ${isSidebarCollapsed ? 'opacity-0' : 'opacity-100'}`}>
                    {!isSidebarCollapsed && t('appName')}
                </span>
            </div>

            <nav className="flex-grow px-3 py-4 space-y-2 overflow-y-auto">
                {navItems.map(item => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={`sidebar-link ${pathname.startsWith(item.href) ? 'active' : ''} ${isSidebarCollapsed ? 'justify-center' : ''}`}
                        title={t(item.labelKey) as string}
                    >
                        <Icon name={item.icon as any} className="w-6 h-6 shrink-0" />
                        {/* Use width and opacity for smoother text animation */}
                        <span className={`ms-4 font-semibold whitespace-nowrap transition-all duration-300 ${isSidebarCollapsed ? 'opacity-0 w-0' : 'opacity-100 w-auto'}`}>
                            {t(item.labelKey)}
                        </span>
                    </Link>
                ))}
            </nav>

            {/* --- Hide collapse button on mobile --- */}
            <div className="px-3 py-4 border-t border-border-color shrink-0 hidden sm:block">
                <button
                    onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR_COLLAPSE' })}
                    className={`sidebar-link w-full ${isSidebarCollapsed ? 'justify-center' : ''}`}
                    title={isSidebarCollapsed ? "Expand" : "Collapse"}
                >
                    <Icon name={isSidebarCollapsed ? (isRTL ? "PanelLeftOpen" : "PanelRightOpen") : (isRTL ? "PanelRightOpen" : "PanelLeftOpen")} className="w-6 h-6" />
                </button>
            </div>
        </div>
    );
};

const Sidebar = () => {
    const { state } = useAppContext();
    const { isSidebarCollapsed } = state;

    return (
        <aside
            className={`fixed top-0 inset-y-0 z-40 h-screen border-border-color transition-all duration-300 ease-in-out
      ${isSidebarCollapsed ? 'w-20' : 'w-64'}
      ltr:left-0 ltr:border-r
      rtl:right-0 rtl:border-l`}
        >
            <SidebarContent />
        </aside>
    );
};

export default Sidebar;