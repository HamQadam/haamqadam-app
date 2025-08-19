// --- app/(auth)/login/page.tsx ---

"use client";

import { useState, useEffect, ChangeEvent } from 'react';
import { useAppContext } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import Link from "next/link";
import { useRouter, useSearchParams } from 'next/navigation';
import {motion, Variants} from 'framer-motion';
import {User} from "@/types";

// Animation Variants for Framer Motion
const containerVariants: Variants = {
    hidden: { opacity: 0, scale: 0.98 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.5,
            ease: "easeInOut",
            staggerChildren: 0.1,
        }
    }
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const LoginPage = () => {
    const { t, state, toggleTheme, changeLanguage, dispatch, apiClient, notifier } = useAppContext();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const router = useRouter();
    const searchParams = useSearchParams();

    const handleAuthSuccess = (data: { accessToken: string, user: User }) => {
        const { accessToken, user } = data;
        localStorage.setItem('authToken', accessToken);
        dispatch({
            type: 'UPDATE_STATE',
            payload: { isAuthenticated: true, authToken: accessToken, user: user }
        });
        notifier.show(t('auth.loginSuccess'), 'success');
        router.push('/panel/home'); // Redirect to home after login
    };

    useEffect(() => {
        const token = searchParams.get('token');
        if (token) {
            const verifyToken = async () => {
                setIsSubmitting(true);
                try {
                    const response = await apiClient.verifyTelegramLogin({ tempToken: token });
                    handleAuthSuccess(response as { accessToken: string, user: User });
                } catch (error) {
                    console.error("Telegram login failed:", error);
                    router.push('/login');
                } finally {
                    setIsSubmitting(false);
                }
            };
            verifyToken();
        }
    }, [searchParams, apiClient, router, dispatch, notifier, t]);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setIsSubmitting(true);
        try {
            const response = await apiClient.login({ email, password });
            handleAuthSuccess(response as { accessToken: string, user: User });
        } catch (error) {
            console.error("Login failed:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleLanguageChange = (e: ChangeEvent<HTMLSelectElement>) => {
        changeLanguage(e.target.value as 'fa' | 'en' | 'ar');
    };

    if (searchParams.get('token')) {
        return (
            <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-background">
                <Icon name="Loader" className="animate-spin h-12 w-12 text-primary" />
                <p className="mt-4 text-muted-foreground">{t('auth.telegramLoginProcessing')}</p>
            </main>
        );
    }

    return (
        <main className="flex min-h-screen w-full items-center justify-center p-4 relative overflow-hidden bg-background">
            {/* Live Animated Background */}
            <div id="background-wrap">
                <div className="ball ball-1"></div>
                <div className="ball ball-2"></div>
                <div className="ball ball-3"></div>
            </div>

            {/* Top Right Controls */}
            <div className="absolute top-4 right-4 flex items-center gap-2 z-10">
                <motion.button
                    whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                    onClick={toggleTheme}
                    className="p-2 rounded-full text-muted-foreground hover:bg-muted/50 transition-colors"
                    aria-label={t('theme.toggleTheme') as string}
                >
                    <Icon name={state.theme === 'dark' ? 'Sun' : 'Moon'} size={20} />
                </motion.button>
                <select
                    value={state.language}
                    onChange={handleLanguageChange}
                    className="cursor-pointer appearance-none rounded-full bg-muted/50 py-2 px-4 text-sm font-semibold text-muted-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-ring"
                    aria-label={t('language.changeLanguage') as string}
                >
                    <option className="font-bold text-black" value="fa">FA</option>
                    <option className="font-bold text-black" value="en">EN</option>
                    <option className="font-bold text-black" value="ar">AR</option>
                </select>
            </div>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="login-card z-10 flex flex-col gap-6"
            >
                <motion.div variants={itemVariants} className="text-center">
                    <Icon name="SquareKanban" className="mx-auto h-12 w-12 text-primary" />
                    <h1 className="text-4xl font-black mt-4 gradient-text">{t('appName')}</h1>
                    <p className="mt-2 text-muted-foreground">{t('auth.loginTitle')}</p>
                </motion.div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <motion.div variants={itemVariants}>
                        <input
                            name="email" type="email" required value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="form-input" placeholder={t('auth.emailPlaceholder') as string}
                        />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                        <input
                            name="password" type="password" required value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="form-input" placeholder={t('auth.passwordPlaceholder') as string}
                        />
                    </motion.div>
                    <motion.div variants={itemVariants} className="mt-2">
                        <button type="submit" disabled={isSubmitting} className="btn-special w-full">
                            {isSubmitting ? (
                                <Icon name="Loader" className="animate-spin mx-auto" />
                            ) : (
                                t('auth.loginButton')
                            )}
                        </button>
                    </motion.div>
                </form>

                <motion.div variants={itemVariants}>
                    <div className="relative flex items-center">
                        <div className="flex-grow border-t border-border"></div>
                        <span className="flex-shrink mx-4 text-xs text-muted-foreground">{t('auth.orSignInWith')}</span>
                        <div className="flex-grow border-t border-border"></div>
                    </div>
                    <a href={`${process.env.NEXT_PUBLIC_API_URL}/auth/telegram/login`} className="btn-secondary w-full mt-4 flex items-center justify-center gap-2">
                        <Icon name="Send" className="w-5 h-5" />
                        {t('auth.telegramLogin')}
                    </a>
                </motion.div>

                <motion.p variants={itemVariants} className="text-center text-sm text-muted-foreground">
                    {t('auth.dontHaveAccount')}{' '}
                    <Link href="/register" className="font-semibold hover:underline text-primary transition">
                        {t('auth.registerLink')}
                    </Link>
                </motion.p>
            </motion.div>
        </main>
    );
}

export default LoginPage;