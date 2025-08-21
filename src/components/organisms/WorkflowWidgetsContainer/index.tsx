/**
 * @file WorkflowWidgetsContainer component.
 * @description This component is now dynamic. It receives a selectedDate prop and filters
 * the displayed widgets and their content accordingly. It uses AnimatePresence to create
 * fluid transitions as the user "travels through time".
 * @version 2.0.0
 */

"use client";

import Icon from '@/components/atoms/Icon';
import { motion, AnimatePresence } from 'framer-motion';
import { I18nString } from "@/types";
import { useMemo } from 'react';

// Mock data with dates
const mockTasks: Task[] = [
    { id: '1', title: { fa: 'طراحی مجدد صفحه اصلی', ar: '', en: '' }, status: 'IN_PROGRESS', date: new Date(2025, 7, 15) },
    { id: '2', title: { fa: 'رفع باگ‌های بخش احراز هویت', ar: '', en: ''  }, status: 'IN_PROGRESS', date: new Date(2025, 7, 20) },
    { id: '3', title: { fa: 'برنامه‌ریزی برای اسپرینت بعدی', ar: '', en: ''  }, status: 'TODO', date: new Date(2025, 8, 5) },
    { id: '4', title: { fa: 'بازبینی کدهای تیم بک‌اند', ar: '', en: ''  }, status: 'DONE', date: new Date(2025, 6, 28) },
    { id: '5', title: { fa: 'آماده‌سازی دموی مهرماه', ar: '', en: ''  }, status: 'TODO', date: new Date(2025, 9, 1) },
];

const mockAchievements = [
    { id: 'a1', title: 'پروژه آلفا با موفقیت لانچ شد!', date: new Date(2025, 6, 20) },
];

interface Task {
    id: string;
    title: I18nString;
    status: 'TODO' | 'IN_PROGRESS' | 'DONE';
    date: Date;
}

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
};

const TaskCard = ({ task }: { task: Task }) => {
    const statusIcons = {
        TODO: <Icon name="Circle" className="text-yellow-500" />,
        IN_PROGRESS: <Icon name="History" className="text-blue-500 animate-spin-slow" />,
        DONE: <Icon name="CircleCheck" className="text-green-500" />,
    };

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="flex items-center p-4 bg-bg-tertiary rounded-lg gap-4"
        >
            {statusIcons[task.status]}
            <p className="flex-1 font-semibold">{task.title.fa}</p>
            <div className="flex -space-x-2">
                <img src="https://i.pravatar.cc/150?u=sara" className="w-6 h-6 rounded-full border-2 border-bg-secondary" alt="avatar" />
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
        <div className="p-4 sm:p-6 md:p-8">
            <AnimatePresence mode="wait">
                <motion.div
                    key={selectedDate.toString()} // Change key to trigger animation
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -30 }}
                    transition={{ duration: 0.4, ease: 'easeInOut' }}
                >
                    {/* Widget: My Tasks (Always visible but content changes) */}
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                            <Icon name="ListChecks" />
                            {isFuture ? "وظایف آینده" : isPast ? "وظایف انجام‌شده" : "وظایف من"}
                        </h2>
                        <motion.div layout className="space-y-3">
                            <AnimatePresence>
                                {filteredTasks.length > 0 ? (
                                    filteredTasks.map(task => <TaskCard key={task.id} task={task} />)
                                ) : (
                                    <motion.p variants={itemVariants} className="text-text-secondary text-center py-4">
                                        هیچ وظیفه‌ای برای این ماه یافت نشد.
                                    </motion.p>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    </div>

                    {/* Widget: Achievements (Only visible in the past) */}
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
                                    <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                        <Icon name="Trophy" />
                                        دستاوردهای گذشته
                                    </h2>
                                    <div className="space-y-3">
                                        {filteredAchievements.map(ach => (
                                            <motion.div key={ach.id} variants={itemVariants} className="flex items-center p-4 bg-yellow-500/10 text-yellow-300 rounded-lg gap-4">
                                                <Icon name="Star" className="fill-yellow-400" />
                                                <p className="font-semibold">{ach.title}</p>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Widget: Goals (Could be visible in the future) */}
                </motion.div>
            </AnimatePresence>
        </div>
    );
};

export default WorkflowWidgetsContainer;