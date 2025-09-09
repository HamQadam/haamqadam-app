/**
 * @file TimeBlock component.
 * @description Represents a single block of time (day, week, or month).
 * The header and content adapt based on the zoom level provided from the parent.
 * @version 2.0.0
 */
"use client";

import { motion } from 'framer-motion';
import { Task } from '@/types/tasks';
import Icon from '@/components/atoms/Icon';
import { ZoomLevel } from '../TimelineControls';

interface TimeBlockProps {
    startDate: Date;
    endDate: Date;
    tasks: Task[];
    zoomLevel: ZoomLevel;
    isCurrent?: boolean;
}

const TaskCard = ({ task }: { task: Task }) => (
    <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="bg-card/80 p-4 rounded-lg border border-border flex items-center gap-3 shadow-sm"
    >
        <Icon name="CircleCheck" className="w-5 h-5 text-success" />
        <p className="font-semibold">{task.title.fa}</p>
    </motion.div>
);

const TimeBlock = ({ startDate, endDate, tasks, zoomLevel, isCurrent = false }: TimeBlockProps) => {
    // --- Date Formatting ---
    const dayFormatter = new Intl.DateTimeFormat('fa-IR', { weekday: 'long' });
    const fullDateFormatter = new Intl.DateTimeFormat('fa-IR', { year: 'numeric', month: 'long', day: 'numeric' });
    const weekFormatter = new Intl.DateTimeFormat('fa-IR', { month: 'long', day: 'numeric' });
    const monthFormatter = new Intl.DateTimeFormat('fa-IR', { year: 'numeric', month: 'long' });

    const getHeaderContent = () => {
        switch (zoomLevel) {
            case 'week':
                return `هفته منتهی به ${weekFormatter.format(endDate)}`;
            case 'month':
                return monthFormatter.format(startDate);
            case 'day':
            default:
                return (
                    <>
                        <p className="text-lg font-bold">{dayFormatter.format(startDate)}</p>
                        <p className="text-sm">{fullDateFormatter.format(startDate)}</p>
                    </>
                );
        }
    };


    return (
        <div className="h-screen w-full flex flex-col p-4 snap-start">
            <div className={`p-4 rounded-xl mb-4 text-center ${isCurrent ? 'bg-primary text-primary-foreground shadow-lg' : 'bg-card'}`}>
                {getHeaderContent()}
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 p-2 no-scrollbar">
                {tasks.length > 0 ? (
                    tasks.map(task => <TaskCard key={task.id} task={task} />)
                ) : (
                    <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                        <Icon name="CalendarX2" className="w-12 h-12" />
                        <p className="mt-4 font-semibold">هیچ آیتمی برای این بازه زمانی وجود ندارد.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TimeBlock;