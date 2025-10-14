/**
 * @file src/app/layout.tsx
 * @version 2.0.0
 * @description The root layout for the Ham-Qadam application.
 * It sets up the main HTML structure, loads global fonts using next/font,
 * and wraps the entire application within the centralized AppProvider.
 * Redundant providers and elements have been removed for a cleaner and more
 * maintainable architecture.
 */

import type { Metadata } from 'next';
import { Cairo, Inter, Vazirmatn } from 'next/font/google';
import { AppProvider } from "@/context/AppContext";

// Import the global styles that include Tailwind directives and all custom styles.
import './globals.css';
import UniversalContextMenu from "../components/organisms/share/UniversalContextMenu";
import {NotifierProvider} from "@/context/NotifierContext";
import {InteractionHandler} from "../components/organisms/share/InteractionHandler";

// --- Font Configuration ---
// The recommended approach in Next.js for performance and avoiding layout shifts.
// These fonts are loaded once and linked to CSS variables for global use.

const inter = Inter({
    subsets: ['latin'],
    display: 'swap',
    variable: '--font-sans',
});

const vazirmatn = Vazirmatn({
    subsets: ["arabic", "latin"], // Arabic subset includes Persian characters
    display: 'swap',
    weight: ['300', '400', '500', '700', '900'],
    variable: '--font-persian',
});

const cairo = Cairo({
    subsets: ['arabic', 'latin'],
    display: 'swap',
    variable: '--font-arabic',
});

// --- Metadata ---
// Defines the default metadata for all pages in the application.
export const metadata: Metadata = {
    title: 'همقدم | Ham-Qadam',
    description: 'پلتفرم مدیریت و توسعه پروژه شما | Your Project Management & Development Platform',
    manifest: '/manifest.json', // Explicitly link the manifest
};

/**
 * The root layout component for the application.
 * @param {object} props - The component props.
 * @param {React.ReactNode} props.children - The child pages to be rendered.
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="fa" dir="rtl" suppressHydrationWarning>
        <head>
            {/* PWA Meta Tags for theme and mobile experience */}
            <meta name="application-name" content="همقدم" />
            <meta name="apple-mobile-web-app-capable" content="yes" />
            <meta name="apple-mobile-web-app-status-bar-style" content="default" />
            <meta name="apple-mobile-web-app-title" content="همقدم" />
            <meta name="format-detection" content="telephone=no" />
            <meta name="mobile-web-app-capable" content="yes" />
            <meta name="theme-color" content="#313C4E" />
        </head>

        {/*
              The `suppressHydrationWarning` prop is useful here because the theme (dark/light)
              is applied client-side by the AppProvider, which can cause a mismatch with the
              server-rendered HTML. This prevents a console warning.

              Font variables are applied to the body tag for global access.
            */}
        <body className={`${inter.variable} ${vazirmatn.variable} ${cairo.variable}`}>
        <NotifierProvider>
            <AppProvider>
                {/* The animated background from globals.css. It's placed here to be
                            behind all other content rendered by `children`. */}
                <div id="background-wrap">
                    <div className="ball ball-1"></div>
                    <div className="ball ball-2"></div>
                    <div className="ball ball-3"></div>
                </div>

                    {/* All pages of the application will be rendered here. */}
                    {children}

                {/*<InstallPrompt />*/}
                <div id="modal-container"></div>
                {/*<div id="notifier-container" className="fixed top-6 right-6 z-[1000] flex flex-col gap-3"></div>*/}
                <UniversalContextMenu/>
                <InteractionHandler />

                {/*
                      NOTE: The #modal-container and #notifier-container divs are now
                      rendered directly inside the AppProvider component. This centralizes
                      the logic and ensures the provider that needs these portals is the one
                      that creates them.
                    */}
            </AppProvider>
        </NotifierProvider>

        </body>
        </html>
    );
}