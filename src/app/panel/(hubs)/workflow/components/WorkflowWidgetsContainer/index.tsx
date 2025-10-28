/**
 * @file WorkflowWidgetsContainer component.
 * @version 3.0.0
 * @description A fully theme-aware and animated container for displaying tasks and achievements.
 */
"use client";

import Icon from '@/components/atoms/Icon';
import { motion, AnimatePresence } from 'framer-motion';
import { I18nString } from "@/types";
import { useMemo } from 'react';

// Mock data with dates
interface Task {
    id: string;
    title: I18nString;
    status: 'TODO' | 'IN_PROGRESS' | 'DONE';
    date: Date;
}
const mockTasks: Task[] = [
    { id: '1', title: { fa: 'طراحی مجدد صفحه اصلی' }, status: 'IN_PROGRESS', date: new Date(2025, 7, 15) },
    { id: '2', title: { fa: 'رفع باگ‌های بخش احراز هویت' }, status: 'IN_PROGRESS', date: new Date(2025, 7, 20) },
    { id: '3', title: { fa: 'برنامه‌ریزی برای اسپرینت بعدی' }, status: 'TODO', date: new Date(2025, 8, 5) },
    { id: '4', title: { fa: 'بازبینی کدهای تیم بک‌اند' }, status: 'DONE', date: new Date(2025, 6, 28) },
    { id: '5', title: { fa: 'آماده‌سازی دموی مهرماه' }, status: 'TODO', date: new Date(2025, 9, 1) },
];

const mockAchievements = [
    { id: 'a1', title: 'پروژه آلفا با موفقیت لانچ شد!', date: new Date(2025, 6, 20) },
];

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
};

const TaskCard = ({ task }: { task: Task }) => {
    const statusIcons = {
        TODO: <Icon name="Circle" className="text-warning" />,
        IN_PROGRESS: <Icon name="History" className="text-info animate-spin-slow" />,
        DONE: <Icon name="CircleCheck" className="text-success" />,
    };

    return (
        <motion.div
            layout
            variants={itemVariants}
            className="flex items-center p-4 bg-muted rounded-lg gap-4"
        >
            {statusIcons[task.status]}
            <p className="flex-1 font-semibold text-foreground">{task.title.fa}</p>
            <div className="flex -space-x-2">
                <img src="https://i.pravatar.cc/150?u=sara" className="w-6 h-6 rounded-full border-2 border-background" alt="avatar" />
            </div>
        </motion.div>
    );
};

interface WorkflowWidgetsContainerProps {
    selectedDate: Date;
}

const WorkflowWidgetsContainer = ({ selectedDate }: WorkflowWidgetsContainerProps) => {
    const isPast = selectedDate < new Date(2025, 7, 1);
    const isFuture = selectedDate > new Date(2025, 7, 1);

    const filteredTasks = useMemo(() => {
        return mockTasks.filter(task =>
            task.date.getFullYear() === selectedDate.getFullYear() &&
            task.date.getMonth() === selectedDate.getMonth()
        );
    }, [selectedDate]);

    const filteredAchievements = useMemo(() => {
        return mockAchievements.filter(ach =>
            ach.date.getFullYear() === selectedDate.getFullYear() &&
            ach.date.getMonth() === selectedDate.getMonth()
        );
    }, [selectedDate]);


    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={selectedDate.toString()}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
            >
                <div className="mb-8">
                    <h2 className="workflow-widget-header">
                        <Icon name="ListChecks" />
                        {isFuture ? "وظایف آینده" : isPast ? "وظایf انجام‌شده" : "وظایف من"}
                    </h2>
                    <motion.div layout className="space-y-3">
                        <AnimatePresence>
                            {filteredTasks.length > 0 ? (
                                filteredTasks.map(task => <TaskCard key={task.id} task={task} />)
                            ) : (
                                <motion.p variants={itemVariants} className="text-muted-foreground text-center py-4">
                                    هیچ وظیفه‌ای برای این ماه یافت نشد.
                                </motion.p>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>

                <AnimatePresence>
                    {isPast && filteredAchievements.length > 0 && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.5, ease: 'easeInOut' }}
                            className="overflow-hidden"
                        >
                            <div className="mb-8">
                                <h2 className="workflow-widget-header">
                                    <Icon name="Trophy" />
                                    دستاوردهای گذشته
                                </h2>
                                <div className="space-y-3">
                                    {filteredAchievements.map(ach => (
                                        <motion.div key={ach.id} variants={itemVariants} className="flex items-center p-4 bg-warning/10 text-warning rounded-lg gap-4">
                                            <Icon name="Star" className="fill-warning" />
                                            <p className="font-semibold">{ach.title}</p>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </AnimatePresence>
    );
};

export default WorkflowWidgetsContainer;