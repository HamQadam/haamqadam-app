/**
 * @file Home Page (User Cockpit)
 * @description The central, personalized dashboard for a logged-in user. It acts as a "pilot's cockpit,"
 * providing a focused overview of personal tasks, action items, and status updates to start the day effectively.
 * This page is distinct from the Collaboration Hub, as it is strictly inward-looking and actionable for the user.
 * @version 5.0.0
 */
"use client";

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import { DashboardData, I18nString, Task, Event } from '@/types';
import LoadingComponent from '@/components/organisms/LoadingComponent';
import { ProjectSummaryWidget } from '@/components/organisms/Dashboard/ProjectSummaryWidget';
import { MyDayWidget } from '@/components/organisms/MyDayWidget';
import {WelcomeHeader} from "@/components/organisms/WelcomeHeader";
import {ActionItemsWidget} from "@/components/organisms/ActionItemsWidget";
import {NotificationsWidget} from "@/components/organisms/NotificationsWidget";
import {MyActivityWidget} from "@/components/organisms/MyActivityWidget";

// ============================================================================
// SECTION: Mock Data
// This data simulates a single API call that fetches all necessary data for the Home page.
// ============================================================================

const getMockDashboardData = (): DashboardData & {
    actionItems: any[];
    myRecentActivity: any[];
    notifications: any[];
} => ({
    myDay: {
        upcomingTasks: [
            { id: 't1', title: {fa: 'طراحی صفحه لاگین جدید', en: 'Design new login page'}, status: 'TODO' } as Task,
            { id: 't2', title: {fa: 'پیاده‌سازی API احراز هویت', en: 'Implement authentication API'}, status: 'IN_PROGRESS' } as Task,
        ],
        upcomingEvents: [
            {id: 'e1', title: {fa: 'جلسه روزانه استندآپ', en: 'Daily Standup Meeting'}, startTime: '09:00'} as Event,
            {id: 'e2', title: {fa: 'مرور کد تیم بک‌اند', en: 'Backend Team Code Review'}, startTime: '11:30'} as Event,
        ]
    },
    projectSummaries: [
        {id: 'p1', title: {fa: 'پروژه کوانتوم', en: 'Project Quantum'}, progress: 75},
        {id: 'p2', title: {fa: 'کمپین بازاریابی پاییز', en: 'Fall Marketing Campaign'}, progress: 40},
    ],
    // New data for the rebuilt home page
    actionItems: [
        { type: 'REVIEW_REQUEST', title: 'بازبینی تسک "بهبود عملکرد"', from: { fullName: { fa: 'علی محمدی' } } },
        { type: 'EXPENSE_APPROVAL', title: 'تایید هزینه "خرید سرور"', amount: '۲,۵۰۰,۰۰۰ تومان' },
    ],
    myRecentActivity: [
        { type: 'TASK_COMPLETED', title: 'شما تسک "رفع باگ‌های گزارش شده" را تکمیل کردید.' },
        { type: 'KUDOS_RECEIVED', from: { fullName: { fa: 'سارا رضایی' } }, message: 'برای کمک در حل باگ دیتابیس، ممنونم!' },
        { type: 'COMMENT_ADDED', title: 'شما در پست "معرفی قابلیت‌های جدید" نظر دادید.' },
    ],
    notifications: [
        { type: 'MENTION', text: 'علی محمدی شما را در تسک #۱۲۵ منشن کرد.' },
        { type: 'NEW_MEMBER', text: 'رضا امینی به تیم فرانت‌اند پیوست.' },
    ],
    quickAccess: [],
    activityFeed: [], // This is intentionally left empty as it's moved to the Collaboration Hub.
});


// ============================================================================
// SECTION: Reusable Animation Variants
// ============================================================================

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
};

// ============================================================================
// SECTION: Main Page Component
// ============================================================================

/**
 * @name HomePage
 * @description The main export of the file. It orchestrates the layout and data fetching
 * for the entire user cockpit dashboard.
 */
const HomePage = () => {
    const { state } = useAppContext();
    const [dashboardData, setDashboardData] = useState<any | null>(null);

    useEffect(() => {
        // In a real application, you would fetch this data from an API endpoint like '/api/v1/dashboard/home'
        setDashboardData(getMockDashboardData());
    }, []);

    if (!state.user || !dashboardData) {
        return <LoadingComponent />;
    }

    return (
        <motion.div initial="hidden" animate="visible" variants={containerVariants}>
            <motion.div variants={itemVariants}>
                <WelcomeHeader name={state.user.fullName?.[state.language as keyof I18nString] || ''} />
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                {/* Main Column (Action Zone) */}
                <motion.div className="lg:col-span-2 space-y-8" variants={containerVariants}>
                    <motion.div variants={itemVariants}>
                        <MyDayWidget
                            initialTasks={dashboardData.myDay.upcomingTasks}
                            events={dashboardData.myDay.upcomingEvents}
                        />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                        <ActionItemsWidget items={dashboardData.actionItems} />
                    </motion.div>
                </motion.div>

                {/* Sidebar Column (Status Zone) */}
                <motion.div className="lg:col-span-1 space-y-8" variants={containerVariants}>
                    <motion.div variants={itemVariants}>
                        <ProjectSummaryWidget projects={dashboardData.projectSummaries} />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                        <NotificationsWidget items={dashboardData.notifications} />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                        <MyActivityWidget items={dashboardData.myRecentActivity} />
                    </motion.div>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default HomePage;