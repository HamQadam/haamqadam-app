// In file: src/app/(auth)/register/page.tsx
"use client";
import { useState } from 'react';
import { useAppContext } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import Link from "next/link";
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import AuthCard, { itemVariants } from '../../../components/organisms/cards/AuthCard';
import SocialLogins from '../../../components/organisms/share/SocialLogins';
import {useTranslator} from "@/lib/useTranslator";
import {useNotifier} from "@/context/NotifierContext";
import {Call} from "@/lib/apiClient";
import {RegisterAPI} from "@/config/api/authentication";

const RegisterPage = () => {
    const { state } = useAppContext();
    const t = useTranslator(state.language)
    const notifier = useNotifier()

    const router = useRouter();

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [fullName, setFullName] = useState('');

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setIsSubmitting(true);
        try {
            const fullNameObj = { [state.language]: fullName };
            await Call(RegisterAPI, {body: { fullName: fullNameObj, email, password }});
            notifier.show({message: t('auth.registerSuccess'), type: 'success'});
            // Redirect to login page after successful registration
            // The user will then login and the connection flow will be handled there.
            router.push('/login');
        } catch (error) {
            console.log("Registration failed:", error);
            // The apiClient should ideally show a notifier on error.
            // If not, you can add one here:
            notifier.show({message: JSON.parse(error.message)?.error?.message, type: 'error'});
            // notifier.show(t('auth.errors.registrationFailed'), 'error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <AuthCard>
            <motion.div variants={itemVariants} className="text-center">
                <Icon name="UserPlus" className="mx-auto h-12 w-12 text-primary" />
                <h1 className="text-3xl font-bold mt-4 text-foreground">
                    {t('auth.registerTitle')}
                </h1>
            </motion.div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <motion.div variants={itemVariants}><input name="fullName" type="text" required value={fullName} onChange={e => setFullName(e.target.value)} className="form-input" placeholder={t('auth.fullNamePlaceholder')} /></motion.div>
                <motion.div variants={itemVariants}><input name="email" type="email" required value={email} onChange={e => setEmail(e.target.value)} className="form-input" placeholder={t('auth.emailPlaceholder')} /></motion.div>
                <motion.div variants={itemVariants}><input name="password" type="password" required value={password} onChange={e => setPassword(e.target.value)} className="form-input" placeholder={t('auth.passwordPlaceholder')} /></motion.div>

                <motion.div variants={itemVariants} className="mt-2">
                    <button type="submit" disabled={isSubmitting} className="btn-special w-full">
                        {isSubmitting ? <Icon name="Loader" className="animate-spin mx-auto" /> : t('auth.registerButton')}
                    </button>
                </motion.div>
            </form>

            <SocialLogins />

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