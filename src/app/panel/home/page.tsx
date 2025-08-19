/**
 * @file Home Dashboard Page.
 * This is the central hub for a logged-in user, providing a summary of tasks, upcoming events, and recent activity.
 * @version 1.0.0
 */

"use client";

import { useAppContext } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import SectionCard from "@/components/organisms/SectionCard";
import { I18nString } from "@/types";

// Mock Data - Replace with API calls
const mockUpcomingTasks = [
    { id: 't1', title: { fa: 'طراحی صفحه لاگین جدید', en: 'Design new login page', ar: '' } },
    { id: 't2', title: { fa: 'پیاده‌سازی API احراز هویت', en: 'Implement authentication API', ar: '' } },
    { id: 't3', title: { fa: 'آماده‌سازی دموی هفتگی', en: 'Prepare for weekly demo', ar: '' } },
];

const mockUpcomingEvents = [
    { id: 'e1', title: 'جلسه روزانه استندآپ', time: '۰۹:۰۰ صبح' },
    { id: 'e2', title: 'مرور کد تیم بک‌اند', time: '۱۱:۳۰ صبح' },
];

const HomePage = () => {
    const { state } = useAppContext();

    if (!state.user) {
        return null; // Or a loading state
    }

    return (
        <div>
            <h1 className="text-4xl font-black mb-2">
                خوش آمدی، <span className="gradient-text">{state.user.fullName?.[state.language as keyof I18nString]}!</span>
            </h1>
            <p className="text-lg text-text-secondary mb-8">خلاصه فعالیت‌های امروز شما.</p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main content area */}
                <div className="lg:col-span-2 space-y-8">
                    <SectionCard>
                        <h2 className="text-2xl font-bold mb-4">تسک‌های پیش رو</h2>
                        <div className="space-y-3">
                            {mockUpcomingTasks.map(task => (
                                <div key={task.id} className="flex items-center p-3 bg-bg-tertiary rounded-lg">
                                    <Icon name="Circle" className="w-5 h-5 text-text-secondary" />
                                    <p className="flex-1 mx-4 font-semibold">{task.title.fa}</p>
                                    <button className="p-2 rounded-full hover:bg-bg-secondary">
                                        <Icon name="MessageSquareMore" className="w-5 h-5" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </SectionCard>
                    <SectionCard>
                        <h2 className="text-2xl font-bold mb-4">گزارشات اخیر</h2>
                        <p className="text-text-secondary">نمودارها و خلاصه‌ای از عملکرد اخیر در اینجا نمایش داده خواهد شد.</p>
                    </SectionCard>
                </div>

                {/* Sidebar area */}
                <div className="lg:col-span-1 space-y-8">
                    <SectionCard>
                        <h2 className="text-2xl font-bold mb-4">رویدادهای امروز</h2>
                        <div className="space-y-4">
                            {mockUpcomingEvents.map(event => (
                                <div key={event.id} className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex flex-col items-center justify-center font-bold">
                                        <span>{event.time.split(':')[0]}</span>
                                        <span className="text-xs">{event.time.split(' ')[1]}</span>
                                    </div>
                                    <div>
                                        <p className="font-bold">{event.title}</p>
                                        <p className="text-sm text-text-secondary">مشاهده جزئیات</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </SectionCard>
                </div>
            </div>
        </div>
    );
};

export default HomePage;