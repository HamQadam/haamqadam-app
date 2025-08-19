/**
 * @file This file defines the main portal layout for authenticated users.
 * It features a responsive design with a collapsible desktop sidebar and a mobile bottom navigation bar.
 * It also handles route protection, ensuring only authenticated users can access this layout.
 * @version 2.0.0
 */

'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppContext } from "@/context/AppContext";
import LoadingComponent from "@/components/organisms/LoadingComponent";
import Sidebar, { SidebarContent } from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import MobileNav from '@/components/layout/MobileNav';

const PortalLayout = ({ children }: { children: React.ReactNode; }) => {
    const { state, dispatch } = useAppContext();
    const router = useRouter();
    const { isLoading, isAuthenticated, isSidebarCollapsed, isMobileMenuOpen } = state;

    // --- Route Protection ---
    useEffect(() => {
        // Redirect to login if not authenticated and not loading
        if (!isLoading && !isAuthenticated) {
            router.replace('/login');
        }
    }, [isLoading, isAuthenticated, router]);

    // --- Loading and Auth States ---
    if (isLoading) {
        return <LoadingComponent />;
    }
    // Render null while redirecting to prevent flashing of content
    if (!isAuthenticated) {
        return null;
    }

    // --- Render Component ---
    return (
        <div className="min-h-screen bg-bg-primary">
            {/* --- Desktop Sidebar --- */}
            <div className="hidden sm:block">
                <Sidebar />
            </div>

            {/* --- Mobile Off-canvas Sidebar --- */}
            <div
                className={`fixed inset-0 z-50 sm:hidden transition-opacity duration-300 ease-in-out ${
                    isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
                onClick={() => dispatch({ type: 'SET_MOBILE_MENU', payload: false })}
            >
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
                {/* Sidebar Content */}
                <aside
                    onClick={e => e.stopPropagation()}
                    className={`relative w-64 h-full bg-bg-secondary shadow-xl transition-transform duration-300 ease-in-out
                    ${isMobileMenuOpen ? 'translate-x-0' : 'ltr:-translate-x-full rtl:translate-x-full'}`}
                >
                    <SidebarContent />
                </aside>
            </div>

            {/* --- Main Content Area --- */}
            <div
                className={`flex flex-col flex-1 transition-all duration-300 ease-in-out
                ${isSidebarCollapsed ? 'sm:ms-20' : 'sm:ms-64'}`
                }
            >
                <Header />
                <main className="flex-grow p-4 sm:p-6 md:p-8 pb-24 sm:pb-8">
                    {children}
                </main>
            </div>

            {/* --- Mobile Bottom Navigation --- */}
            <MobileNav />
        </div>
    );
}

export default PortalLayout;