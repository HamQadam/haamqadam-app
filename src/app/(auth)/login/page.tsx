"use client";
import {useEffect, useState} from 'react';
import { useAppContext } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import Link from "next/link";
import {useRouter, useSearchParams} from 'next/navigation';
import { motion } from 'framer-motion';
import AuthCard, {itemVariants} from "@/components/organisms/AuthCard";
import SocialLogins from "@/components/organisms/SocialLogins";

const LoginPage = () => {
    const { t, dispatch, apiClient, notifier } = useAppContext();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const router = useRouter();
    const searchParams = useSearchParams();
    const tempToken = searchParams.get('token');

    // This effect handles the token from the OAuth2 redirect
    useEffect(() => {
        const oauthToken = searchParams.get('oauth_token');
        const error = searchParams.get('error');

        if (oauthToken) {
            // Store the token immediately
            localStorage.setItem('authToken', oauthToken);

            // Fetch user profile using the new token to complete the login
            apiClient.getMe()
                .then(userProfile => {
                    dispatch({ type: 'LOGIN_SUCCESS', payload: { user: userProfile.data, token: oauthToken } });
                    notifier.show(t('auth.loginSuccess'), 'success');
                    // Use router.replace to clear the token from the URL
                    router.replace('/panel/home');
                })
                .catch(err => {
                    console.error("Failed to fetch profile after OAuth login:", err);
                    notifier.show(t('auth.networkError'), 'error');
                    router.replace('/login'); // Clear URL params on failure
                });
        }

        if (error) {
            notifier.show(t('auth.errors.oauthFailed', { default: 'Authentication failed. Please try again.' }), 'error');
            router.replace('/login'); // Clear URL params
        }
    }, [searchParams, apiClient, dispatch, notifier, router, t]);


    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setIsSubmitting(true);
        try {
            if (tempToken) {
                // Telegram completion
                const response = await apiClient.verifyTelegramLogin({ tempToken, email, password });
                console.log(response);
                // handleAuthSuccess(response); // Handle success
            } else {
                const response = await apiClient.login({email, password});
                const {accessToken, user} = response;
                localStorage.setItem('authToken', accessToken);
                dispatch({type: 'HYDRATE_STATE', payload: {isAuthenticated: true, authToken: accessToken, user}});
                notifier.show(t('auth.loginSuccess'), 'success');
                router.push('/panel/home');
            }
        } catch (error) {
            console.error("Login failed:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <AuthCard>
            <motion.div variants={itemVariants} className="text-center">
                <Icon name="Footprints" className="mx-auto h-12 w-12 text-primary" />
                <h1 className="text-4xl font-black mt-4 gradient-text">{t('appName')}</h1>
                <p className="mt-2 text-muted-foreground">{t('auth.loginTitle')}</p>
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
                    <button type="submit" disabled={isSubmitting || true} className="btn-special w-full">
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