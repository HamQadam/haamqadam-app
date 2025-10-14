/**
 * @file app/(auth)/join/page.tsx
 * @version 2.0.0
 * @description A public, theme-aware, and localized form for users to apply for
 * membership in a project or team, following the unified auth architecture.
 */

"use client";

import { useState } from 'react';
import { useAppContext } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import Link from "next/link";
import { motion } from 'framer-motion';
import AuthCard, { itemVariants } from '../../../components/organisms/cards/AuthCard';
import {SubmitHandler, useForm} from "react-hook-form";
import {useTranslator} from "@/lib/useTranslator";
import {useNotifier} from "@/context/NotifierContext";

type Inputs = {
    name: string;
    contact: string;
    skills?: string;
    message?: string;
};

const JoinPage = () => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language);
    const notifier = useNotifier();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { register, handleSubmit} = useForm<Inputs>();
    const [isSuccess, setIsSuccess] = useState(false);

    const onSubmit: SubmitHandler<Inputs> = async (data) => {
        setIsSubmitting(true);
        try {
            // await Call(SubmitFormAPI, { formKey: "join", formData: data });
            console.log(data)
            setIsSuccess(true);
        } catch (error: any) {
            console.log(error);
            notifier.show({message: "Failed to submit form.", type: "error"});
        } finally {
            setIsSubmitting(false);
        }
    };


    if (isSuccess) {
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

            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
                <motion.div variants={itemVariants}>
                    <input name="name" {...register("name", { required: true })} className="form-input" placeholder={t('joinPage.fullName')} />
                </motion.div>
                <motion.div variants={itemVariants}>
                    <input name="contact" {...register("contact", { required: true })} className="form-input" placeholder={t('joinPage.contactInfo')} />
                </motion.div>
                <motion.div variants={itemVariants}>
                    <input name="skills" {...register("skills")} className="form-input" placeholder={t('joinPage.skillsPlaceholder')} />
                </motion.div>
                <motion.div variants={itemVariants}>
                    <textarea name="message" {...register("message")} className="form-input h-24 resize-none" placeholder={t('joinPage.yourMessage')}></textarea>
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