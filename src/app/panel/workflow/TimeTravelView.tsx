/**
 * @file Time Travel View Component
 * @description This component provides the immersive, full-screen, "time-travel" experience for the
 * Workflow Hub. It features an infinite vertical scroll through time blocks (days), managed
 * by floating controls for zoom and navigation. It is designed to be a self-contained and
 * highly engaging view.
 * @version 1.0.0
 */
"use client";

import { useState, useCallback, useMemo, useRef } from 'react';
import { useAppContext } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import TimeBlock from "@/components/organisms/TimeBlock";
import { Task } from '@/types';
import TimelineControls, { ZoomLevel } from '@/components/organisms/TimelineControls';
import FloatingActionButton from "@/components/organisms/FloatingActionButton";

// ============================================================================
// SECTION: Mock Data & Helper Functions
// In a real app, this data would be fetched dynamically as the user scrolls.
// ============================================================================

const today = new Date();
const yesterday = new Date();
yesterday.setDate(today.getDate() - 1);
const tomorrow = new Date();
tomorrow.setDate(today.getDate() + 1);

const mockTasks: Task[] = [
    // Yesterday's Tasks
    { id: '1', title: { fa: 'بازبینی نهایی پروپوزال' }, status: 'DONE', createdAt: yesterday.toISOString() } as Task,
    // Today's Tasks
    { id: '2', title: { fa: 'جلسه با تیم طراحی' }, status: 'IN_PROGRESS', createdAt: today.toISOString() } as Task,
    { id: '3', title: { fa: 'پیاده‌سازی انیمیشن‌های صفحه اصلی' }, status: 'IN_PROGRESS', createdAt: today.toISOString() } as Task,
    // Tomorrow's Tasks
    { id: '4', title: { fa: 'آماده‌سازی دموی هفتگی' }, status: 'TODO', createdAt: tomorrow.toISOString() } as Task,
];

/**
 * @description Generates an array of dates centered around today.
 * @param count - The number of days to generate in the past and future.
 * @returns An array of Date objects.
 */
const getDays = (count = 15) => {
    const days = [];
    const today = new Date();
    for (let i = -count; i <= count; i++) {
        const date = new Date();
        date.setDate(today.getDate() + i);
        days.push(date);
    }
    return days;
};

// ============================================================================
// SECTION: Main Time Travel View Component
// ============================================================================

const TimeTravelView = () => {
    const { t } = useAppContext();
    const [zoomLevel, setZoomLevel] = useState<ZoomLevel>('day');
    const todayRef = useRef<HTMLDivElement>(null); // Ref to scroll to the 'today' block

    /**
     * @description Filters the master task list to find tasks for a specific date.
     */
    const getTasksForDate = (date: Date): Task[] => {
        return mockTasks.filter(task =>
            new Date(task.createdAt).toDateString() === date.toDateString()
        );
    };

    /**
     * @description Memoized computation of time blocks to display.
     * This will re-run only when the zoom level changes.
     */
    const timeBlocks = useMemo(() => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        switch (zoomLevel) {
            // Future cases for 'week' and 'month' can be added here.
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

    /**
     * @description Memoized callback for changing the zoom level.
     */
    const handleZoomChange = useCallback((level: ZoomLevel) => {
        setZoomLevel(level);
    }, []);

    /**
     * @description Memoized callback for smoothly scrolling to the current day.
     */
    const handleGoToToday = useCallback(() => {
        todayRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, []);

    return (
        <div className="h-full w-full fixed inset-0 flex flex-col bg-background">
            {/* Immersive Header */}
            <header className="flex justify-between items-center p-4 bg-background/80 backdrop-blur-sm z-10 shrink-0 border-b border-border">
                <h1 className="text-2xl font-black flex items-center gap-2">
                    <Icon name="Footprints" className="w-8 h-8 text-primary" />
                    <span>سفر در زمان</span>
                </h1>
                {/* A quick-add button can be placed here */}
            </header>

            {/* Infinite Scroll Container */}
            <main className="flex-1 w-full overflow-y-auto snap-y snap-mandatory no-scrollbar">
                {timeBlocks.map((block, index) => (
                    // Assign the ref to the 'today' block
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

            {/* Floating Action Button for creating tasks/events within this view */}
            <FloatingActionButton />

            {/* Floating Controls for navigation */}
            <TimelineControls
                currentZoom={zoomLevel}
                onZoomChange={handleZoomChange}
                onGoToToday={handleGoToToday}
            />
        </div>
    );
};

export default TimeTravelView;