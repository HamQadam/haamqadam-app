// src/app/panel/home/HomePage.presentational.tsx

/**
 * @file Home Page (User Cockpit) - Presentational
 * @description Renders the layout and widgets for the user's personal dashboard, or an intro screen/journey flow if no data exists.
 * @version 6.0.0
 */
"use client";

import { motion, AnimatePresence } from 'framer-motion'; // <--- ADDED: AnimatePresence
import {useState, useCallback, FC} from 'react'; // <--- ADDED: useState, useCallback
import { HomePageProps } from '@/types/dashboard';
import LoadingComponent from '@/components/organisms/LoadingComponent';
import { ProjectSummaryWidget } from '@/components/organisms/Dashboard/ProjectSummaryWidget';
import { MyDayWidget } from '@/components/organisms/MyDayWidget';
import { WelcomeHeader } from "@/components/organisms/WelcomeHeader";
import { ActionItemsWidget } from "@/components/organisms/ActionItemsWidget";
import { NotificationsWidget } from "@/components/organisms/NotificationsWidget";
import { MyActivityWidget } from "@/components/organisms/MyActivityWidget";
import Button from "@/components/atoms/Button";
import Icon from "@/components/atoms/Icon";
import SectionCard from "@/components/organisms/SectionCard";
import {clsx} from "clsx";
import {ArrowLeft, ArrowRight, Check, Code, Megaphone, Plus, Search, Trash2, X} from "lucide-react";

// =======================================================================
// === تعریف فازهای مختلف برای مدیریت State ===
// =======================================================================
type HomePagePhase = 'INTRO' | 'JOURNEY_FLOW' | 'DASHBOARD';

// =======================================================================
// === انیمیشن‌های کلی (بدون تغییر) ===
// =======================================================================

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
};

// =======================================================================
// === Intro Page Component (با انیمیشن تمام صفحه) ===
// =======================================================================

const introPageVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } },
    exit: { opacity: 0, scale: 1.05, transition: { duration: 0.3 } }
};

/**
 * رندر کننده صفحه مقدماتی تمام صفحه با انیمیشن حرفه‌ای.
 */
const IntroPageComponent = ({ onStartJourney }: { onStartJourney: () => void }) => (
    <motion.div
        key="intro" // <--- key ضروری برای AnimatePresence
        className={'absolute inset-0 flex h-full flex-col items-center justify-center '} // اضافه کردن پس‌زمینه
        variants={introPageVariants as any}
        initial="hidden"
        animate="visible"
        exit="exit"
    >
        <SectionCard className={'text-center w-full my-0 ma-w-4xl h-full flex flex-col items-center justify-center'}>
            <motion.h1
                className="text-5xl font-extrabold gradient-text mb-6"
                initial={{ y: -30, opacity: 0 }}
                animate={{ y: 0, opacity: 1, transition: { delay: 0.2, duration: 0.6 } }}
            >
                همقدم در مسیر تخصصی
            </motion.h1>
            <motion.p
                className="text-xl mb-10 max-w-xl"
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1, transition: { delay: 0.4, duration: 0.6 } }}
            >
                به نظر می‌رسد هنوز سفری را شروع نکرده‌اید. با ایجاد اولین پروژه یا شرکت در یک دوره، ادامه بدهید و داشبورد خود را فعال کنید.
            </motion.p>
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1, transition: { delay: 0.6, duration: 0.5, type: "spring", stiffness: 100 } }}
            >
                <Button variant={'special'} onClick={onStartJourney} className="px-8 gap-3 py-5 shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <Icon name={'Activity'} className="w-6 h-6"/>
                    <span>سفر خود را آغاز کنید!</span>
                </Button>
            </motion.div>
        </SectionCard>
    </motion.div>
);


// =======================================================================
// === کامپوننت Placeholder فلو ساخت سفر تمام صفحه (جدید) ===
// =======================================================================

// const flowVariants = {
//     hidden: { x: '100%', opacity: 0 },
//     visible: { x: '0%', opacity: 1, transition: { type: 'spring', stiffness: 300, damping: 30 } },
//     exit: { x: '-100%', opacity: 0, transition: { duration: 0.3 } }
// };


