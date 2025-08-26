"use client";
import AuthLayout from "@/components/layout/AuthLayout";
import { useAppContext } from "@/context/AppContext";
import { useForm, SubmitHandler } from "react-hook-form";
import { motion } from "framer-motion";
import Icon from "@/components/atoms/Icon";
import { useState } from "react";

type Inputs = {
    feedbackType: string;
    feedbackMessage: string;
    email?: string;
};

const FeedbackPage = () => {
    const { t, apiClient, notifier } = useAppContext();
    const { register, handleSubmit} = useForm<Inputs>();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const onSubmit: SubmitHandler<Inputs> = async (data) => {
        setIsSubmitting(true);
        try {
            await apiClient.submitForm({ formKey: "feedback", formData: data });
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
            <AuthLayout>
                <div className="text-center">
                    <Icon name="CircleCheck" className="mx-auto h-16 w-16 text-success" />
                    <h1 className="text-2xl font-bold mt-4">{t('forms.submitSuccess')}</h1>
                </div>
            </AuthLayout>
        );
    }

    return (
        <AuthLayout>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-lg bg-card p-8 rounded-2xl shadow-lg border border-border"
            >
                <div className="text-center mb-6">
                    <h1 className="text-2xl font-bold">{t('forms.feedback_title')}</h1>
                    <p className="text-muted-foreground mt-2">{t('forms.feedback_desc')}</p>
                </div>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label className="input-label">{t('forms.email')} (Optional)</label>
                        <input type="email" {...register("email")} className="form-input mt-1" />
                    </div>
                    <div>
                        <label className="input-label">{t('forms.feedbackType')}</label>
                        <select {...register("feedbackType", { required: true })} className="form-input mt-1">
                            <option value="suggestion">{t('forms.feedbackType_suggestion')}</option>
                            <option value="bug">{t('forms.feedbackType_bug')}</option>
                            <option value="general">{t('forms.feedbackType_general')}</option>
                        </select>
                    </div>
                    <div>
                        <label className="input-label">{t('forms.feedbackMessage')}</label>
                        <textarea {...register("feedbackMessage", { required: true })} className="form-input mt-1 h-32" />
                    </div>
                    <button type="submit" disabled={isSubmitting} className="btn-primary w-full !mt-6">
                        {isSubmitting ? <Icon name="Loader" className="animate-spin" /> : t('forms.submit')}
                    </button>
                </form>
            </motion.div>
        </AuthLayout>
    );
};

export default FeedbackPage;