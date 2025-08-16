// --- app/(auth)/login/page.tsx ---

"use client";

import { useState, useEffect } from 'react';
import {useAppContext, User} from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import Link from "next/link";
import { useRouter, useSearchParams } from 'next/navigation';

const LoginPage = () => {
    const { t, state, toggleTheme, changeLanguage, dispatch, apiClient, notifier } = useAppContext();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();
    const searchParams = useSearchParams();

    // Handle authentication logic
    const handleAuthSuccess = (data: {accessToken: string, user: User}) => {
        const { accessToken, user } = data;
        localStorage.setItem('authToken', accessToken);
        dispatch({
            type: 'UPDATE_STATE',
            payload: { isAuthenticated: true, authToken: accessToken, user: user }
        });
        notifier.show(t('loginSuccess'), 'success');
        router.push('/dashboard/profile'); // Redirect to profile after login
    };

    // Handle Telegram login via token in URL
    useEffect(() => {
        const token = searchParams.get('token');
        if (token) {
            const verifyToken = async () => {
                setIsLoading(true);
                try {
                    const response = await apiClient.verifyTelegramLogin({ tempToken: token });
                    handleAuthSuccess(response as {accessToken: string, user: User});
                } catch (error) {
                    console.error("Telegram login failed:", error);
                    // Notifier will show the error from the API client
                    router.push('/login'); // Clear token from URL
                } finally {
                    setIsLoading(false);
                }
            };
            verifyToken();
        }
    }, [searchParams, apiClient, router]);

    // Handle standard form submission
    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setIsLoading(true);
        try {
            const response = await apiClient.login({email, password});
            handleAuthSuccess(response as {accessToken: string, user: User});
        } catch (error) {
            console.error("Login failed:", error);
        } finally {
            setIsLoading(false);
        }
    };

    // If processing a token, show a loading indicator
    if (searchParams.get('token')) {
        return (
            <main className="flex min-h-screen flex-col items-center justify-center p-4">
                <Icon name="Loader" className="animate-spin h-12 w-12 text-primary" />
                <p className="mt-4 text-foreground/80">{t('telegramLoginProcessing')}</p>
            </main>
        );
    }

    return (
        <main className="flex min-h-screen flex-col items-center justify-center p-4 relative">
            <div className="absolute top-4 right-4 flex items-center gap-2">
                <button
                    onClick={toggleTheme}
                    className="p-2 rounded-full text-text-secondary hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
                    aria-label="Toggle theme"
                >
                    <Icon name={state.theme === 'dark' ? 'Sun' : 'Moon'} size={24} />
                </button>
                <div className="relative">
                    <select
                        value={state.language}
                        onChange={changeLanguage}
                        className="cursor-pointer appearance-none rounded-full bg-transparent p-2 text-center font-medium text-text-secondary hover:bg-black/10 dark:hover:bg-white/10 transition-colors focus:outline-none"
                        aria-label="Change language"
                    >
                        <option className="font-bold dark:bg-secondary" value="fa">FA</option>
                        <option className="font-bold dark:bg-secondary" value="en">EN</option>
                        <option className="font-bold dark:bg-secondary" value="ar">AR</option>
                    </select>
                    <Icon name="ChevronDown" className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary"/>
                </div>
            </div>

            <div className="login-card">
                <div className="text-center">
                    <Icon name="Rocket" className="mx-auto h-12 w-12 text-primary" />
                    <h1 className="text-4xl font-black mt-4 gradient-text">{t('appName')}</h1>
                    <p className="mt-2 text-foreground/80">{t('loginTitle')}</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <input
                        name="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="form-input"
                        placeholder={t('emailPlaceholder')}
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
                    {t('dontHaveAccount')}{' '}
                    <Link href="/register" className="font-semibold hover:underline text-primary transition">
                        {t('registerLink')}
                    </Link>
                </div>
            </div>
        </main>
    );
}

export default LoginPage;