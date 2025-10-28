"use client";

import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { useAppContext } from "@/context/AppContext";
import { useTranslator } from "@/lib/useTranslator";
import { useNotifier } from "@/context/NotifierContext";
import { AnimatePresence, motion } from "framer-motion";
import Icon from "@/components/atoms/Icon";
import AuthCard from "../../../components/organisms/cards/AuthCard";
import {Call} from "@/lib/apiClient";
import {SubmitFormAPI} from "@/config/api/information";

type Step = 1 | 2;

type Inputs = {
    fullName: string;
    email: string;
    phoneNumber?: string;
    interests: string[];
};

const interestOptions = [
    { key: "frontend", icon: "LayoutGrid", labelKey: "forms.interest_frontend" },
    { key: "backend", icon: "Server", labelKey: "forms.interest_backend" },
    { key: "machine_learning", icon: "Brain", labelKey: "forms.interest_ml" },
    { key: "infrastructure", icon: "Database", labelKey: "forms.interest_infra" }
];

const SimpleRegistrationFlow = () => {
    const [step, setStep] = useState<Step>(1);
    const [previousStep, setPreviousStep] = useState<Step>(1);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const { state: { language } } = useAppContext();
    const t = useTranslator(language);
    const notifier = useNotifier();

    const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<Inputs>({
        defaultValues: { interests: [] }
    });

    const interests = watch("interests");

    const handleToggleInterest = (value: string) => {
        const updated = interests.includes(value)
            ? interests.filter((i) => i !== value)
            : [...interests, value];
        setValue("interests", updated);
    };

    const nextStep = () => {
        setPreviousStep(step);
        setStep((prev) => (prev + 1) as Step);
    };

    const prevStep = () => {
        setPreviousStep(step);
        setStep((prev) => (prev - 1) as Step);
    };

    const onSubmit: SubmitHandler<Inputs> = async (data) => {
        setIsSubmitting(true);
        try {
            console.log(data);
            await Call(SubmitFormAPI, {body: { formKey: "simple-registration", formData: data }})
            setIsSuccess(true);
        } catch (error) {
            console.error(error);
            notifier.show({ message: "خطا در ارسال اطلاعات", type: "error" });
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isSuccess) {
        return (
            <AuthCard>
                <div className="text-center">
                    <Icon name="CircleCheck" className="mx-auto h-16 w-16 text-success" />
                    <h1 className="text-2xl font-bold mt-4">{t('forms.submitSuccess')}</h1>
                </div>
            </AuthCard>
        );
    }

    const animationDirection = step > previousStep ? 1 : -1;

    return (
        <AuthCard>
            <ProgressBar currentStep={step} totalSteps={2} />
            <AnimatePresence mode="wait">
                <motion.div
                    key={step}
                    initial={{ opacity: 0, x: animationDirection * 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -animationDirection * 30 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="flex flex-col items-center text-center w-full"
                >
                    {step === 1 && (
                        <>
                            <h2 className="text-2xl md:text-3xl font-bold">{t('forms.chooseInterests')}</h2>
                            <p className="mt-2 text-muted-foreground">{t('forms.chooseInterests_desc')}</p>

                            <div className="grid gap-3 mt-6 w-full">
                                {interestOptions.map(opt => (
                                    <button
                                        key={opt.key}
                                        onClick={() => handleToggleInterest(opt.key)}
                                        type="button"
                                        className={`flex items-center justify-start gap-4 w-full p-4 border rounded-lg transition-all ${
                                            interests.includes(opt.key)
                                                ? "border-primary bg-primary/10 text-primary"
                                                : "border-border hover:border-primary"
                                        }`}
                                    >
                                        <Icon name={opt.icon as any} className="text-xl" />
                                        <span>{t(opt.labelKey)}</span>
                                    </button>
                                ))}
                            </div>

                            {/*<button onClick={nextStep} className="btn-special mt-8 !px-12 !py-4 !text-lg">*/}
                            {/*    {t('onboarding.step1.cta')}*/}
                            {/*</button>*/}
                            <button
                                className="btn-special mt-8 !px-12 w-full !py-3 !text-lg"
                                disabled={interests.length === 0}
                                onClick={nextStep}
                            >
                                {t('common.continue')}
                            </button>
                        </>
                    )}

                    {step === 2 && (
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 w-full text-start mt-4">
                            <h2 className="text-2xl md:text-3xl font-bold text-center">{t('forms.fillInfo')}</h2>
                            <p className="text-muted-foreground text-center mb-4">{t('forms.fillInfo_desc')}</p>

                            <input type="hidden" {...register("interests")} value={interests} />

                            <div>
                                <label className="input-label">{t('forms.fullName')}</label>
                                <input {...register("fullName", { required: true })} className="form-input mt-1" />
                                {errors.fullName && <p className="text-destructive text-sm mt-1">{t('errors.fieldRequired')}</p>}
                            </div>

                            <div>
                                <label className="input-label">{t('forms.email')}</label>
                                <input type="email" {...register("email", { required: true })} className="form-input mt-1" />
                                {errors.email && <p className="text-destructive text-sm mt-1">{t('errors.fieldRequired')}</p>}
                            </div>

                            {/*<div>*/}
                            {/*    <label className="input-label">{t('forms.password')}</label>*/}
                            {/*    <input type="password" {...register("password", { required: true, minLength: 8 })} className="form-input mt-1" />*/}
                            {/*    {errors.password && <p className="text-destructive text-sm mt-1">{t('errors.passwordTooShort')}</p>}*/}
                            {/*</div>*/}

                            <div>
                                <label className="input-label">{t('forms.phoneNumber')} <span className="text-muted-foreground text-sm">({t('forms.optional')})</span></label>
                                <input type="tel" {...register("phoneNumber")} className="form-input mt-1" />
                            </div>

                            <div className="grid grid-cols-2 gap-3 pt-4">
                                <button
                                    type="button"
                                    className="btn-outline"
                                    onClick={prevStep}
                                >
                                    {t('common.back')}
                                </button>

                                <button type="submit" className="btn-special" disabled={isSubmitting}>
                                    {isSubmitting ? <Icon name="Loader" className="animate-spin" /> : t('ham_aghaz.cta_register')}
                                </button>
                            </div>
                        </form>
                    )}
                </motion.div>
            </AnimatePresence>
        </AuthCard>
    );
};

export default SimpleRegistrationFlow;

const ProgressBar = ({ currentStep, totalSteps }: { currentStep: number; totalSteps: number }) => {
    const progress = (currentStep / totalSteps) * 100;

    return (
        <div className="w-full h-2 bg-border rounded-full overflow-hidden mb-4">
            <div
                className="h-full bg-primary transition-all duration-300"
                style={{ width: `${progress}%` }}
            />
        </div>
    );
};
