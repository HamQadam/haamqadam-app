// --- app/(auth)/register/page.tsx ---

"use client";

import { useState, ChangeEvent } from 'react';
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

const RegisterPage = () => {
    const { t, state, toggleTheme, changeLanguage, dispatch, apiClient, notifier } = useAppContext();
    const router = useRouter();
    const searchParams = useSearchParams();
    const tempToken = searchParams.get('token');

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const [username, setUsername] = useState('');

    const handleAuthSuccess = (data: { accessToken: string, user: User }) => {
        const { accessToken, user } = data;
        localStorage.setItem('authToken', accessToken);
        dispatch({
            type: 'UPDATE_STATE',
            payload: { isAuthenticated: true, authToken: accessToken, user: user }
        });
        notifier.show(t('auth.loginSuccess'), 'success');
        router.push('/panel/home');
    };

    const handleStandardSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setIsSubmitting(true);
        try {
            const fullNameObj = { [state.language]: fullName };
            await apiClient.signup({ fullName: fullNameObj, email, password });
            notifier.show(t('auth.registerSuccess'), 'success');
            router.push('/login');
        } catch (error) {
            console.error("Registration failed:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleTelegramSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!tempToken) return;
        setIsSubmitting(true);
        try {
            const response = await apiClient.completeTelegramRegister({ tempToken, email, username, password });
            handleAuthSuccess(response as { accessToken: string, user: User });
        } catch (error) {
            console.error("Telegram registration completion failed:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleLanguageChange = (e: ChangeEvent<HTMLSelectElement>) => {
        changeLanguage(e.target.value as 'fa' | 'en' | 'ar');
    };

    const renderFormContent = () => {
        if (tempToken) {
            // Telegram Completion Form
            return (
                <form onSubmit={handleTelegramSubmit} className="flex flex-col gap-4">
                    <motion.p variants={itemVariants} className="text-sm text-center text-muted-foreground -mt-4 mb-2">
                        {t('auth.telegramRegisterInfo')}
                    </motion.p>
                    <motion.div variants={itemVariants}>
                        <input name="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="form-input" placeholder={t('auth.emailPlaceholder') as string} />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                        <input name="username" type="text" required value={username} onChange={(e) => setUsername(e.target.value)} className="form-input" placeholder={t('auth.usernamePlaceholder') as string} />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                        <input name="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="form-input" placeholder={t('auth.passwordPlaceholder') as string} />
                    </motion.div>
                    <motion.div variants={itemVariants} className="mt-2">
                        <button type="submit" disabled={isSubmitting} className="btn-special w-full">
                            {isSubmitting ? <Icon name="Loader" className="animate-spin mx-auto" /> : t('auth.telegramRegisterButton')}
                        </button>
                    </motion.div>
                </form>
            );
        } else {
            // Standard Registration Form
            return (
                <form onSubmit={handleStandardSubmit} className="flex flex-col gap-4">
                    <motion.div variants={itemVariants}>
                        <input name="fullName" type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} className="form-input" placeholder={t('auth.fullNamePlaceholder') as string} />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                        <input name="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="form-input" placeholder={t('auth.emailPlaceholder') as string} />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                        <input name="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="form-input" placeholder={t('auth.passwordPlaceholder') as string} />
                    </motion.div>
                    <motion.div variants={itemVariants} className="mt-2">
                        <button type="submit" disabled={isSubmitting} className="btn-special w-full">
                            {isSubmitting ? <Icon name="Loader" className="animate-spin mx-auto" /> : t('auth.registerButton')}
                        </button>
                    </motion.div>
                </form>
            );
        }
    };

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
                    <Icon name="UserPlus" className="mx-auto h-12 w-12 text-primary" />
                    <h1 className="text-3xl font-bold mt-4 text-foreground">
                        {tempToken ? t('auth.telegramRegisterTitle') : t('auth.registerTitle')}
                    </h1>
                </motion.div>

                {renderFormContent()}

                <motion.p variants={itemVariants} className="text-center text-sm text-muted-foreground">
                    {t('auth.alreadyHaveAccount')}{' '}
                    <Link href="/login" className="font-semibold hover:underline text-primary transition">
                        {t('auth.loginLink')}
                    </Link>
                </motion.p>
            </motion.div>
        </main>
    );
};

export default RegisterPage;