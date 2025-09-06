// src/app/panel/home/page.tsx (The Final Container)

/**
 * @file Home Page (User Cockpit) - Container
 * @description Manages state and data fetching for the user's personal dashboard.
 * @version 6.0.0
 */
"use client";

import { useEffect, useState } from 'react';
import { useAppContext } from "@/context/AppContext";
import {DashboardData, Event, I18nString} from '@/types';
import HomePage from './HomePage.presentational';
import LoadingComponent from "@/components/organisms/LoadingComponent";
import {Task} from "@/types/tasks";

// MOCK DATA FUNCTION (to be replaced by API call)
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
const HomePageContainer = () => {
    const { state } = useAppContext();
    const [dashboardData, setDashboardData] = useState<any | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // This will be replaced by an API call:
        // const data = await apiClient.get('/dashboard/home');
        // setDashboardData(data);
        setTimeout(() => { // Simulate network delay
            setDashboardData(getMockDashboardData());
            setIsLoading(false);
        }, 500);
    }, []);

    if (!state.user) {
        return <LoadingComponent />; // Show loader until user context is available
    }

    return (
        <HomePage
            isLoading={isLoading || !dashboardData}
            userName={state.user.fullName?.[state.language as keyof I18nString] || ''}
            myDay={{
                tasks: dashboardData?.myDay.upcomingTasks || [],
                events: dashboardData?.myDay.upcomingEvents || [],
            }}
            actionItems={dashboardData?.actionItems || []}
            projectSummaries={dashboardData?.projectSummaries || []}
            notifications={dashboardData?.notifications || []}
            myRecentActivity={dashboardData?.myRecentActivity || []}
        />
    );
};

export default HomePageContainer;