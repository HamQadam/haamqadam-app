"use client";

import {useAppContext} from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";

const LoginPage = () => {
    const {t, toggleTheme, changeLanguage, state} = useAppContext();

    return (
        <main className="flex min-h-screen flex-col items-center justify-center p-24">
            <h1 className="text-6xl font-black gradient-text">
                {t('appName')}
            </h1>
            <p className="mt-4 text-lg text-text-secondary">
                {t('appDescription')}
            </p>

            <div className="flex">
                <button onClick={toggleTheme}
                        className="p-2 rounded-full text-slate-500 hover:bg-slate-200 dark:text-slate-400 dark:hover:bg-slate-800">
                    <Icon name={state.theme === 'light' ? 'Moon' : 'Sun'} className="w-6 h-6"/>
                </button>

                <div className="relative">
                    <select
                        dir={'ltr'}
                        value={state.language}
                        onChange={changeLanguage}
                        className="mt-2 w-16 cursor-pointer appearance-none rounded-full bg-transparent p-2 text-center font-bold text-slate-500 hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 dark:text-slate-400 dark:hover:bg-slate-800"
                    >
                        <option className="font-bold dark:bg-slate-800" value="fa">FA</option>
                        <option className="font-bold dark:bg-slate-800" value="en">EN</option>
                        <option className="font-bold dark:bg-slate-800" value="ar">AR</option>
                    </select>
                    <Icon name="ChevronDown"
                          className="pointer-events-none absolute mt-1 right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"/>
                </div>
            </div>
        </main>
    );
}

export default LoginPage;