// ============================================================================
// 1. TYPE DEFINITIONS (تعاریف تایپ‌ها)
// ============================================================================
export interface JourneyMember {
    id: string;
    email: string;
}

export type JourneyTemplate = 'software' | 'marketing' | 'research' | 'default';

export interface JourneyData {
    projectName: string;
    projectDescription: string;
    mission: string;
    keyObjectives: { id: string; text: string }[];
    members: JourneyMember[];
    template: JourneyTemplate;
}

// ============================================================================
// 2. TRANSLATIONS (ترجمه‌ها)
// ============================================================================
const translations = {
    fa: {
        journey: {
            step: 'گام',
            of: 'از',
            // Step 1: Define
            defineTitle: 'سفر خود را تعریف کنید',
            defineSubtitle: 'با یک نام و هدف مشخص برای پروژه‌تان شروع کنید. این نقطه مرکزی فضای کاری شما خواهد بود.',
            projectNameLabel: 'نام پروژه',
            projectNamePlaceholder: 'مثلاً: پروژه ققنوس',
            projectDescriptionLabel: 'توضیحات پروژه',
            projectDescriptionPlaceholder: 'به طور خلاصه توضیح دهید این پروژه در مورد چیست...',
            // Step 2: Goals
            goalsTitle: 'اهداف خود را مشخص کنید',
            goalsSubtitle: 'یک چشم‌انداز شفاف و اهداف عملی، پایه و اساس موفقیت است. می‌خواهید به چه چیزی دست پیدا کنید؟',
            missionLabel: 'مأموریت اصلی',
            missionPlaceholder: 'بیانیه چشم‌انداز یا هدف نهایی این پروژه چیست؟',
            objectivesLabel: 'اهداف کلیدی',
            objectivePlaceholder: 'یک هدف مشخص و قابل اندازه‌گیری اضافه کنید...',
            addObjective: 'افزودن هدف',
            // Step 3: Team
            teamTitle: 'تیم خود را گرد هم آورید',
            teamSubtitle: 'همکاری کلید موفقیت است. اعضایی که در این سفر شما را همراهی می‌کنند، دعوت کنید.',
            inviteLabel: 'دعوت با ایمیل',
            invitePlaceholder: 'name@example.com',
            inviteButton: 'دعوت',
            invitedMembers: 'اعضای دعوت شده',
            // Step 4: Template
            templateTitle: 'یک الگو انتخاب کنید',
            templateSubtitle: 'سفر خود را با الگویی که برای نیازهای شما طراحی شده، سریع‌تر شروع کنید. این کار بورد و جریان‌های کاری اولیه شما را تنظیم می‌کند.',
            templateSoftwareTitle: 'توسعه نرم‌افزار',
            templateSoftwareDesc: 'بورد کانبان با ستون‌های "برای انجام"، "در حال انجام"، "در حال بازبینی" و "انجام شده".',
            templateMarketingTitle: 'کمپین بازاریابی',
            templateMarketingDesc: 'ستون‌هایی برای "ایده‌ها"، "در حال انجام"، "در انتظار تأیید" و "منتشر شده".',
            templateResearchTitle: 'پروژه تحقیقاتی',
            templateResearchDesc: 'ساختار یافته برای "اکتشاف"، "جمع‌آوری داده"، "تحلیل" و "انتشار".',
            templateDefaultTitle: 'بوم خالی',
            templateDefaultDesc: 'یک بورد ساده و تمیز. عالی برای زمانی که می‌خواهید از صفر شروع کنید.',
            // Navigation
            backToHome: 'بازگشت به خانه',
            nextStep: 'گام بعدی',
            back: 'بازگشت',
            finishSetup: 'پایان و مشاهده داشبورد',
        },
        validation: {
            required: 'این فیلد الزامی است.',
            invalidEmail: 'لطفاً یک ایمیل معتبر وارد کنید.',
        }
    }
};
const t = (key: string): string => {
    const keys = key.split('.');
    let result: any = translations.fa;
    for (const k of keys) {
        result = result?.[k];
        if (!result) return key;
    }
    return result;
};


