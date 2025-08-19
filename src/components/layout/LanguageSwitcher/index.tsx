/**
 * @file Language Switcher component.
 * Provides a dropdown menu to select the application language.
 * @version 2.0.0
 */
// src/components/layout/LanguageSwitcher.tsx
"use client";
import { useAppContext } from "@/context/AppContext";
import Icon from "../../atoms/Icon";
import { ChangeEvent } from "react";

const LanguageSwitcher = () => {
    const { changeLanguage, state, t } = useAppContext();

    const handleLangChange = (e: ChangeEvent<HTMLSelectElement>) => {
        changeLanguage(e.target.value as 'fa' | 'en' | 'ar');
    };

    return (
        <div className="relative flex items-center w-full menu-item">
            <Icon name="Languages" className="w-4 h-4 ltr:me-2 rtl:ms-2" />
            <select
                value={state.language}
                onChange={handleLangChange}
                className="w-full bg-transparent appearance-none cursor-pointer focus:outline-none"
                aria-label={t('language.changeLanguage') as string}
            >
                <option value="fa" className="text-black">{t('language.persian')}</option>
                <option value="en" className="text-black">{t('language.english')}</option>
                <option value="ar" className="text-black">{t('language.arabic')}</option>
            </select>
        </div>
    );
};

export default LanguageSwitcher;