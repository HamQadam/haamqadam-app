/**
 * @file My Day Widget
 * @description An interactive widget for managing daily tasks and viewing events.
 * Refactored for live data, better animations, and consistent structure.
 * @version 3.0.0
 */
"use client";

import { Task, Event } from '@/types';
import { useAppContext } from "@/context/AppContext";
import SectionCard from '@/components/organisms/SectionCard';
import UserAvatar from '@/components/atoms/UserAvatar';
import Icon from '@/components/atoms/Icon';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, scale: 0.9 },
};

// TaskItem is now a pure component; its completion state is managed from the parent.
const TaskItem = ({ task, onToggle }: { task: Task; onToggle: (id: string) => void }) => {
    const { state: { language: currentLang } } = useAppContext();
    const isCompleted = task.status === 'DONE';

    return (
        <motion.div
            layout
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={() => onToggle(task.id)}
            className={`flex items-center p-3 rounded-lg cursor-pointer transition-all duration-300 ${isCompleted ? 'bg-muted/30' : 'bg-muted/80 hover:bg-card'}`}
        >
            <Icon name={isCompleted ? "CircleCheckBig" : "Circle"} className={`transition-colors ${isCompleted ? "text-success" : "text-muted-foreground group-hover:text-primary"}`} />
            <p className={`flex-1 mx-4 font-semibold transition-all ${isCompleted ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                {task.title[currentLang]}
            </p>
            {task.assignee && <UserAvatar user={task.assignee} size="sm" />}
        </motion.div>
    );
};

export const MyDayWidget = ({ initialTasks, events }: { initialTasks: Task[], events: Event[] }) => {
    const { t, state: { language: currentLang } } = useAppContext();
    const [tasks, setTasks] = useState(initialTasks);

    const handleToggleTask = (taskId: string) => {
        setTasks(currentTasks =>
            currentTasks.map(task =>
                task.id === taskId
                    ? { ...task, status: task.status === 'DONE' ? 'IN_PROGRESS' : 'DONE' }
                    : task
            )
        );
    };

    const uncompletedTasks = tasks?.filter(task => task.status !== 'DONE');

    return (
        <SectionCard>
            <h2 className="text-2xl font-bold mb-6">{t('dashboard.myDay.title')}</h2>

            <h3 className="font-semibold text-muted-foreground mb-3">{t('dashboard.myDay.tasks')}</h3>
            <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-3 mb-8">
                <AnimatePresence>
                    {uncompletedTasks?.length > 0 ? (
                        uncompletedTasks.map(task => <TaskItem key={task.id} task={task} onToggle={handleToggleTask} />)
                    ) : (
                        <motion.p variants={itemVariants} className="text-center text-muted-foreground py-4">{t('dashboard.myDay.noTasks')}</motion.p>
                    )}
                </AnimatePresence>
            </motion.div>

            <h3 className="font-semibold text-muted-foreground mb-3">{t('dashboard.myDay.events')}</h3>
            <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-4">
                {events.map(event => (
                    <motion.div
                        key={event.id}
                        variants={itemVariants}
                        className="flex items-center gap-4 group cursor-pointer p-2 -m-2 rounded-lg hover:bg-muted/50 transition-colors"
                    >
                        <div className="w-16 text-center bg-primary/10 text-primary p-2 rounded-lg font-bold group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                            <p className="text-lg">{event.startTime}</p>
                        </div>
                        <div>
                            <p className="font-bold text-foreground">{event.title[currentLang]}</p>
                            <p className="text-sm text-muted-foreground">{t('actions.viewDetails')}</p>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </SectionCard>
    );
};