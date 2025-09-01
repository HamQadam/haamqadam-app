/**
 * @file Workflow Hub Page
 * @description The definitive "time-travel" experience. A full-screen, immersive
 * vertical scrolling interface, now with rich, interactive TimeBlocks and a FAB.
 * @version 6.0.0
 */
"use client";

import { useState, useCallback, useMemo, useRef } from 'react';
import { useAppContext } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import TimeBlock from "@/components/organisms/TimeBlock";
import { Task } from '@/types';
import TimelineControls, { ZoomLevel } from '@/components/organisms/TimelineControls';
import FloatingActionButton from "@/components/organisms/FloatingActionButton";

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

// --- Helper Functions to Generate Time Ranges ---
const getDays = (count = 10) => {
    const days = [];
    const today = new Date();
    for (let i = -count; i <= count; i++) {
        const date = new Date();
        date.setDate(today.getDate() + i);
        days.push(date);
    }
    return days;
};

const WorkflowHubPage = () => {
    const { t } = useAppContext();
    const [zoomLevel, setZoomLevel] = useState<ZoomLevel>('day');
    const todayRef = useRef<HTMLDivElement>(null); // Ref for the 'today' block

    const getTasksForDate = (date: Date): Task[] => {
        return mockTasks.filter(task =>
            new Date(task.createdAt).toDateString() === date.toDateString()
        );
    };

    // const getTasksForRange = (startDate: Date, endDate: Date): Task[] => {
    //     return mockTasks.filter(task => {
    //         const taskDate = new Date(task.createdAt);
    //         return taskDate >= startDate && taskDate <= endDate;
    //     });
    // };

    const timeBlocks = useMemo(() => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        switch (zoomLevel) {
            // Add 'week' and 'month' cases here in the future
            case 'day':
            default:
                const days = getDays(15); // Generate 15 days past and future
                return days.map(day => {
                    day.setHours(0, 0, 0, 0);
                    return {
                        startDate: day,
                        endDate: day,
                        tasks: getTasksForDate(day),
                        isCurrent: day.getTime() === today.getTime(),
                    };
                });
        }
    }, [zoomLevel]);

    const handleZoomChange = useCallback((level: ZoomLevel) => {
        setZoomLevel(level);
    }, []);

    const handleGoToToday = useCallback(() => {
        todayRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, []);


    return (
        <div className="h-full w-full fixed inset-0 flex flex-col bg-background">
            {/* Header */}
            <header className="flex justify-between items-center p-4 bg-background/80 backdrop-blur-sm z-10 shrink-0 border-b border-border">
                <h1 className="text-2xl font-black flex items-center gap-2">
                    <Icon name="Footprints" className="w-8 h-8 text-primary" />
                    <span>{t('sidebar.workflowHub')}</span>
                </h1>
                <button className="p-2 rounded-full hover:bg-muted">
                    <Icon name="Plus" />
                </button>
            </header>

            {/* Infinite Scroll Container */}
            <main className="flex-1 w-full overflow-y-auto snap-y snap-mandatory">
                {timeBlocks.map((block, index) => (
                    <div key={index} ref={block.isCurrent ? todayRef : null}>
                        <TimeBlock
                            startDate={block.startDate}
                            endDate={block.endDate}
                            tasks={block.tasks}
                            zoomLevel={zoomLevel}
                            isCurrent={block.isCurrent}
                        />
                    </div>
                ))}
            </main>

            <FloatingActionButton /> {/* <-- افزودن دکمه جدید */}

            {/* Floating Controls */}
            <TimelineControls
                currentZoom={zoomLevel}
                onZoomChange={handleZoomChange}
                onGoToToday={handleGoToToday}
            />
        </div>
    );
};

export default WorkflowHubPage;