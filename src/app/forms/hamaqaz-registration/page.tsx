"use client";

import { useAppContext } from "@/context/AppContext";
import { useForm, SubmitHandler } from "react-hook-form";
import { motion } from "framer-motion";
import Icon from "@/components/atoms/Icon";
import { useState } from "react";
import Link from "next/link";
import CountdownTimer from "@/components/molecules/CountdownTimer";
import {useTranslator} from "@/lib/useTranslator";
import {useNotifier} from "@/context/NotifierContext"; // Import the timer

type Inputs = {
    fullName: string;
    email: string;
    phoneNumber: string;
};

const HamaqazRegistrationPage = () => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language);
    const notifier = useNotifier();
    const { register, handleSubmit, formState: { errors } } = useForm<Inputs>();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    // فرض میکنیم ثبت نام از ۲۰ شهریور ۱۴۰۴ شروع می شود
    // 11 September 2025
    const registrationStartDate = new Date("2025-09-11T09:00:00");
    const [isRegistrationOpen, setIsRegistrationOpen] = useState(new Date() >= registrationStartDate);

    const onSubmit: SubmitHandler<Inputs> = async (data) => {
        setIsSubmitting(true);
        try {
            console.log(data)
            // await apiClient.submitForm({ formKey: "hamaqaz-registration", formData: data });
            setIsSuccess(true);
        } catch (error) {
            console.log(error);
            notifier.show({message: "Failed to submit form.", type: "error"});
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isSuccess) {
        return (
            <div className="text-center">
                <Icon name="CircleCheck" className="mx-auto h-16 w-16 text-success" />
                <h1 className="text-2xl font-bold mt-4">{t('forms.submitSuccess')}</h1>
                <Link href="/ham-aghaz" className="text-primary hover:underline mt-4 inline-block">
                    {t('forms.back_to_course_page')}
                </Link>
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-lg bg-card p-8 rounded-2xl shadow-lg border border-border"
        >
            <div className="text-center mb-6">
                <h1 className="text-2xl font-bold">{t('forms.registration_title')}</h1>
                <p className="text-muted-foreground mt-2">{t('forms.registration_desc')}</p>
                <Link href="/ham-aghaz" className="text-sm text-primary hover:underline mt-2 inline-block">
                    {t('forms.what_is_ham_aghaz')}
                </Link>
            </div>

            {!isRegistrationOpen ? (
                <div className="text-center py-6">
                    <h2 className="text-xl font-semibold text-foreground mb-4">{t('forms.registration_not_started_title')}</h2>
                    <p className="text-muted-foreground mb-6">{t('forms.registration_not_started_desc')}</p>
                    <CountdownTimer
                        targetDate={registrationStartDate.toISOString()}
                        onComplete={() => setIsRegistrationOpen(true)}
                    />
                </div>
            ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    {/* A fieldset makes it easy to disable the whole form */}
                    <fieldset disabled={!isRegistrationOpen || isSubmitting}>
                        <div>
                            <label className="input-label">{t('forms.fullName')}</label>
                            <input {...register("fullName", { required: true })} className="form-input mt-1" />
                            {errors.fullName && <p className="text-destructive text-sm mt-1">This field is required.</p>}
                        </div>
                        <div>
                            <label className="input-label">{t('forms.email')}</label>
                            <input type="email" {...register("email", { required: true })} className="form-input mt-1" />
                            {errors.email && <p className="text-destructive text-sm mt-1">This field is required.</p>}
                        </div>
                        <div>
                            <label className="input-label">{t('forms.phoneNumber')}</label>
                            <input {...register("phoneNumber", { required: true })} className="form-input mt-1" />
                            {errors.phoneNumber && <p className="text-destructive text-sm mt-1">This field is required.</p>}
                        </div>
                    </fieldset>
                    <button type="submit" disabled={isSubmitting || !isRegistrationOpen} className="btn-primary w-full !mt-6">
                        {isSubmitting ? <Icon name="Loader" className="animate-spin" /> : t('forms.submit')}
                    </button>
                </form>
            )}
        </motion.div>
    );
};

export default HamaqazRegistrationPage;