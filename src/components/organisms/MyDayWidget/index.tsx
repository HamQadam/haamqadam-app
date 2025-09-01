/**
 * @file My Day Widget
 * @description An interactive widget for managing daily tasks and viewing events.
 * @version 2.0.0
 */
"use client";

import { useState } from 'react';
import { Task, Event } from '@/types';
import { useAppContext } from "@/context/AppContext";
import SectionCard from '@/components/organisms/SectionCard';
import UserAvatar from '@/components/atoms/UserAvatar';
import Icon from '@/components/atoms/Icon';
import { motion, AnimatePresence } from 'framer-motion';

const TaskItem = ({ task }: { task: Task }) => {
    const { state: { language: currentLang } } = useAppContext();
    const [isCompleted, setIsCompleted] = useState(false);

    return (
        <motion.div
            layout
            initial={{ opacity: 1 }}
            animate={{ opacity: isCompleted ? 0.5 : 1 }}
            className="flex items-center p-3 bg-muted/50 rounded-lg cursor-pointer"
            onClick={() => setIsCompleted(!isCompleted)}
        >
            <Icon name={isCompleted ? "CircleCheckBig" : "Circle"} className={`transition-colors ${isCompleted ? "text-success" : "text-muted-foreground hover:text-primary"}`} />
            <p className={`flex-1 mx-4 font-semibold transition-all ${isCompleted ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                {task.title[currentLang]}
            </p>
            {task.assignee && <UserAvatar user={task.assignee} size="sm" />}
        </motion.div>
    );
};

export const MyDayWidget = ({ tasks, events }: { tasks: Task[], events: Event[] }) => {
    const { t, state: { language: currentLang } } = useAppContext();

    return (
        <SectionCard>
            <h2 className="text-2xl font-bold mb-6">{t('dashboard.myDay.title')}</h2>

            <h3 className="font-semibold text-muted-foreground mb-3">{t('dashboard.myDay.tasks')}</h3>
            <div className="space-y-3 mb-8">
                <AnimatePresence>
                    {tasks.map(task => <TaskItem key={task.id} task={task} />)}
                </AnimatePresence>
            </div>

            <h3 className="font-semibold text-muted-foreground mb-3">{t('dashboard.myDay.events')}</h3>
            <div className="space-y-4">
                {events.map(event => (
                    <div key={event.id} className="flex items-center gap-4 group cursor-pointer p-2 -m-2 rounded-lg hover:bg-muted/50 transition-colors">
                        <div className="w-16 text-center bg-primary/10 text-primary p-2 rounded-lg font-bold group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                            <p className="text-lg">{event.startTime}</p>
                        </div>
                        <div>
                            <p className="font-bold text-foreground">{event.title[currentLang]}</p>
                            <p className="text-sm text-muted-foreground">{t('actions.viewDetails')}</p>
                        </div>
                    </div>
                ))}
            </div>
        </SectionCard>
    );
};