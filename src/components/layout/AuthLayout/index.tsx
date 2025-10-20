/**
 * @file Provides a consistent layout for all authentication pages.
 * @description Renders the animated background, theme/language controls,
 * and centers the content for a unified look and feel.
 */
import ThemeSwitcher from "@/components/organisms/theme/ThemeSwitcher";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";
import React from "react";

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <main className="flex min-h-screen w-full items-start justify-center pt-24 p-4 relative overflow-hidden bg-transparent">
            {/* Live Animated Background */}
            <div id="background-wrap">
                <div className="ball ball-1"></div>
                <div className="ball ball-2"></div>
                <div className="ball ball-3"></div>
            </div>

            {/* Top Right Controls */}
            <div className="absolute w-full flex items-center justify-center gap-2 z-10 top-6">
                <div className="w-40">
                    <LanguageSwitcher />
                </div>
                <ThemeSwitcher variant="compact" />
            </div>

            {/* Page content (e.g., Login, Register form) is rendered here */}
            {children}
        </main>
    );
};

export default AuthLayout;