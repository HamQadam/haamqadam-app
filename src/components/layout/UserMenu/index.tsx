/**
 * @file User Menu component.
 * @version 3.2.0 (Corrected type imports for Variants and Icon)
 */
 "use client";

import { useAppContext } from "@/context/AppContext";
import Icon from "../../atoms/Icon";
import {useRef, useState} from "react";
import { useOnClickOutside } from "@/hooks/useOnClickOutside";
import LanguageSwitcher from "../LanguageSwitcher";
import { I18nString } from "@/types";
import { motion, AnimatePresence, Variants } from 'framer-motion'; // <-- CORRECTED IMPORT
import Link from "next/link";
import ThemeSwitcher from "@/components/organisms/theme/ThemeSwitcher";
import {useTranslator} from "@/lib/useTranslator";

const dropdownVariants: Variants = {
    hidden: { opacity: 0, scale: 0.95, y: -10 },
    visible: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: {
            duration: 0.2,
            ease: 'easeOut',
            staggerChildren: 0.05,
        }
    }
};

const itemVariants: Variants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 },
};

const UserMenu = () => {
    const { state, dispatch, logout } = useAppContext();
    const t = useTranslator(state.language)
    const menuRef = useRef<HTMLDivElement>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    useOnClickOutside(menuRef, () => {
        if (!isModalOpen) {
            dispatch({ type: 'SET_USER_MENU', payload: false })
        }
    });


    if (!state.user) return null;

    const menuItems = [
        { href: "/panel/profile", icon: "User", labelKey: "profile" },
        { href: "/panel/settings", icon: "Settings", labelKey: "settings" }
    ];

    return (
        <div className="relative" ref={menuRef}>
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => dispatch({ type: 'SET_USER_MENU', payload: !state.isUserMenuOpen })}
                aria-label="Open user menu"
            >
                <img
                    src={state.user.profilePictureUrl || `https://ui-avatars.com/api/?name=${state.user.fullName?.en || 'H'}&background=8b5cf6&color=fff&bold=true`}
                    alt="User Avatar"
                    className="w-10 h-10 rounded-full border-2 border-primary ring-2 ring-primary/50"
                />
            </motion.button>

            <AnimatePresence>
                {state.isUserMenuOpen && (
                    <motion.div
                        variants={dropdownVariants}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        className="absolute top-full mt-3 w-64 p-2 rounded-xl shadow-2xl bg-card border border-border origin-top-right ltr:right-0 rtl:left-0"
                    >
                        {/* User Info Section */}
                        <motion.div variants={itemVariants} className="p-2 border-b border-border ltr:text-left rtl:text-right">
                            <p className="font-bold text-foreground truncate">
                                {state.user.fullName?.[state.language as keyof I18nString]}
                            </p>
                            <p className="text-sm text-muted-foreground truncate">{state.user.email}</p>
                        </motion.div>

                        {/* Navigation Links */}
                        <div className="py-2 space-y-1">
                            {menuItems.map(item => (
                                <motion.div variants={itemVariants} key={item.href}>
                                    <Link href={item.href} className="menu-item">
                                        <Icon name={item.icon as never} className="w-4 h-4 mx-2"/>
                                        {t(item.labelKey)}
                                    </Link>
                                </motion.div>
                            ))}
                        </div>

                        {/* Settings */}
                        <div className="py-2 space-y-1 border-t border-border">
                            <motion.div variants={itemVariants}><ThemeSwitcher onModalChange={setIsModalOpen} /></motion.div>
                            <motion.div variants={itemVariants}><LanguageSwitcher /></motion.div>
                        </div>

                        {/* Logout */}
                        <div className="py-2 border-t border-border">
                            <motion.div variants={itemVariants}>
                                <button onClick={() => logout()} className="menu-item text-destructive w-full">
                                    <Icon name="LogOut" className="w-4 h-4 mx-2"/>
                                    {t('auth.logout')}
                                </button>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default UserMenu;