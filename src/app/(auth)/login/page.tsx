"use client";

import { useState } from 'react';
import { useAppContext } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import Link from "next/link";
import { useRouter } from 'next/navigation';

const LoginPage = () => {
    const { t, state, toggleTheme, changeLanguage, dispatch } = useAppContext();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setIsLoading(true);

        // --- شبیه‌سازی فرآیند لاگین برای تست ---
        console.log("Attempting to log in with:", { username, password });

        setTimeout(() => {
            localStorage.setItem('authToken', 'mock_token_for_dev');
            dispatch({
                type: 'UPDATE_STATE',
                payload: { isAuthenticated: true, authToken: 'mock_token_for_dev' }
            });
            setIsLoading(false);
            router.push('/dashboard');
        }, 2000);
        // --- پایان بخش شبیه‌سازی ---
    };

    return (
        <main className="flex min-h-screen flex-col items-center justify-center p-4 relative">

            {/* --- دکمه‌ها به جای صحیح خود بازگردانده شدند --- */}
            <div className="absolute top-4 right-4 flex items-center gap-2">
                <button
                    onClick={toggleTheme}
                    className="p-2 rounded-full text-text-secondary hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
                >
                    <Icon name={state.theme === 'dark' ? 'Sun' : 'Moon'} size={24} />
                </button>

                <div className="relative">
                    <select
                        value={state.language}
                        onChange={changeLanguage}
                        className="cursor-pointer appearance-none rounded-full bg-transparent p-2 text-center font-medium text-text-secondary hover:bg-black/10 dark:hover:bg-white/10 transition-colors focus:outline-none"
                    >
                        <option className="font-bold dark:bg-secondary" value="fa">FA</option>
                        <option className="font-bold dark:bg-secondary" value="en">EN</option>
                        <option className="font-bold dark:bg-secondary" value="ar">AR</option>
                    </select>
                    <Icon name="ChevronDown" className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary"/>
                </div>
            </div>
            {/* --- پایان بخش دکمه‌ها --- */}

            <div className="login-card">
                <div className="text-center">
                    <Icon name="Rocket" className="mx-auto h-12 w-12 text-primary" />
                    <h1 className="text-4xl font-black mt-4 gradient-text">{t('appName')}</h1>
                    <p className="mt-2 text-foreground/80">{t('appDescription')}</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <input
                        name="username"
                        type="text"
                        required
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="form-input"
                        placeholder={t('usernamePlaceholder')}
                    />
                    <input
                        name="password"
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="form-input"
                        placeholder={t('passwordPlaceholder')}
                    />
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="primary-button w-full"
                    >
                        {isLoading ? (
                            <Icon name="Loader" className="animate-spin mx-auto" />
                        ) : (
                            t('loginButton')
                        )}
                    </button>
                </form>

                <div className="text-center text-sm text-text-secondary">
                    <Link href="/" className="hover:underline hover:text-primary transition">
                        {t('backToMainPage')}
                    </Link>
                </div>
            </div>
        </main>
    );
}

export default LoginPage;