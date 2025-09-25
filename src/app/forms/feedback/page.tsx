"use client";

import { useAppContext } from "@/context/AppContext";
import { useForm, SubmitHandler } from "react-hook-form";
import { motion } from "framer-motion";
import Icon from "@/components/atoms/Icon";
import { useState } from "react";
import Select, {SelectOption} from "@/components/atoms/Select";
import {useTranslator} from "@/lib/useTranslator";
import {useNotifier} from "@/context/NotifierContext";

type Inputs = {
    feedbackType: string;
    feedbackMessage: string;
    email?: string;
};

const FeedbackPage = () => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language);
    const notifier = useNotifier();    const { register, handleSubmit, formState: { errors }} = useForm<Inputs>();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    // Define the options for the select component
    // The `label` is the translation key
    const feedbackOptions: SelectOption[] = [
        { label: 'forms.feedbackType_suggestion', value: 'suggestion' },
        { label: 'forms.feedbackType_bug', value: 'bug' },
        { label: 'forms.feedbackType_general', value: 'general' },
    ];

    const onSubmit: SubmitHandler<Inputs> = async (data) => {
        setIsSubmitting(true);
        try {
            console.log(data)
            // await apiClient.submitForm({ formKey: "feedback", formData: data });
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
            <div className="text-center">
                <Icon name="CircleCheck" className="mx-auto h-16 w-16 text-success" />
                <h1 className="text-2xl font-bold mt-4">{t('forms.submitSuccess')}</h1>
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
                <h1 className="text-2xl font-bold">{t('forms.feedback_title')}</h1>
                <p className="text-muted-foreground mt-2">{t('forms.feedback_desc')}</p>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                    <label className="input-label">{t('forms.email')} (Optional)</label>
                    <input type="email" {...register("email")} className="form-input mt-1" />
                </div>
                <div>
                    <Select
                        label="forms.feedbackType"
                        options={feedbackOptions}
                        error={errors.feedbackType}
                        {...register("feedbackType", { required: "This field is required." })}
                    />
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
    );
};

export default FeedbackPage;