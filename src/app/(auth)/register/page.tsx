// --- app/(auth)/register/page.tsx ---

"use client";

import { useState } from 'react';
import {useAppContext, User} from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import Link from "next/link";
import { useRouter, useSearchParams } from 'next/navigation';

const RegisterPage = () => {
    const { t, apiClient, notifier, dispatch, state } = useAppContext();
    const router = useRouter();
    const searchParams = useSearchParams();
    const tempToken = searchParams.get('token');

    // Common state
    const [isLoading, setIsLoading] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    // State for standard registration
    const [fullName, setFullName] = useState('');

    // State for Telegram registration
    const [username, setUsername] = useState('');

    const handleAuthSuccess = (data: {accessToken: string, user: User}) => {
        const { accessToken, user } = data;
        localStorage.setItem('authToken', accessToken);
        dispatch({
            type: 'UPDATE_STATE',
            payload: { isAuthenticated: true, authToken: accessToken, user: user }
        });
        notifier.show(t('loginSuccess'), 'success');
        router.push('/panel/profile');
    };

    const handleStandardSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setIsLoading(true);
        try {
            // Backend expects an I18nString object for fullName
            const fullNameObj = { [state.language]: fullName };
            await apiClient.signup({ fullName: fullNameObj, email, password });
            notifier.show(t('registerSuccess'), 'success');
            router.push('/login');
        } catch (error) {
            console.error("Registration failed:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleTelegramSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!tempToken) return;
        setIsLoading(true);
        try {
            const response = await apiClient.completeTelegramRegister({ tempToken, email, username, password });
            handleAuthSuccess(response as {accessToken: string, user: User});
        } catch (error) {
            console.error("Telegram registration completion failed:", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <main className="flex min-h-screen flex-col items-center justify-center p-4">
            <div className="login-card">
                <div className="text-center">
                    <Icon name="UserPlus" className="mx-auto h-12 w-12 text-primary" />
                    <h1 className="text-3xl font-bold mt-4 text-foreground">
                        {tempToken ? t('telegramRegisterTitle') : t('registerTitle')}
                    </h1>
                </div>

                {/* DYNAMIC FORM BASED ON PRESENCE OF TELEGRAM TOKEN */}
                {tempToken ? (
                    // Telegram Completion Form
                    <form onSubmit={handleTelegramSubmit} className="space-y-6">
                        <input name="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="form-input" placeholder={t('emailPlaceholder')} />
                        <input name="username" type="text" required value={username} onChange={(e) => setUsername(e.target.value)} className="form-input" placeholder={t('usernamePlaceholder')} />
                        <input name="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="form-input" placeholder={t('passwordPlaceholder')} />
                        <button type="submit" disabled={isLoading} className="primary-button w-full">
                            {isLoading ? <Icon name="Loader" className="animate-spin mx-auto" /> : t('telegramRegisterButton')}
                        </button>
                    </form>
                ) : (
                    // Standard Registration Form
                    <form onSubmit={handleStandardSubmit} className="space-y-6">
                        <input name="fullName" type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} className="form-input" placeholder={t('fullNamePlaceholder')} />
                        <input name="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="form-input" placeholder={t('emailPlaceholder')} />
                        <input name="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="form-input" placeholder={t('passwordPlaceholder')} />
                        <button type="submit" disabled={isLoading} className="primary-button w-full">
                            {isLoading ? <Icon name="Loader" className="animate-spin mx-auto" /> : t('registerButton')}
                        </button>
                    </form>
                )}

                <div className="text-center text-sm text-text-secondary">
                    {t('alreadyHaveAccount')}{' '}
                    <Link href="/login" className="font-semibold hover:underline text-primary transition">
                        {t('loginLink')}
                    </Link>
                </div>
            </div>
        </main>
    );
};

export default RegisterPage;