// ============================================================================
// 3. UI & FORM COMPONENTS (کامپوننت‌های UI و فرم)
// ============================================================================
const Input: FC<React.InputHTMLAttributes<HTMLInputElement>> = ({ className, ...props }) => (
    <input className={clsx("w-full p-3 rounded-lg bg-muted border border-muted-foreground focus:border-primary focus:ring focus:ring-primary", className)} {...props} />
);

const Textarea: FC<React.TextareaHTMLAttributes<HTMLTextAreaElement>> = ({ className, ...props }) => (
    <textarea className={clsx("w-full p-3 rounded-lg bg-muted border border-muted-foreground focus:border-primary focus:ring focus:ring-primary resize-none", className)} {...props} />
);

// const Button: FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'special' | 'default' | 'ghost', size?: 'default' | 'icon' }> = ({ className, children, variant = 'default', size = 'default', ...props }) => {
//     const baseClasses = "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background";
//     const variantClasses = {
//         default: "bg-indigo-600 text-white hover:bg-indigo-700",
//         special: "bg-green-600 text-white hover:bg-green-700 shadow-lg shadow-green-500/30",
//         ghost: "hover:bg-gray-700 hover:text-white",
//     };
//     const sizeClasses = {
//         default: "h-10 py-2 px-4",
//         icon: "h-10 w-10",
//     };
//     return <button className={clsx(baseClasses, variantClasses[variant], sizeClasses[size], className)} {...props}>{children}</button>;
// };

// ============================================================================
// 4. STEP COMPONENTS (کامپوننت‌های هر گام)
// ============================================================================
interface StepProps {
    data: JourneyData;
    updateData: (d: Partial<JourneyData>) => void;
}

const Step1_DefineProject: FC<StepProps> = ({ data, updateData }) => (
    <div>
        <h2 className="text-4xl font-bold mb-4">{t('journey.defineTitle')}</h2>
        <p className="text-gray-400 mb-10 max-w-2xl">{t('journey.defineSubtitle')}</p>
        <div className="space-y-6">
            <div>
                <label htmlFor="projectName" className="block text-sm font-medium mb-2">{t('journey.projectNameLabel')}</label>
                <Input id="projectName" value={data.projectName} onChange={(e) => updateData({ projectName: e.target.value })} placeholder={t('journey.projectNamePlaceholder')} className="text-lg" />
            </div>
            <div>
                <label htmlFor="projectDescription" className="block text-sm font-medium mb-2">{t('journey.projectDescriptionLabel')}</label>
                <Textarea id="projectDescription" value={data.projectDescription} onChange={(e) => updateData({ projectDescription: e.target.value })} placeholder={t('journey.projectDescriptionPlaceholder')} rows={4} />
            </div>
        </div>
    </div>
);

