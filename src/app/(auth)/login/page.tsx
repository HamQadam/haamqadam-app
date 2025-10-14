// In file: src/app/(auth)/login/page.tsx
"use client";
import {useCallback, useEffect, useState} from 'react';
import { useAppContext } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import Link from "next/link";
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import AuthCard, { itemVariants } from "../../../components/organisms/cards/AuthCard";
import SocialLogins from "../../../components/organisms/share/SocialLogins";
import {User} from "@/types";
import {useNotifier} from "@/context/NotifierContext";
import {useTranslator} from "@/lib/useTranslator";
import {Call} from "@/lib/apiClient";
import {CompleteTelegramConnectionAPI, LoginAPI} from "@/config/api/authentication";
import {GetMeAPI} from "@/config/api/identity";

const LoginPage = () => {
    const { dispatch, state: {language} } = useAppContext();
    const t = useTranslator(language)
    const notifier = useNotifier();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const router = useRouter();
    const searchParams = useSearchParams();




    // Check for the new connect_token from the URL
    const connectToken = searchParams.get('connect_token');

    const handleSuccessfulLogin = useCallback(async (accessToken: string, user: User) => {
        // 1. Store auth token and update app state
        localStorage.setItem('authToken', accessToken);
        dispatch({ type: 'HYDRATE_STATE', payload: { isAuthenticated: true, authToken: accessToken, user } });
        notifier.show({message: t('auth.loginSuccess'), type: 'success'});

        // 2. Check if a telegram connection needs to be made
        if (connectToken) {
            try {
                await Call(CompleteTelegramConnectionAPI, {body: {tempToken: connectToken}});
                notifier.show({message: t('auth.telegramConnectSuccess'), type: 'success'});
            } catch (error) {
                console.error("Telegram connection failed:", error);
                notifier.show({message: t('auth.errors.telegramConnectFailed'), type: 'error'});
            }
        }

        // 3. Redirect to the main panel
        router.push('/panel/home');
    }, [connectToken, dispatch, notifier, router, t]);

    // Effect for handling OAuth2 redirect token remains the same.
    useEffect(() => {
        const oauthToken = searchParams.get('oauth_token');
        const error = searchParams.get('error');

        if (oauthToken) {
            localStorage.setItem('authToken', oauthToken);
            Call(GetMeAPI)
                .then(userProfile => {
                    dispatch({ type: 'LOGIN_SUCCESS', payload: { user: userProfile.data, token: oauthToken } });
                    notifier.show({message: t('auth.loginSuccess'), type: 'success'});
                    router.replace('/panel/home');
                })
                .catch(err => {
                    console.error("Failed to fetch profile after OAuth login:", err);
                    notifier.show({message: t('auth.networkError'), type: 'error'});
                    router.replace('/login');
                });
        }
        if (error) {
            notifier.show({message: t('auth.errors.oauthFailed'), type: 'error'});
            router.replace('/login');
        }
    }, [searchParams, dispatch, notifier, router, t, handleSuccessfulLogin]);


    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setIsSubmitting(true);
        try {
            const response = await Call(LoginAPI, {body: {email, password}});
            await handleSuccessfulLogin(response.accessToken, response.user);
        } catch (error) {
            console.error("Login failed:", error);
            // apiClient should show an error, but as a fallback:
            notifier.show({message: t('auth.errors.invalidCredentials'), type: 'error'});
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <AuthCard>
            <motion.div variants={itemVariants} className="text-center">
                <Icon name="Footprints" className="mx-auto h-12 w-12 text-primary" />
                <h1 className="text-4xl font-black mt-4 gradient-text">{t('appName')}</h1>
                {connectToken ? (
                    <p className="mt-2 text-muted-foreground">{t('auth.connectTelegramTitle')}</p>
                ) : (
                    <p className="mt-2 text-muted-foreground">{t('auth.loginTitle')}</p>
                )}
            </motion.div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <motion.div variants={itemVariants}>
                    <input name="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="form-input" placeholder={t('auth.emailPlaceholder')} />
                </motion.div>
                <motion.div variants={itemVariants}>
                    <input name="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="form-input" placeholder={t('auth.passwordPlaceholder')} />
                </motion.div>

                <motion.div variants={itemVariants} className="text-start ms-2">
                    <Link href="/forgot-password" className="text-xs font-semibold text-primary hover:underline">
                        {t('auth.forgotPasswordLink')}
                    </Link>
                </motion.div>

                <motion.div variants={itemVariants} className="mt-2">
                    <button type="submit" disabled={isSubmitting} className="btn-special w-full">
                        {isSubmitting ? <Icon name="Loader" className="animate-spin mx-auto" /> : t('auth.loginButton')}
                    </button>
                </motion.div>
            </form>

            <SocialLogins />

            <motion.p variants={itemVariants} className="text-center text-sm text-muted-foreground">
                {t('auth.dontHaveAccount')}{' '}
                <Link href="/register" className="font-semibold hover:underline text-primary transition">
                    {t('auth.registerLink')}
                </Link>
            </motion.p>
        </AuthCard>
    );
}

export default LoginPage;