/**
 * @file Workflow Hub Page.
 * @description This page is redesigned as a mobile-first, "infinite reel" timeline.
 * The entire page is a scrollable canvas of time, allowing users to fluidly navigate
 * through their work history and future plans.
 * @version 3.0.0
 */
"use client";

import { useAppContext } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import TimeBlock from "@/components/organisms/TimeBlock";
import { Task } from '@/types';

// --- Mock Data ---
// In a real app, this data would be fetched dynamically as the user scrolls.
const today = new Date();
const yesterday = new Date();
yesterday.setDate(today.getDate() - 1);
const tomorrow = new Date();
tomorrow.setDate(today.getDate() + 1);

const mockTasks: Task[] = [
    // Yesterday's Tasks
    { id: '1', title: { fa: 'بازبینی نهایی پروپوزال', en: '', ar: '' }, status: 'DONE', createdAt: yesterday.toISOString() } as Task,

    // Today's Tasks
    { id: '2', title: { fa: 'جلسه با تیم طراحی', en: '', ar: '' }, status: 'IN_PROGRESS', createdAt: today.toISOString() } as Task,
    { id: '3', title: { fa: 'پیاده‌سازی انیمیشن‌های صفحه اصلی', en: '', ar: '' }, status: 'IN_PROGRESS', createdAt: today.toISOString() } as Task,

    // Tomorrow's Tasks
    { id: '4', title: { fa: 'آماده‌سازی دموی هفتگی', en: '', ar: '' }, status: 'TODO', createdAt: tomorrow.toISOString() } as Task,
];

const WorkflowHubPage = () => {
    const { t } = useAppContext();

    const getTasksForDate = (date: Date): Task[] => {
        return mockTasks.filter(task =>
            new Date(task.createdAt).toDateString() === date.toDateString()
        );
    };

    const timeBlocks = [
        { date: yesterday, tasks: getTasksForDate(yesterday) },
        { date: today, tasks: getTasksForDate(today), isToday: true },
        { date: tomorrow, tasks: getTasksForDate(tomorrow) },
    ];

    return (
        <div className="h-full w-full fixed inset-0 flex flex-col">
            {/* Header */}
            <header className="flex justify-between items-center p-4 bg-background/80 backdrop-blur-sm z-10 shrink-0">
                <h1 className="text-2xl font-black flex items-center gap-2">
                    <Icon name="Footprints" className="w-8 h-8 text-primary" />
                    <span>{t('sidebar.workflowHub')}</span>
                </h1>
                {/* TimelineControls will go here in the next step */}
                <button className="p-2 rounded-full hover:bg-muted">
                    <Icon name="CalendarDays" />
                </button>
            </header>

            {/* Infinite Scroll Container */}
            <main className="flex-1 w-full overflow-y-auto snap-y snap-mandatory">
                {timeBlocks.map((block, index) => (
                    <TimeBlock
                        key={index}
                        date={block.date}
                        tasks={block.tasks}
                        isToday={block.isToday}
                    />
                ))}
            </main>
        </div>
    );
};

export default WorkflowHubPage;