"use client";
import { useState } from 'react';
import { useAppContext } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import Link from "next/link";
import { motion } from 'framer-motion';
import AuthCard, { itemVariants } from '../../../components/organisms/cards/AuthCard';
import {useTranslator} from "@/lib/useTranslator";
import {Call} from "@/lib/apiClient";
import {ForgotPasswordAPI} from "@/config/api/authentication";

const ForgotPasswordPage = () => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language)

    const [email, setEmail] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setIsSubmitting(true);
        try {
            await Call(ForgotPasswordAPI, {body: {email}} );
            setIsSubmitted(true);
            // The success message is shown even if the email doesn't exist for security reasons
        } catch (error) {
            console.error("Forgot password request failed:", error);
            // Notifier already shows the error from apiClient
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isSubmitted) {
        return (
            <AuthCard>
                <motion.div variants={itemVariants} className="text-center p-4">
                    <Icon name="MailCheck" className="mx-auto h-12 w-12 text-success" />
                    <h1 className="text-2xl font-bold mt-4 text-foreground">{t('auth.emailSentTitle')}</h1>
                    <p className="mt-2 text-muted-foreground">{t('auth.emailSentDescription')}</p>
                    <Link href="/login" className="font-semibold hover:underline text-primary transition mt-6 block">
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
                <h1 className="text-3xl font-bold mt-4 text-foreground">{t('auth.forgotPassword')}</h1>
                <p className="mt-2 text-muted-foreground">{t('auth.forgotPasswordInstruction')}</p>
            </motion.div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <motion.div variants={itemVariants}>
                    <input name="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="form-input" placeholder={t('auth.emailPlaceholder')} />
                </motion.div>
                <motion.div variants={itemVariants} className="mt-2">
                    <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
                        {isSubmitting ? <Icon name="Loader" className="animate-spin mx-auto" /> : t('auth.sendResetLink')}
                    </button>
                </motion.div>
            </form>

            <motion.p variants={itemVariants} className="text-center text-sm text-muted-foreground">
                {t('auth.rememberedPassword')}{' '}
                <Link href="/login" className="font-semibold hover:underline text-primary transition">
                    {t('auth.backToLogin')}
                </Link>
            </motion.p>
        </AuthCard>
    );
};

export default ForgotPasswordPage;