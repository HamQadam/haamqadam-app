// src/components/layout/ThemeSwitcher.tsx
"use client";
import { useAppContext } from "@/context/AppContext";
import Icon from "../../atoms/Icon";

const ThemeSwitcher = () => {
    const { state, toggleTheme } = useAppContext();
    return (
        <button
            onClick={toggleTheme}
            className="flex items-center w-full menu-item"
        >
            <Icon name={state.theme === 'dark' ? 'Sun' : 'Moon'} className="w-4 h-4 me-2" />
            <span>{state.theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
        </button>
    );
};

export default ThemeSwitcher;