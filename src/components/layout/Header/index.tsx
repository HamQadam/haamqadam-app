/**
 * @file Defines the main Header component for the portal layout.
 * @version 4.0.0
 * @description Refactored for improved mobile usability with larger touch targets,
 * a visible context switcher, and better element spacing.
 */
"use client";

import { useState, useEffect } from 'react';
import { useAppContext } from "@/context/AppContext";
import ContextSwitcher from "../ContextSwitcher";
import Icon from "../../atoms/Icon";
import UserMenu from "../UserMenu";

const Header = () => {
    const { dispatch } = useAppContext();
    const [hasScrolled, setHasScrolled] = useState(false);

    // Effect for handling the scroll-based shadow
    useEffect(() => {
        const handleScroll = () => {
            setHasScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`
            sticky top-0 z-30 flex items-center justify-between w-full h-20 
            px-4 sm:px-8 border-b bg-header/80 backdrop-blur-lg 
            transition-shadow duration-300
            ${hasScrolled ? 'shadow-lg border-border' : 'border-transparent'}`
        }>
            {/* Left Section: Mobile Menu Trigger & Desktop Context Switcher */}
            <div className="flex items-center gap-4">
                <button
                    type="button"
                    onClick={() => dispatch({ type: 'SET_MOBILE_MENU', payload: true })}
                    aria-label="Open sidebar menu"
                    // UX Improvement: Larger, circular button for an easier touch target
                    className="sm:hidden flex items-center justify-center h-10 w-10 rounded-full hover:bg-muted"
                >
                    <Icon name="Menu" className="w-6 h-6" />
                </button>

                <div className="hidden sm:block">
                    <ContextSwitcher />
                </div>
            </div>

            {/* Center Section: Mobile-only Context Switcher */}
            <div className="sm:hidden">
                <ContextSwitcher />
            </div>

            {/* Right Section: Notifications & User Menu */}
            <div className="flex items-center gap-3 sm:gap-4">
                <button
                    type="button"
                    aria-label="View notifications"
                    // UX Improvement: Larger, circular button and reliable badge positioning
                    className="relative flex items-center justify-center h-10 w-10 rounded-full hover:bg-muted"
                >
                    <Icon name="Bell" className="w-6 h-6" />
                    {/* Notification Badge */}
                    <span className="absolute top-1 right-1 block w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-header" />
                </button>

                <UserMenu />
            </div>
        </header>
    );
}

export default Header;