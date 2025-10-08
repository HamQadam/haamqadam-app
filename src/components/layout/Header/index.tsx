/**
 * @file Defines the main Header component for the portal layout.
 * @version 5.0.0
 * @description Fully refactored to be theme-aware and accessible. Replaced hardcoded
 * colors with semantic theme tokens and integrated localization for ARIA labels.
 */
"use client";

import { useState, useEffect } from 'react';
import { useAppContext } from "@/context/AppContext";
import ContextSwitcher from "../ContextSwitcher";
import Icon from "../../atoms/Icon";
import UserMenu from "../UserMenu";
import {useTranslator} from "@/lib/useTranslator";
import UserMoodSwitcher from "@/components/organisms/UserMoodSwitcher";

const Header = () => {
    // Now using `t` for localization of aria-labels
    const { dispatch, state: {language} } = useAppContext();
    const t = useTranslator(language)
    const [hasScrolled, setHasScrolled] = useState(false);

    // Effect for handling the scroll-based shadow on the header
    useEffect(() => {
        const handleScroll = () => {
            setHasScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className={`
                sticky top-0 z-30 flex items-center justify-between w-full h-20 
                px-4 sm:px-8 border-b bg-header/80 backdrop-blur-lg 
                transition-shadow duration-300
                ${hasScrolled ? 'shadow-lg border-border' : 'border-transparent'}`
            }
        >
            {/* Left Section: Mobile Menu Trigger & Desktop Context Switcher */}
            <div className="flex items-center gap-4">
                <button
                    type="button"
                    onClick={() => dispatch({ type: 'SET_MOBILE_MENU', payload: true })}
                    aria-label={t('header.openMenu')}
                    className="sm:hidden flex items-center justify-center h-16 w-16 rounded-full hover:bg-muted transition-colors"
                >
                    <Icon name="Menu" className="w-8 h-8" />
                </button>

                <div className="hidden sm:block">
                    <ContextSwitcher />
                </div>
            </div>

            {/* Center Section: Mobile-only Context Switcher for better balance */}
            <div className="sm:hidden">
                <ContextSwitcher />
            </div>

            {/* Right Section: Notifications & User Menu */}
            <div className="flex items-center gap-3 sm:gap-4">
                <div className="start-2 relative ">
                    <UserMoodSwitcher /> {/* 👈 اضافه شد */}
                </div>

                <button
                    type="button"
                    aria-label={t('header.notifications')}
                    className="relative flex items-center justify-center h-10 w-10 rounded-full hover:bg-accent/40 transition-colors"
                >
                    <Icon name="Bell" className="w-6 h-6" />
                    {/* SEMANTIC FIX: Notification badge now uses the 'destructive' color token
                      from the theme, making it fully theme-aware. The border now uses the
                      main background color for a more robust "cutout" effect.
                    */}
                    {(<span className="absolute top-1 right-1 flex h-2.5 w-2.5">
                      <span
                          className="absolute inline-flex h-full w-full animate-ping rounded-full bg-destructive opacity-75"></span>
                      <span
                          className="relative inline-flex rounded-full h-2.5 w-2.5 bg-destructive border-2 border-background"></span>
                    </span>)}
                </button>


                <UserMenu />
            </div>
        </header>
    );
}

export default Header;