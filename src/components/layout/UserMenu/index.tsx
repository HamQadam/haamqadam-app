/**
 * @file User Menu component.
 * Displays user avatar and a dropdown menu with profile actions.
 * @version 2.1.0 (Revised for LTR/RTL positioning)
 */
"use client";

import { useAppContext } from "@/context/AppContext";
import Icon from "../../atoms/Icon";
import { useRef } from "react";
import { useOnClickOutside } from "@/hooks/useOnClickOutside";
import ThemeSwitcher from "../ThemeSwitcher";
import LanguageSwitcher from "../LanguageSwitcher";
import { I18nString } from "@/types";

const UserMenu = () => {
    const { state, dispatch, t, logout } = useAppContext();
    const menuRef = useRef<HTMLDivElement>(null);
    useOnClickOutside(menuRef, () => dispatch({ type: 'SET_USER_MENU', payload: false }));

    if (!state.user) return null;

    return (
        <div className="relative" ref={menuRef}>
            <button
                onClick={() => dispatch({ type: 'SET_USER_MENU', payload: !state.isUserMenuOpen })}
                className="transition-transform duration-200 hover:scale-110"
                aria-label="Open user menu"
            >
                <img
                    src={state.user.profilePictureUrl || `https://ui-avatars.com/api/?name=${state.user.fullName?.en || 'H'}&background=8b5cf6&color=fff&bold=true`}
                    alt="User Avatar"
                    className="w-10 h-10 rounded-full border-2 border-primary"
                />
            </button>

            {state.isUserMenuOpen && (
                <div
                    className="absolute top-full mt-2 w-64 p-2 rounded-xl shadow-2xl bg-bg-secondary border border-border-color animate-scaleIn
                                ltr:right-0 rtl:left-0" // <-- **این خط مشکل را حل می‌کند**
                >
                    <div className="p-2 border-b border-border-color">
                        <p className="font-bold text-text-primary truncate">
                            {state.user.fullName?.[state.language as keyof I18nString]}
                        </p>
                        <p className="text-sm text-text-secondary truncate">{state.user.email}</p>
                    </div>
                    <div className="py-2 space-y-1">
                        <a href="/panel/profile" className="menu-item">
                            <Icon name="User" className="w-4 h-4 me-2"/>{t('profile')}
                        </a>
                        <a href="/panel/settings" className="menu-item">
                            <Icon name="Settings" className="w-4 h-4 me-2"/>{t('settings')}
                        </a>
                    </div>
                    <div className="py-2 space-y-1 border-t border-border-color">
                        <ThemeSwitcher />
                        <LanguageSwitcher />
                    </div>
                    <div className="py-2 border-t border-border-color">
                        <button onClick={() => logout()} className="menu-item text-red-500 w-full">
                            <Icon name="LogOut" className="w-4 h-4 me-2"/>{t('auth.logout')}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default UserMenu;