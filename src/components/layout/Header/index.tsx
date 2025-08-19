/**
 * @file Defines the main Header component for the portal layout.
 * It includes the mobile menu trigger, context switcher, and user-related actions.
 * @version 2.0.0
 */

"use client";

import { useAppContext } from "@/context/AppContext";
import ContextSwitcher from "../ContextSwitcher";
import Icon from "../../atoms/Icon";
import UserMenu from "../UserMenu";

const Header = () => {
    const { dispatch } = useAppContext();

    return (
        <header className="sticky top-0 z-30 flex items-center justify-between w-full h-20 px-4 sm:px-8 border-b bg-header backdrop-blur-sm border-border-color">
            <div className="flex items-center gap-4">
                {/* Mobile Menu Trigger */}
                <button
                    className="sm:hidden text-text-primary"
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
                <button className="p-2 rounded-full text-text-secondary hover:bg-bg-tertiary" aria-label="View notifications">
                    <Icon name="Bell" className="w-6 h-6" />
                </button>

                {/* User Menu */}
                <UserMenu />
            </div>
        </header>
    );
}

export default Header;