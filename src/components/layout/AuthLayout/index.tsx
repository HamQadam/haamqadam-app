/**
 * @file Provides a consistent layout for all authentication pages.
 * @description Renders the animated background, theme/language controls,
 * and centers the content for a unified look and feel.
 */
import ThemeSwitcher from "@/components/theme/ThemeSwitcher";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";
import React from "react";

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <main className="flex min-h-screen w-full items-center justify-center p-4 relative overflow-hidden bg-transparent">
            {/* Live Animated Background */}
            <div id="background-wrap">
                <div className="ball ball-1"></div>
                <div className="ball ball-2"></div>
                <div className="ball ball-3"></div>
            </div>

            {/* Top Right Controls */}
            <div className="absolute top-4 right-4 flex items-center gap-2 z-10">
                <ThemeSwitcher variant="compact" />
                <LanguageSwitcher />
            </div>

            {/* Page content (e.g., Login, Register form) is rendered here */}
            {children}
        </main>
    );
};

export default AuthLayout;