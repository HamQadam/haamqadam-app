/**
 * @file TimeBlock component.
 * @description Represents a single, visually distinct block of time (e.g., a day)
 * within the InfiniteTimeline. It displays a date header and contains all relevant
 * items like tasks and events for that period. This is the "Reel" of the timeline.
 * @version 1.0.0
 */
"use client";

import { motion } from 'framer-motion';
import { Task } from '@/types';
import Icon from '@/components/atoms/Icon';

interface TimeBlockProps {
    date: Date;
    tasks: Task[];
    isToday?: boolean;
}

const TaskCard = ({ task }: { task: Task }) => (
    <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="bg-card/80 p-4 rounded-lg border border-border flex items-center gap-3 shadow-sm"
    >
        <Icon name="CircleCheck" className="w-5 h-5 text-green-500" />
        <p className="font-semibold">{task.title.fa}</p>
    </motion.div>
);

const TimeBlock = ({ date, tasks, isToday = false }: TimeBlockProps) => {
    const dayFormatter = new Intl.DateTimeFormat('fa-IR', { weekday: 'long' });
    const fullDateFormatter = new Intl.DateTimeFormat('fa-IR', { year: 'numeric', month: 'long', day: 'numeric' });

    return (
        <div className="h-screen w-full flex flex-col p-4 snap-start">
            {/* Date Header */}
            <div className={`p-4 rounded-xl mb-4 text-center ${isToday ? 'bg-primary text-primary-foreground' : 'bg-card'}`}>
                <p className="text-lg font-bold">{dayFormatter.format(date)}</p>
                <p className="text-sm">{fullDateFormatter.format(date)}</p>
            </div>

            {/* Tasks Container */}
            <div className="flex-1 overflow-y-auto space-y-3 p-2 no-scrollbar">
                {tasks.length > 0 ? (
                    tasks.map(task => <TaskCard key={task.id} task={task} />)
                ) : (
                    <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                        <Icon name="CalendarX2" className="w-12 h-12" />
                        <p className="mt-4 font-semibold">هیچ آیتمی برای این روز وجود ندارد.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TimeBlock;