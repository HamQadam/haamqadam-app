"use client";
import { useState } from 'react';
import { useAppContext } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import Link from "next/link";
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import AuthCard, { itemVariants } from '@/components/organisms/AuthCard';
import SocialLogins from '@/components/organisms/SocialLogins';
import {User} from "@/types";

const RegisterPage = () => {
    const { t, state, apiClient, notifier, dispatch} = useAppContext();
    const router = useRouter();
    const searchParams = useSearchParams();
    const tempToken = searchParams.get('token');

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const [username, setUsername] = useState('');



    const handleAuthSuccess = (data: {accessToken: string, user: User}) => {
        const { accessToken, user } = data;
        localStorage.setItem('authToken', accessToken);
        dispatch({
            type: 'HYDRATE_STATE',
            payload: { isAuthenticated: true, authToken: accessToken, user: user }
        });
        notifier.show(t('loginSuccess'), 'success');
        router.push('/profile');
    };

    // const handleStandardSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    //     event.preventDefault();
    //     setIsLoading(true);
    //     try {
    //         // Backend expects an I18nString object for fullName
    //         const fullNameObj = { [state.language]: fullName };
    //         await apiClient.signup({ fullName: fullNameObj, email, password });
    //         notifier.show(t('registerSuccess'), 'success');
    //         router.push('/login');
    //     } catch (error) {
    //         console.error("Registration failed:", error);
    //     } finally {
    //         setIsLoading(false);
    //     }
    // };
    //
    // const handleTelegramSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    //     event.preventDefault();
    //     if (!tempToken) return;
    //     setIsLoading(true);
    //     try {
    //         const response = await apiClient.completeTelegramRegister({ tempToken, email, username, password });
    //         handleAuthSuccess(response as {accessToken: string, user: User});
    //     } catch (error) {
    //         console.error("Telegram registration completion failed:", error);
    //     } finally {
    //         setIsLoading(false);
    //     }
    // };
    //
    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setIsSubmitting(true);
        // This combines both telegram and standard registration logic
        try {
            if (tempToken) {
                // Telegram completion
                const response = await apiClient.completeTelegramRegister({ tempToken, email, username, password });
                console.log(response);
                handleAuthSuccess(response); // Handle success
            } else {
                // Standard registration
                const fullNameObj = { [state.language]: fullName };
                await apiClient.register({ fullName: fullNameObj, email, password });
                notifier.show(t('auth.registerSuccess'), 'success');
                router.push('/login');
            }
        } catch (error) {
            console.error("Registration failed:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <AuthCard>
            <motion.div variants={itemVariants} className="text-center">
                <Icon name="UserPlus" className="mx-auto h-12 w-12 text-primary" />
                <h1 className="text-3xl font-bold mt-4 text-foreground">
                    {tempToken ? t('auth.telegramRegisterTitle') : t('auth.registerTitle')}
                </h1>
            </motion.div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                {tempToken ? (
                    <>
                        {/* Telegram Fields */}
                        <motion.p variants={itemVariants} className="text-sm text-center text-muted-foreground -mt-4 mb-2">
                            {t('auth.telegramRegisterInfo')}
                        </motion.p>
                        <motion.div variants={itemVariants}><input name="email" type="email" required value={email} onChange={e => setEmail(e.target.value)} className="form-input" placeholder={t('auth.emailPlaceholder')} /></motion.div>
                        <motion.div variants={itemVariants}><input name="username" type="text" required value={username} onChange={e => setUsername(e.target.value)} className="form-input" placeholder={t('auth.usernamePlaceholder')} /></motion.div>
                        <motion.div variants={itemVariants}><input name="password" type="password" required value={password} onChange={e => setPassword(e.target.value)} className="form-input" placeholder={t('auth.passwordPlaceholder')} /></motion.div>
                    </>
                ) : (
                    <>
                        {/* Standard Fields */}
                        <motion.div variants={itemVariants}><input name="fullName" type="text" required value={fullName} onChange={e => setFullName(e.target.value)} className="form-input" placeholder={t('auth.fullNamePlaceholder')} /></motion.div>
                        <motion.div variants={itemVariants}><input name="email" type="email" required value={email} onChange={e => setEmail(e.target.value)} className="form-input" placeholder={t('auth.emailPlaceholder')} /></motion.div>
                        <motion.div variants={itemVariants}><input name="password" type="password" required value={password} onChange={e => setPassword(e.target.value)} className="form-input" placeholder={t('auth.passwordPlaceholder')} /></motion.div>
                    </>
                )}
                <motion.div variants={itemVariants} className="mt-2">
                    <button type="submit" disabled={isSubmitting || true} className="btn-special w-full">
                        {isSubmitting ? <Icon name="Loader" className="animate-spin mx-auto" /> : (tempToken ? t('auth.telegramRegisterButton') : t('auth.registerButton'))}
                    </button>
                </motion.div>
            </form>

            {!tempToken && <SocialLogins />}

            <motion.p variants={itemVariants} className="text-center text-sm text-muted-foreground">
                {t('auth.alreadyHaveAccount')}{' '}
                <Link href="/login" className="font-semibold hover:underline text-primary transition">
                    {t('auth.loginLink')}
                </Link>
            </motion.p>
        </AuthCard>
    );
};

export default RegisterPage;