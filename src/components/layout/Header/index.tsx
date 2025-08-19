/**
 * @file Defines the main Header component for the portal layout.
 * @version 3.0.0 (Added scroll-based shadow for better depth perception)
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

    useEffect(() => {
        const handleScroll = () => {
            setHasScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`sticky top-0 z-30 flex items-center justify-between w-full h-20 px-4 sm:px-8 border-b bg-header/80 backdrop-blur-lg transition-shadow duration-300
            ${hasScrolled ? 'shadow-lg border-border' : 'border-transparent'}`
        }>
            <div className="flex items-center gap-4">
                {/* Mobile Menu Trigger */}
                <button
                    className="sm:hidden btn btn-ghost btn-icon"
                    onClick={() => dispatch({ type: 'SET_MOBILE_MENU', payload: true })}
                    aria-label="Open sidebar menu"
                >
                    <Icon name="Menu" className="w-6 h-6" />
                </button>

                {/* Desktop Context Switcher */}
                <div className="hidden sm:block">
                    <ContextSwitcher />
                </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
                {/* Notifications Button */}
                <button className="btn btn-ghost btn-icon" aria-label="View notifications">
                    <Icon name="Bell" className="w-6 h-6" />
                    {/* Optional: Add a notification dot */}
                     <span className="absolute top-2 ltr:right-2rem rtl:left-2rem block w-2 h-2 bg-red-500 rounded-full"></span>
                </button>

                {/* User Menu */}
                <UserMenu />
            </div>
        </header>
    );
}

export default Header;