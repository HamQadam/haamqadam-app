/**
 * @file Home Dashboard Page
 * @description The central hub for a logged-in user, orchestrating a collection of dynamic and interactive widgets.
 * @version 3.0.0
 */

"use client";

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import { DashboardData, I18nString } from '@/types';
import LoadingComponent from '@/components/organisms/LoadingComponent';
import { ProjectSummaryWidget } from '@/components/organisms/Dashboard/ProjectSummaryWidget';
import { ActivityFeedWidget } from '@/components/organisms/Dashboard/ActivityFeedWidget';
import { MyDayWidget } from "@/components/organisms/MyDayWidget";
import { useRouter } from "next/navigation";
import Icon from "@/components/atoms/Icon";

const WelcomeHeader = ({ name }: { name: string }) => {
    const { t } = useAppContext();
    const [greeting, setGreeting] = useState('');

    useEffect(() => {
        const hour = new Date().getHours();
        if (hour < 12) setGreeting(t('dashboard.greetings.morning'));
        else if (hour < 18) setGreeting(t('dashboard.greetings.afternoon'));
        else setGreeting(t('dashboard.greetings.evening'));
    }, [t]);

    return (
        <div className="mb-8">
            <h1 className="text-4xl font-black mb-2">
                {greeting}, <span className="gradient-text">{name}!</span>
            </h1>
            <p className="text-lg text-muted-foreground">{t('dashboard.tagline')}</p>
        </div>
    );
};

const QuickAccess = () => {
    const { t } = useAppContext();
    const router = useRouter();
    const actions = [
        { label: t('dashboard.quickAccess.newTask'), icon: 'Plus', path: '/panel/board' },
        { label: t('dashboard.quickAccess.newPost'), icon: 'FilePlus', path: '/panel/content' },
        { label: t('dashboard.quickAccess.timelines'), icon: 'CalendarClock', path: '/panel/timelines' },
    ];
    return (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            {actions.map(action => (
                <motion.button
                    key={action.label}
                    onClick={() => router.push(action.path)}
                    className="section-card !p-4 flex flex-col items-center justify-center gap-2 text-center hover:border-primary hover:-translate-y-1 transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <Icon name={action.icon as any} className="w-8 h-8 text-primary" />
                    <span className="font-semibold text-foreground">{action.label}</span>
                </motion.button>
            ))}
        </div>
    );
};


// Mock Data for demonstration
const mockDashboardData: DashboardData = {
    myDay: {
        upcomingTasks: [
            {
                id: 't1',
                title: {
                    fa: 'طراحی صفحه لاگین جدید',
                    en: 'Design new login page',
                    ar: 'تصميم صفحة تسجيل الدخول الجديدة'
                },
                priority: 'HIGH',
                assignee: {
                    fullName: {fa: 'سارا رضایی', en: 'Sara Rezaei', ar: 'سارة رضائي'},
                    profilePictureUrl: 'https://i.pravatar.cc/150?u=sara',
                    id: ''
                },
                status: 'TODO',
                project: {
                    id: '',
                    name: undefined
                },
                createdAt: '',
                updatedAt: ''
            },
            {
                id: 't2',
                title: {
                    fa: 'پیاده‌سازی API احراز هویت',
                    en: 'Implement authentication API',
                    ar: 'تطبيق واجهة برمجة تطبيقات المصادقة'
                },
                priority: 'HIGH',
                assignee: {
                    fullName: {fa: 'علی محمدی', en: 'Ali Mohammadi', ar: 'علي محمدي'},
                    profilePictureUrl: '',
                    id: ''
                },
                status: 'TODO',
                project: {
                    id: '',
                    name: undefined
                },
                createdAt: '',
                updatedAt: ''
            },
            {
                id: 't3',
                title: {fa: 'آماده‌سازی دموی هفتگی', en: 'Prepare for weekly demo', ar: 'التحضير للعرض الأسبوعي'},
                priority: 'MEDIUM',
                assignee: {
                    fullName: {fa: 'مریم حسینی', en: 'Maryam Hosseini', ar: 'مريم حسيني'},
                    id: '',
                    profilePictureUrl: ''
                },
                status: 'TODO',
                project: {
                    id: '',
                    name: undefined
                },
                createdAt: '',
                updatedAt: ''
            },
        ],
        upcomingEvents: [
            {
                id: 'e1',
                title: {fa: 'جلسه روزانه استندآپ', en: 'Daily Standup Meeting', ar: 'الاجتماع اليومي'},
                startTime: '09:00',
                description: '',
                endTime: '',
                location: '',
                creator: undefined
            },
            {
                id: 'e2',
                title: {
                    fa: 'مرور کد تیم بک‌اند',
                    en: 'Backend Team Code Review',
                    ar: 'مراجعة كود فريق الواجهة الخلفية'
                },
                startTime: '11:30',
                description: '',
                endTime: '',
                location: '',
                creator: undefined
            },
        ]
    },
    quickAccess: ['CREATE_TASK', 'CREATE_POST', 'VIEW_TIMELINES'],
    projectSummaries: [
        {
            id: 'p1',
            title: { fa: 'پروژه کوانتوم', en: 'Project Quantum', ar: 'مشروع كوانتوم' },
            progress: 75
        },
        {
            id: 'p2',
            title: { fa: 'کمپین بازاریابی پاییز', en: 'Fall Marketing Campaign', ar: 'حملة الخريف التسويقية' },
            progress: 40
        },
        {
            id: 'p3',
            title: { fa: 'زیرساخت جدید سرور', en: 'New Server Infrastructure', ar: 'بنية تحتية جديدة للخادم' },
            progress: 90
        }
    ],
    activityFeed: [
        {
            type: 'NEW_KUDOS',
            data: {
                giver: { fullName: { fa: 'علی محمدی', en: 'Ali Mohammadi', ar: 'علي محمدي' } },
                receiver: { fullName: { fa: 'سارا رضایی', en: 'Sara Rezaei', ar: 'سارة رضائي' } },
                message: 'عالی بود! مشکل رو سریع حل کردی.'
            }
        },
        {
            type: 'NEW_MEMBER',
            data: {
                user: { fullName: { fa: 'رضا امینی', en: 'Reza Amini', ar: 'رضا أميني' } },
                teamName: 'Frontend'
            }
        }
    ]
};


const HomePage = () => {
    const { state } = useAppContext();
    const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Mock data fetching
        setTimeout(() => {
            setDashboardData(mockDashboardData);
            setIsLoading(false);
        }, 300);
    }, []);

    if (isLoading || !state.user || !dashboardData) {
        return <LoadingComponent />;
    }

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };
    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1 }
    };

    return (
        <motion.div initial="hidden" animate="visible" variants={containerVariants}>
            <motion.div variants={itemVariants}>
                <WelcomeHeader name={state.user.fullName?.[state.language as keyof I18nString] || ''} />
            </motion.div>

            <motion.div variants={itemVariants}>
                <QuickAccess />
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                <motion.div className="lg:col-span-2 space-y-8" variants={itemVariants}>
                    <MyDayWidget tasks={dashboardData.myDay.upcomingTasks} events={dashboardData.myDay.upcomingEvents} />
                    <ProjectSummaryWidget projects={dashboardData.projectSummaries} />
                </motion.div>

                <motion.div className="lg:col-span-1 space-y-8" variants={itemVariants}>
                    <ActivityFeedWidget items={dashboardData.activityFeed as any} />
                </motion.div>
            </div>
        </motion.div>
    );
};

export default HomePage;