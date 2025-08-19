// src/components/layout/ThemeSwitcher.tsx
"use client";
import { useAppContext } from "@/context/AppContext";
import Icon from "../../atoms/Icon";

const ThemeSwitcher = () => {
    const { state, toggleTheme, t } = useAppContext();
    const isDark = state.theme === 'dark';

    return (
        <button
            onClick={toggleTheme}
            className="flex items-center w-full menu-item"
            aria-label={t('theme.toggleTheme') as string}
        >
            <Icon name={isDark ? 'Sun' : 'Moon'} className="w-4 h-4 ltr:me-2 rtl:ms-2" />
            <span>{isDark ? t('theme.lightMode') : t('theme.darkMode')}</span>
        </button>
    );
};

export default ThemeSwitcher;