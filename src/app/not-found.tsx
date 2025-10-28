/**
 * @file app/not-found.tsx
 * @version 2.0.0
 * @description Provides a custom, theme-aware, and localized 404 Not Found page
 * for the entire application. It uses the AppContext to display translated text.
 */

"use client"; // This component needs to be a client component to use the context hook.

import Link from 'next/link';
import { useAppContext } from '@/context/AppContext';
import {useTranslator} from "@/lib/useTranslator";

/**
 * Renders the 404 Not Found page.
 * The page is fully integrated with the application's theme and localization systems.
 */
export default function NotFound() {
    // Access the translation function from the global AppContext.
    const { state: {language} } = useAppContext();
    const t = useTranslator(language);

    return (
        // The `dir` attribute is removed. It will now correctly inherit the direction
        // from the root layout (<html> tag), ensuring proper RTL/LTR support.
        <div className="flex flex-col items-center justify-center min-h-screen text-center p-8 animate-fade-in bg-background">
            {/*
              The heading now uses the theme-aware `gradient-text` utility for a vibrant look
              that matches the current theme's brand colors.
            */}
            <h1 className="text-7xl md:text-9xl font-black gradient-text">
                404
            </h1>

            {/*
              Text colors are now semantic, using `--foreground` and `--muted-foreground`
              variables from the theme, ensuring they are always legible.
            */}
            <p className="mt-4 text-2xl font-bold text-foreground">
                {t('errors.404.title')}
            </p>
            <p className="mt-2 max-w-sm text-muted-foreground">
                {t('errors.404.description')}
            </p>

            {/*
              The button now uses the `.btn-primary` component class, ensuring it's
              visually consistent with other primary actions across the application.
            */}
            <Link href="/panel/home" className="mt-8 btn-primary">
                <span>{t('errors.404.ctaButton')}</span>
            </Link>
        </div>
    );
}