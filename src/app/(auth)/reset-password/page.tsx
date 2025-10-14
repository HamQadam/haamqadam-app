/**
 * @file app/(auth)/reset-password/page.tsx
 * @version 2.0.0
 * @description A theme-aware and localized page for users to set a new password
 * using a token from their email. It follows the unified auth component architecture.
 */

"use client";

import { useState, useEffect, FormEvent } from 'react';
import { useAppContext } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import Link from "next/link";
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import AuthCard, { itemVariants } from '../../../components/organisms/cards/AuthCard';
import {useTranslator} from "@/lib/useTranslator";
import {useNotifier} from "@/context/NotifierContext";
import {Call} from "@/lib/apiClient";
import {ResetPasswordAPI} from "@/config/api/authentication";

const ResetPasswordPage = () => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language);
    const notifier = useNotifier();
    const searchParams = useSearchParams();

    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [token, setToken] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const urlToken = searchParams.get('token');
        if (urlToken) {
            setToken(urlToken);
        } else {
            setError(t('auth.errors.noResetToken'));
        }
    }, [searchParams, t]);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (password !== confirmPassword) {
            setError(t('auth.errors.passwordsDoNotMatch'));
            return;
        }
        if (!token) {
            setError(t('auth.errors.invalidResetToken'));
            return;
        }

        setError('');
        setIsSubmitting(true);

        try {
            await Call(ResetPasswordAPI, {body: { token, password }});
            setIsSuccess(true);
            notifier.show({message: t('auth.resetPasswordSuccess'), type: 'success'});
        } catch (apiError: any) {
            // The notifier will automatically show the error from apiClient,
            // but we can also set a local error state if needed.
            setError(apiError.message || t('auth.errors.genericResetError'));
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isSuccess) {
        return (
            <AuthCard>
                <motion.div variants={itemVariants} className="text-center p-4">
                    <Icon name="CircleCheck" className="mx-auto h-12 w-12 text-success" />
                    <h1 className="text-2xl font-bold mt-4 text-foreground">{t('auth.resetPasswordSuccessTitle')}</h1>
                    <p className="mt-2 text-muted-foreground">{t('auth.resetPasswordSuccessDesc')}</p>
                    <Link href="/login" className="btn-primary mt-6 inline-block">
                        {t('auth.backToLogin')}
                    </Link>
                </motion.div>
            </AuthCard>
        );
    }

    return (
        <AuthCard>
            <motion.div variants={itemVariants} className="text-center">
                <Icon name="KeyRound" className="mx-auto h-12 w-12 text-primary" />
                <h1 className="text-3xl font-bold mt-4 text-foreground">{t('auth.resetPassword')}</h1>
                <p className="mt-2 text-muted-foreground">{t('auth.resetPasswordInstruction')}</p>
            </motion.div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <motion.div variants={itemVariants}>
                    <input
                        name="password" type="password" required value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="form-input" placeholder={t('auth.newPasswordPlaceholder')}
                    />
                </motion.div>
                <motion.div variants={itemVariants}>
                    <input
                        name="confirmPassword" type="password" required value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="form-input" placeholder={t('auth.confirmPasswordPlaceholder')}
                    />
                </motion.div>

                {error && (
                    <motion.p variants={itemVariants} className="text-sm text-destructive text-center">
                        {error}
                    </motion.p>
                )}

                <motion.div variants={itemVariants} className="mt-2">
                    <button type="submit" disabled={isSubmitting || !token} className="btn-primary w-full">
                        {isSubmitting ? <Icon name="Loader" className="animate-spin mx-auto" /> : t('auth.resetPasswordButton')}
                    </button>
                </motion.div>
            </form>
        </AuthCard>
    );
};

export default ResetPasswordPage;