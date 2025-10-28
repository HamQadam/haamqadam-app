// src/hooks/features/useDashboardData.ts (New File)

/**
 * @file useDashboardData Hook
 * @description Encapsulates all logic for fetching the data needed for the
 * user's personal dashboard (the "cockpit").
 * @version 1.0.0
 */

import { useState, useEffect, useCallback } from 'react';
import { useAppContext } from '@/context/AppContext';
import {Event, ProjectSummary} from '@/types';
import { Task } from '@/types/tasks';
import {ActivityItemData} from "../../components/organisms/widgets/MyActivityWidget";
import {NotificationItemData} from "../../components/organisms/widgets/NotificationsWidget";
import {ActionItem} from "../../components/organisms/widgets/ActionItemsWidget";
import {useNotifier} from "@/context/NotifierContext";
import {useTranslator} from "@/lib/useTranslator";

// This interface should accurately reflect the structure of DashboardDataResponse in ReportingDtos.kt
interface DashboardAPIResponse {
    myDay: {
        upcomingTasks: Task[];
        upcomingEvents: Event[];
    };
    projectSummaries: ProjectSummary[];
    actionItems: ActionItem[];
    myRecentActivity: ActivityItemData[];
    notifications: NotificationItemData[];
}



const getMockDashboardData = (): DashboardAPIResponse => ({
    myDay: {
        upcomingTasks: [
            // { id: 't1', title: {fa: 'طراحی صفحه لاگین جدید', en: 'Design new login page'}, status: 'TODO' } as Task,
            // { id: 't2', title: {fa: 'پیاده‌سازی API احراز هویت', en: 'Implement authentication API'}, status: 'IN_PROGRESS' } as Task,
        ],
        upcomingEvents: [
            // {id: 'e1', title: {fa: 'جلسه روزانه استندآپ', en: 'Daily Standup Meeting'}, startTime: '09:00'} as Event,
            // {id: 'e2', title: {fa: 'مرور کد تیم بک‌اند', en: 'Backend Team Code Review'}, startTime: '11:30'} as Event,
        ]
    },
    projectSummaries: [
        // {id: 'p1', title: {fa: 'پروژه کوانتوم', en: 'Project Quantum'}, progress: 75},
        // {id: 'p2', title: {fa: 'کمپین بازاریابی پاییز', en: 'Fall Marketing Campaign'}, progress: 40},
    ],
    // New data for the rebuilt home page
    actionItems: [
        // {
        //     type: 'REVIEW_REQUEST', title: 'بازبینی تسک "بهبود عملکرد"', sourceUser: {
        //         fullName: {fa: 'علی محمدی'},
        //         id: '',
        //         profilePictureUrl: ''
        //     },
        //     id: ''
        // },
        // { type: 'EXPENSE_APPROVAL', title: 'تایید هزینه "خرید سرور"', id: '۲,۵۰۰,۰۰۰ تومان' },
    ],
    myRecentActivity: [
        // {
        //     type: 'TASK_COMPLETED', title: 'شما تسک "رفع باگ‌های گزارش شده" را تکمیل کردید.',
        //     id: ''
        // },
        // {
        //     type: 'KUDOS_RECEIVED', sourceUser: {
        //         fullName: {fa: 'سارا رضایی'},
        //         id: '',
        //         profilePictureUrl: ''
        //     }, title: 'برای کمک در حل باگ دیتابیس، ممنونم!',
        //     id: ''
        // },
        // {
        //     type: 'COMMENT_ADDED', title: 'شما در پست "معرفی قابلیت‌های جدید" نظر دادید.',
        //     id: ''
        // },
    ],
    notifications: [
        // {
        //     type: 'MENTION', title: 'علی محمدی شما را در تسک #۱۲۵ منشن کرد.',
        //     id: ''
        // },
        // {
        //     type: 'NEW_MEMBER', title: 'رضا امینی به تیم فرانت‌اند پیوست.',
        //     id: ''
        // },
    ],
    // quickAccess: [],
    // activityFeed: [], // This is intentionally left empty as it's moved to the Collaboration Hub.
});


export const useDashboardData = () => {
    const { state: {activeContext, language} } = useAppContext();
    const t = useTranslator(language)
    const notifier = useNotifier();

    // --- STATE MANAGEMENT ---
    const [dashboardData, setDashboardData] = useState<DashboardAPIResponse | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    // --- DATA FETCHING ---
    const fetchData = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            // Using the predefined method from our apiClient, which calls GET /reporting/dashboard
            // const response = await apiClient.getDashboardData({
            //     contextType: activeContext.type,
            //     contextId: activeContext.id,
            // });

            // setDashboardData(response.data);
            setDashboardData(getMockDashboardData());
        } catch (err) {
            setError(t('errors.fetchDashboardFailed'));
            notifier.show({message: t('errors.fetchDashboardFailed'), type: 'error'});
            console.error("Dashboard data fetch failed:", err);
        } finally {
            setIsLoading(false);
        }
    }, [activeContext, t, notifier]);

    useEffect(() => {
        fetchData();
    }, []);

    return {
        dashboardData,
        isLoading,
        error,
        refresh: fetchData, // Expose a refresh function
    };
};