const Step2_SetGoals: FC<StepProps> = ({ data, updateData }) => {
    const [newObjective, setNewObjective] = useState('');

    const handleAddObjective = () => {
        if (!newObjective.trim()) return;
        const objective = { id: crypto.randomUUID(), text: newObjective.trim() };
        updateData({ keyObjectives: [...data.keyObjectives, objective] });
        setNewObjective('');
    };

    const handleRemoveObjective = (id: string) => {
        updateData({ keyObjectives: data.keyObjectives.filter(o => o.id !== id) });
    };

    return (
        <div>
            <h2 className="text-4xl font-bold mb-4">{t('journey.goalsTitle')}</h2>
            <p className="text-muted-foreground mb-10 max-w-2xl">{t('journey.goalsSubtitle')}</p>
            <div className="space-y-8">
                <div>
                    <label htmlFor="mission" className="block text-sm font-medium mb-2">{t('journey.missionLabel')}</label>
                    <Textarea id="mission" value={data.mission} onChange={(e) => updateData({ mission: e.target.value })} placeholder={t('journey.missionPlaceholder')} rows={3} />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-2">{t('journey.objectivesLabel')}</label>
                    <div className="space-y-2 mb-4">
                        <AnimatePresence>
                            {data.keyObjectives.map(obj => (
                                <motion.div key={obj.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="flex items-center gap-2 bg-primary-foreground p-2 rounded-md">
                                    <span className="flex-grow">{obj.text}</span>
                                    <Button variant="ghost" size="icon" onClick={() => handleRemoveObjective(obj.id)}><Trash2 className="h-4 w-4 text-red-400" /></Button>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                    <div className="flex gap-2 justify-center items-center">
                        <Input value={newObjective} onChange={(e) => setNewObjective(e.target.value)} placeholder={t('journey.objectivePlaceholder')} onKeyDown={(e) => e.key === 'Enter' && handleAddObjective()} />
                        <Button variant={'primary'} className={'min-w-max h-full relative'} onClick={handleAddObjective}>{t('journey.addObjective')}</Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const Step3_InviteTeam: FC<StepProps> = ({ data, updateData }) => {
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');

    const handleInvite = () => {
        if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email)) {
            setError(t('validation.invalidEmail'));
            return;
        }
        if (data.members.some(m => m.email === email)) {
            setEmail('');
            return;
        }
        updateData({ members: [...data.members, { id: crypto.randomUUID(), email: email.trim() }] });
        setEmail('');
        setError('');
    };

    const handleRemoveMember = (id: string) => {
        updateData({ members: data.members.filter(m => m.id !== id) });
    };

    return (
        <div>
            <h2 className="text-4xl font-bold mb-4">{t('journey.teamTitle')}</h2>
            <p className="text-gray-400 mb-10 max-w-2xl">{t('journey.teamSubtitle')}</p>
            <div className="space-y-8">
                <div>
                    <label htmlFor="invite" className="block text-sm font-medium mb-2">{t('journey.inviteLabel')}</label>
                    <div className="flex gap-2">
                        <Input id="invite" type="email" value={email} onChange={(e) => { setEmail(e.target.value); setError(''); }} placeholder={t('journey.invitePlaceholder')} />
                        <Button onClick={handleInvite}>{t('journey.inviteButton')}</Button>
                    </div>
                    {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
                </div>
                <div>
                    <h3 className="text-lg font-semibold mb-3">{t('journey.invitedMembers')}</h3>
                    <div className="space-y-2">
                        {data.members.map(member => (
                            <div key={member.id} className="flex items-center justify-between bg-primary-foreground p-2 rounded-md">
                                <span>{member.email}</span>
                                <Button variant="ghost" size="icon" onClick={() => handleRemoveMember(member.id)}><X className="h-4 w-4" /></Button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

const Step4_ChooseTemplate: FC<StepProps> = ({ data, updateData }) => {
    const templates = [
        { key: 'software', icon: <Code />, title: 'templateSoftwareTitle', desc: 'templateSoftwareDesc' },
        { key: 'marketing', icon: <Megaphone />, title: 'templateMarketingTitle', desc: 'templateMarketingDesc' },
        { key: 'research', icon: <Search />, title: 'templateResearchTitle', desc: 'templateResearchDesc' },
        { key: 'default', icon: <Plus />, title: 'templateDefaultTitle', desc: 'templateDefaultDesc' },
    ];

    return (
        <div className={'max-w-2xl'}>
            <h2 className="text-4xl font-bold mb-4">{t('journey.templateTitle')}</h2>
            <p className="mb-10">{t('journey.templateSubtitle')}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {templates.map(template => (
                    <motion.div
                        key={template.key}
                        onClick={() => updateData({ template: template.key as JourneyTemplate })}
                        className={clsx('p-6 border-2 rounded-lg cursor-pointer transition-all', {
                            'border-primary bg-primary-foreground shadow-lg': data.template === template.key,
                            'border-muted-foreground hover:border-primary': data.template !== template.key
                        })}
                        whileHover={{ y: -5 }}
                    >
                        <div className="h-8 w-8 mb-3">{template.icon}</div>
                        <h3 className="text-xl font-bold mb-1 ">{t(`journey.${template.title}`)}</h3>
                        <p className="">{t(`journey.${template.desc}`)}</p>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

// ============================================================================
// 5. MAIN FLOW COMPONENT (کامپوننت اصلی فلو)
// ============================================================================
const flowVariants = {
    hidden: { opacity: 0, scale: 0.98 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: "easeOut" } },
    exit: { opacity: 0, scale: 0.98, transition: { duration: 0.2, ease: "easeIn" } },
};
const stepContentVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.3, ease: 'easeInOut' } },
    exit: { opacity: 0, x: -50, transition: { duration: 0.2, ease: 'easeInOut' } },
};

const TOTAL_STEPS = 4;

interface JourneyCreationFlowProps {
    onClose: () => void;
    onFlowComplete: (data: JourneyData) => void;
}

const JourneyCreationFlow: FC<JourneyCreationFlowProps> = ({ onClose, onFlowComplete }) => {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState<JourneyData>({
        projectName: '', projectDescription: '', mission: '',
        keyObjectives: [], members: [], template: 'software',
    });

    const updateFormData = (newData: Partial<JourneyData>) => setFormData(prev => ({ ...prev, ...newData }));
    const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, TOTAL_STEPS));
    const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

    const handleFinish = () => {
        console.log("Journey Created:", formData);
        onFlowComplete(formData);
    };

    const renderStepContent = () => {
        const props = { data: formData, updateData: updateFormData };
        switch (currentStep) {
            case 1: return <Step1_DefineProject {...props} />;
            case 2: return <Step2_SetGoals {...props} />;
            case 3: return <Step3_InviteTeam {...props} />;
            case 4: return <Step4_ChooseTemplate {...props} />;
            default: return null;
        }
    };

    return (

        <motion.div
            key="intro" // <--- key ضروری برای AnimatePresence
            className={' inset-0 flex pb-10 flex-col items-center justify-center '} // اضافه کردن پس‌زمینه
            variants={introPageVariants as any}
            initial="hidden"
            animate="visible"
            exit="exit"
        >
            <SectionCard className={'text-center w-full test my-0 ma-w-4xl h-full flex flex-col items-center justify-center'}>

               <div className="p-4 sm:p-10 min-h-full flex flex-col justify-between">
                <div>
                    <div className="mb-8">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-sm font-semibold text-primary">{t('journey.step')} {currentStep} {t('journey.of')} {TOTAL_STEPS}</span>
                        </div>
                        <div className="w-full bg-muted-foreground rounded-full h-2">
                            <motion.div className="bg-primary h-2 rounded-full" animate={{ width: `${(currentStep / TOTAL_STEPS) * 100}%` }} transition={{ duration: 0.5, ease: 'easeInOut' }} />
                        </div>
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div key={currentStep} variants={stepContentVariants as any} initial="hidden" animate="visible" exit="exit">
                            {renderStepContent()}
                        </motion.div>
                    </AnimatePresence>
                </div>

                <div className="flex justify-between items-center mt-8 pt-4 border-t border-muted-foreground">
                    <div>
                        {currentStep === 1 ? (
                            <Button variant="ghost" onClick={onClose} className="gap-2">
                                {t('dir') === 'ltr'
                                    ? <ArrowLeft className="h-4 w-4"/>
                                    : <ArrowRight className="h-4 w-4"/>}
                                <span>{t('journey.backToHome')}</span>
                            </Button>
                        ) : (
                            <Button variant="ghost" onClick={prevStep} className="gap-2">
                                {t('dir') === 'ltr'
                                    ? <ArrowLeft className="h-4 w-4"/>
                                    : <ArrowRight className="h-4 w-4"/>}
                                <span>{t('journey.back')}</span>
                            </Button>
                        )}
                    </div>
                    <div>
                        {currentStep < TOTAL_STEPS ? (
                            <Button onClick={nextStep} className="px-8">{t('journey.nextStep')}</Button>
                        ) : (
                            <Button onClick={handleFinish} variant="special" className="px-8 gap-2">
                                <Check className="h-4 w-4"/><span>{t('journey.finishSetup')}</span>
                            </Button>
                        )}
                    </div>
                </div>
            </div>
            </SectionCard>
        </motion.div>
    );
};


// =======================================================================
// === کامپوننت اصلی HomePage ===
// =======================================================================

const HomePage = ({
                      isLoading,
                      userName,
                      myDay,
                      actionItems,
                      projectSummaries,
                      notifications,
                      myRecentActivity,
                      events, onToggleTask,
                      onEventClick
                  }: HomePageProps) => {

    // --- State برای مدیریت فاز نمایش ---
    const [phase, setPhase] = useState<HomePagePhase>('INTRO');

    // این حالت باید تنها زمانی که داده‌ها بارگذاری شدند، به DASHBOARD تغییر کند
    const hasActiveJourney =
        (projectSummaries && projectSummaries.length > 0) ||
        (actionItems && actionItems.length > 0) ||
        (myDay && myDay.tasks && myDay.tasks.length > 0) ||
        (events && events.length > 0);

    // تعیین فاز اولیه بر اساس داده‌ها (این باید یک بار اجرا شود)
    if (!isLoading && hasActiveJourney && phase !== 'DASHBOARD') {
        setPhase('DASHBOARD');
    }
    // اگر داده‌ای نبود، فاز به صورت پیش‌فرض INTRO می‌ماند.

    // --- مدیریت توابع جابجایی فاز ---
    const handleStartJourney = useCallback(() => {
        setPhase('JOURNEY_FLOW'); // جابجایی از Intro به فلو
    }, []);

    const handleCloseFlow = useCallback(() => {
        setPhase('INTRO'); // بازگشت از فلو به صفحه معرفی
    }, []);

    // این تابع باید پس از تکمیل موفق فلو، به کامپوننت والد (Container) بگوید
    // که داده‌های کاربر را مجدداً fetch کند، اما در اینجا فقط حالت را تغییر می‌دهد.
    const handleFlowComplete = useCallback(() => {
        // پس از اتمام فلو، فرض می‌کنیم داده‌ای ایجاد شده و داشبورد فعال می‌شود.
        // در عمل، باید بعد از اینجا fetch مجدد داده‌ها یا ناوبری به داشبورد انجام شود.
        setPhase('DASHBOARD');
    }, []);

    if (isLoading) {
        return <LoadingComponent />;
    }

    // -----------------------------------------------

    // رندر بر اساس فاز فعلی
    return (
        <motion.div className="relative w-full h-full">

            <AnimatePresence mode="wait">
                {phase === 'INTRO' && !hasActiveJourney && (
                    <IntroPageComponent onStartJourney={handleStartJourney} />
                )}

                {phase === 'JOURNEY_FLOW' && (
                    <JourneyCreationFlow
                        onClose={handleCloseFlow}
                        onFlowComplete={handleFlowComplete}
                    />
                )}

                {phase === 'DASHBOARD' && (
                    <motion.div
                        key="dashboard"
                        initial="hidden"
                        animate="visible"
                        variants={containerVariants}
                    >
                        {/* --- Existing Dashboard Layout --- */}
                        <motion.div variants={itemVariants}>
                            <WelcomeHeader name={userName} />
                        </motion.div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start mt-8">
                            {/* ... (Main Column) ... */}
                            <motion.div className="lg:col-span-2 space-y-8" variants={containerVariants}>
                                <motion.div variants={itemVariants}>
                                    <MyDayWidget tasks={myDay.tasks} events={events} onToggleTask={onToggleTask} onEventClick={onEventClick} isLoading={isLoading}/>
                                </motion.div>
                                <motion.div variants={itemVariants}>
                                    <ActionItemsWidget onItemClick={() => {}} isLoading={isLoading} items={actionItems} />
                                </motion.div>
                            </motion.div>

                            {/* ... (Sidebar Column) ... */}
                            <motion.div className="lg:col-span-1 space-y-8" variants={containerVariants}>
                                <motion.div variants={itemVariants}>
                                    <ProjectSummaryWidget onProjectClick={() => {}} isLoading={isLoading} projects={projectSummaries} />
                                </motion.div>
                                <motion.div variants={itemVariants}>
                                    <NotificationsWidget isLoading={isLoading} onNotificationClick={() => {}} onViewAllClick={() => {}} notifications={notifications} />
                                </motion.div>
                                <motion.div variants={itemVariants}>
                                    <MyActivityWidget isLoading={isLoading} onViewAllClick={() => {}} onActivityClick={() => {}} activities={myRecentActivity} />
                                </motion.div>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default HomePage;