"use client";

import { useAppContext } from "@/context/AppContext";
import { useForm, SubmitHandler } from "react-hook-form";
import { motion } from "framer-motion";
import Icon from "@/components/atoms/Icon";
import { useState } from "react";
import Link from "next/link"; // Import Link

type Inputs = {
    fullName: string;
    email: string;
    areaOfExpertise: string;
    yearsOfExperience: number;
    portfolioLink?: string;
};

const HamaqazProfessionalsPage = () => {
    const { t, apiClient, notifier } = useAppContext();
    const { register, handleSubmit} = useForm<Inputs>();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const onSubmit: SubmitHandler<Inputs> = async (data) => {
        setIsSubmitting(true);
        try {
            await apiClient.submitForm({ formKey: "hamaqaz-professionals", formData: data });
            setIsSuccess(true);
        } catch (error: any) {
            console.log(error);
            notifier.show("Failed to submit form.", "error");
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
                <h1 className="text-2xl font-bold">{t('forms.professionals_title')}</h1>
                <p className="text-muted-foreground mt-2">{t('forms.professionals_desc')}</p>
                {/* Added Link back to the course page */}
                <Link href="/ham-aghaz" className="text-sm text-primary hover:underline mt-2 inline-block">
                    {t('forms.back_to_course_page')}
                </Link>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* ... (Your form inputs remain the same) ... */}
                <div>
                    <label className="input-label">{t('forms.fullName')}</label>
                    <input {...register("fullName", { required: true })} className="form-input mt-1" />
                </div>
                <div>
                    <label className="input-label">{t('forms.email')}</label>
                    <input type="email" {...register("email", { required: true })} className="form-input mt-1" />
                </div>
                <div>
                    <label className="input-label">{t('forms.areaOfExpertise')}</label>
                    <input {...register("areaOfExpertise", { required: true })} className="form-input mt-1" />
                </div>
                <div>
                    <label className="input-label">{t('forms.yearsOfExperience')}</label>
                    <input type="number" {...register("yearsOfExperience", { required: true, min: 0 })} className="form-input mt-1" />
                </div>
                <div>
                    <label className="input-label">{t('forms.portfolioLink')}</label>
                    <input type="url" {...register("portfolioLink")} className="form-input mt-1" />
                </div>
                <button type="submit" disabled={isSubmitting} className="btn-primary w-full !mt-6">
                    {isSubmitting ? <Icon name="Loader" className="animate-spin" /> : t('forms.submit')}
                </button>
            </form>
        </motion.div>
    );
};

export default HamaqazProfessionalsPage;