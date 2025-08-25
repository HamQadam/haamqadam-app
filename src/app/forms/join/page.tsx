/**
 * @file app/(auth)/join/page.tsx
 * @version 2.0.0
 * @description A public, theme-aware, and localized form for users to apply for
 * membership in a project or team, following the unified auth architecture.
 */

"use client";

import { useState, FormEvent } from 'react';
import { useAppContext } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import Link from "next/link";
import { motion } from 'framer-motion';
import AuthCard, { itemVariants } from '@/components/organisms/AuthCard';

const JoinPage = () => {
    const { t, apiClient } = useAppContext();
    const [formData, setFormData] = useState({ name: '', contact: '', skills: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setIsSubmitting(true);
        try {
            // In a real app, you'd get the target project/team ID from URL params.
            await apiClient.createMembershipRequest({
                ...formData,
                targetEntityType: 'PROJECT',
                targetEntityId: 'default-project-id' // Placeholder
            });
            setIsSubmitted(true);
        } catch (error) {
            console.error("Join request failed:", error);
            // The notifier from apiClient should handle showing the error to the user.
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isSubmitted) {
        return (
            <AuthCard>
                <motion.div variants={itemVariants} className="text-center p-4">
                    <Icon name="CircleCheck" className="mx-auto h-12 w-12 text-success" />
                    <h1 className="text-2xl font-bold mt-4 text-foreground">{t('auth.joinSuccessTitle')}</h1>
                    <p className="mt-2 text-muted-foreground">{t('auth.joinSuccessDescription')}</p>
                    <Link href="/public" className="font-semibold hover:underline text-primary transition mt-6 block">
                        {t('auth.backToHome')}
                    </Link>
                </motion.div>
            </AuthCard>
        );
    }

    return (
        <AuthCard>
            <motion.div variants={itemVariants} className="text-center">
                <Icon name="UserPlus" className="mx-auto h-12 w-12 text-primary" />
                <h1 className="text-3xl font-bold mt-4 text-foreground">{t('joinPage.formTitle')}</h1>
            </motion.div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <motion.div variants={itemVariants}>
                    <input name="name" required onChange={handleInputChange} className="form-input" placeholder={t('joinPage.fullName')} />
                </motion.div>
                <motion.div variants={itemVariants}>
                    <input name="contact" required onChange={handleInputChange} className="form-input" placeholder={t('joinPage.contactInfo')} />
                </motion.div>
                <motion.div variants={itemVariants}>
                    <input name="skills" required onChange={handleInputChange} className="form-input" placeholder={t('joinPage.skillsPlaceholder')} />
                </motion.div>
                <motion.div variants={itemVariants}>
                    <textarea name="message" onChange={handleInputChange} className="form-input h-24 resize-none" placeholder={t('joinPage.yourMessage')}></textarea>
                </motion.div>
                <motion.div variants={itemVariants} className="mt-2">
                    <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
                        {isSubmitting ? <Icon name="Loader" className="animate-spin mx-auto" /> : t('joinPage.submitRequest')}
                    </button>
                </motion.div>
            </form>
        </AuthCard>
    );
};

export default JoinPage;