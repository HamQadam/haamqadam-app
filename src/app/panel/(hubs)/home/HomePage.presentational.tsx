// src/app/panel/home/HomePage.presentational.tsx

/**
 * @file Home Page (User Cockpit) - Presentational
 * @description Renders the layout and widgets for the user's personal dashboard, or an intro screen/journey flow if no data exists.
 * @version 6.0.0
 */
"use client";

import { motion, AnimatePresence } from 'framer-motion'; // <--- ADDED: AnimatePresence
import { useState, useCallback } from 'react'; // <--- ADDED: useState, useCallback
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
import {useAppContext} from "@/context/AppContext";
import {useTranslator} from "@/lib/useTranslator";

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
                <Button variant={'special'} onClick={onStartJourney} className="px-8 gap-3 py-5 text-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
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

const flowVariants = {
    hidden: { x: '100%', opacity: 0 },
    visible: { x: '0%', opacity: 1, transition: { type: 'spring', stiffness: 300, damping: 30 } },
    exit: { x: '-100%', opacity: 0, transition: { duration: 0.3 } }
};

/**
 * کامپوننت فلو چند مرحله‌ای تمام صفحه
 * @param onFlowComplete تابعی که پس از اتمام فلو برای نمایش داشبورد فعال فراخوانی می‌شود.
 */
const JourneyCreationFlow = ({ onClose, onFlowComplete }: { onClose: () => void, onFlowComplete: () => void }) => {
    const {state: {language}} = useAppContext();
    const t = useTranslator(language);

    return <motion.div
        key="flow" // <--- key ضروری برای AnimatePresence
        className="absolute h-full inset-0 z-10 overflow-y-auto"
        variants={flowVariants as any}
        initial="hidden"
        animate="visible"
        exit="exit"
    >
        <SectionCard className="p-10 min-h-full flex flex-col justify-between">
            <div>
                <h2 className="text-4xl font-bold mb-6 ">
                    شناخت سفر شما (گام ۱ از ۳)
                </h2>
                <p className=" mb-10">
                    در اینجا، شما گام‌های تعریف پروژه، تنظیم اهداف و انتخاب دوره‌های آموزشی خود را طی خواهید کرد.
                </p>

                {/* --- محتوای گام‌های فلو در اینجا قرار می‌گیرد --- */}
                <div
                    className="h-64 border-2 border-dashed rounded-lg p-4 flex items-center justify-center text-center">
                    محتوای گام‌های واقعی (مرحله ۱: انتخاب مسیر)
                </div>
            </div>

            <div className="flex justify-between mt-8">
                <Button variant="ghost" onClick={onClose} className={'gap-2'}>
                    <Icon name={`${t('dir') === 'ltr'? 'ArrowLeft' : 'ArrowRight'}`}/> <span>بازگشت به صفحه اصلی</span>
                </Button>
                <Button onClick={onFlowComplete} variant="special" className="px-8">
                    پایان و مشاهده داشبورد
                </Button>
                {/* در فلو واقعی، دکمه‌ای برای رفتن به مرحله بعدی خواهید داشت */}
            </div>
        </SectionCard>
    </motion.div>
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