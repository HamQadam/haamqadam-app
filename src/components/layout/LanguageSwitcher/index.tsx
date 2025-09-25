/**
 * @file Language Switcher component.
 * @description Provides a custom, accessible, and theme-aware dropdown menu
 * to select the application language, built with Headless UI.
 * @version 3.0.0
 */
"use client";

import { Fragment } from "react";
import { Listbox, Transition } from "@headlessui/react";
import { useAppContext } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import {useTranslator} from "@/lib/useTranslator";

const LanguageSwitcher = () => {
    const { changeLanguage, state, dispatch } = useAppContext();
    const t = useTranslator(state.language)

    const languages = [
        { value: 'fa', label: t('language.persian') },
        { value: 'en', label: t('language.english') },
        { value: 'ar', label: t('language.arabic') },
    ];

    const selectedLanguage = languages.find(lang => lang.value === state.language) || languages[0];

    return (
        <Listbox value={state.language} onChange={(value) => {
            changeLanguage(value as 'fa' | 'en' | 'ar');
            dispatch({ type: 'SET_USER_MENU', payload: false })
        }}>
            <div className="relative w-full px-2 pb-2">
                <Listbox.Button className="relative w-full cursor-pointer rounded-lg bg-muted py-2 pl-3 pr-10 text-start shadow-md focus:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:text-sm">
                    <span className="block truncate text-foreground">{selectedLanguage.label}</span>
                    <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
                        <Icon name="ChevronsUpDown" className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
                    </span>
                </Listbox.Button>
                <Transition
                    as={Fragment}
                    leave="transition ease-in duration-100"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <Listbox.Options className="absolute mt-1 max-h-60 w-full overflow-auto rounded-md bg-muted py-1 text-base shadow-lg ring-1 ring-black/5 focus:outline-none sm:text-sm z-20">
                        {languages.map((lang) => (
                            <Listbox.Option
                                key={lang.value}
                                className={({ active }) =>
                                    `relative cursor-pointer select-none py-2 pl-10 pr-4 ${
                                        active ? 'bg-card text-foreground' : 'text-foreground/80'
                                    }`
                                }
                                value={lang.value}
                            >
                                {({ selected }) => (
                                    <>
                                        <span className={`block truncate ${selected ? 'font-medium' : 'font-normal'}`}>
                                            {lang.label}
                                        </span>
                                        {selected ? (
                                            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-primary">
                                                <Icon name="Check" className="h-5 w-5" aria-hidden="true" />
                                            </span>
                                        ) : null}
                                    </>
                                )}
                            </Listbox.Option>
                        ))}
                    </Listbox.Options>
                </Transition>
            </div>
        </Listbox>
    );
};

export default LanguageSwitcher;