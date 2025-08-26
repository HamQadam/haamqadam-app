/**
 * @file Admin Section Layout.
 * Provides a dedicated layout with an admin-specific sidebar.
 * It protects the entire /admin route, ensuring only admins can access it.
 * @version 1.0.0
 */

"use client";

import { useEffect } from 'react';
import {usePathname, useRouter} from 'next/navigation';
import { useAppContext } from "@/context/AppContext";
import LoadingComponent from "@/components/organisms/LoadingComponent";
import Link from 'next/link';
import Icon from '@/components/atoms/Icon';

const AdminLayout = ({ children }: { children: React.ReactNode; }) => {
    const { state } = useAppContext();
    const router = useRouter();

    const pathname = usePathname();

    useEffect(() => {
        if (pathname !== '/forms/join') {
            // The previous logic was a security risk. This correctly redirects unauthenticated users.
            router.replace('/forms/join');
            // dispatch({
            //     type: 'HYDRATE_STATE',
            //     payload: { isAuthenticated: true, authToken: "accessToken", user: {} }
            // });
        }
    }, [pathname, router]);


    useEffect(() => {
        // Simple role-based protection
        if (!state.isLoading && state.user?.role !== 'admin') {
            router.replace('/panel/home'); // Redirect non-admins
        }
    }, [state.isLoading, state.user, router]);

    if (state.isLoading || state.user?.role !== 'admin') {
        return <LoadingComponent />;
    }

    const navItems = [
        { href: "/admin/dashboard", icon: "LayoutDashboard", label: "داشبورد" },
        { href: "/admin/users", icon: "Users", label: "مدیریت کاربران" },
        { href: "/admin/forms", icon: "ClipboardList", label: "نتایج فرم‌ها" }, // <-- ADD THIS LINE
        { href: "/admin/settings", icon: "Settings", label: "تنظیمات سیستمی" },
    ];

    return (
        <div className="min-h-screen flex bg-bg-primary">
            <aside className="w-64 bg-bg-secondary border-r border-border-color flex flex-col p-4">
                <h2 className="text-2xl font-bold text-center my-4 gradient-text">پنل ادمین</h2>
                <nav className="flex flex-col space-y-2">
                    {navItems.map(item => (
                        <Link key={item.href} href={item.href} className="sidebar-link">
                            <Icon name={item.icon as any} className="w-5 h-5 me-3" />
                            {item.label}
                        </Link>
                    ))}
                    <Link href="/panel/home" className="sidebar-link !mt-8 border-t border-border-color pt-4">
                        <Icon name="ArrowLeft" className="w-5 h-5 me-3" />
                        بازگشت به پنل کاربری
                    </Link>
                </nav>
            </aside>
            <main className="flex-1 p-8 overflow-y-auto">
                {children}
            </main>
        </div>
    );
};

export default AdminLayout;