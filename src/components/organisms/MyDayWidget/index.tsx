/**
 * @file MyDayWidget Component
 * @description A stateless, fully controlled presentational component for displaying a user's daily tasks and events.
 * It receives all data and event handlers via props, making it highly reusable and testable.
 * @version 4.0.0
 */
"use client";

import { Event } from '@/types';
import { useAppContext } from "@/context/AppContext";
import SectionCard from '@/components/organisms/SectionCard';
import UserAvatar from '@/components/atoms/UserAvatar';
import Icon from '@/components/atoms/Icon';
import { motion, AnimatePresence } from 'framer-motion';
import React from 'react';
import {Task} from "@/types/tasks";
import {useTranslator} from "@/lib/useTranslator";

// ============================================================================
// SECTION: Animation Variants
// ============================================================================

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

// ============================================================================
// SECTION: Sub-Components (Pure Presentational Components)
// ============================================================================

/**
 * @interface TaskItemProps
 * @description Props for the TaskItem component.
 */
interface TaskItemProps {
    /** The task object to display. */
    task: Task;
    /** Callback function triggered when the task item is clicked to toggle its status. */
    onToggle: (id: string) => void;
}

/**
 * @description Renders a single task item. It is a pure component that derives its state from props.
 * @param {TaskItemProps} props The component props.
 * @returns {React.ReactElement}
 */
const TaskItem = React.memo(({ task, onToggle }: TaskItemProps) => {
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
});
TaskItem.displayName = 'TaskItem';

/**
 * @interface EventItemProps
 * @description Props for the EventItem component.
 */
interface EventItemProps {
    /** The event object to display. */
    event: Event;
    /** Callback function triggered when the event item is clicked. */
    onClick: (id: string) => void;
}

/**
 * @description Renders a single event item.
 * @param {EventItemProps} props The component props.
 * @returns {React.ReactElement}
 */
const EventItem = React.memo(({ event, onClick }: EventItemProps) => {
    const { state: { language: currentLang } } = useAppContext();
    const t = useTranslator(currentLang)

    return (
        <motion.div
            key={event.id}
            variants={itemVariants}
            onClick={() => onClick(event.id)}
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
    );
});
EventItem.displayName = 'EventItem';


// ============================================================================
// SECTION: Main Widget Component
// ============================================================================

/**
 * @interface MyDayWidgetProps
 * @description Props for the main MyDayWidget component.
 */
export interface MyDayWidgetProps {
    /** An array of task objects to be displayed. */
    tasks: Task[];
    /** An array of event objects for the day. */
    events: Event[];
    /** Callback function to handle toggling the completion status of a task. */
    onToggleTask: (taskId: string) => void;
    /** Callback function to handle clicking on an event for more details. */
    onEventClick: (eventId: string) => void;
    /** A flag to indicate if the data is currently being loaded. */
    isLoading?: boolean;
}

/**
 * @description A presentational widget for the "My Day" section of the dashboard.
 * It is fully controlled by its parent component.
 * @param {MyDayWidgetProps} props The component props.
 * @returns {React.ReactElement}
 */
export const MyDayWidget = ({ tasks, events, onToggleTask, onEventClick, isLoading = false }: MyDayWidgetProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language)

    // The component no longer holds state. It computes everything from props.
    const uncompletedTasks = tasks?.filter(task => task.status !== 'DONE');

    return (
        <SectionCard>
            <h2 className="text-2xl font-bold mb-6">{t('dashboard.myDay.title')}</h2>

            {/* Tasks Section */}
            <h3 className="font-semibold text-muted-foreground mb-3">{t('dashboard.myDay.tasks')}</h3>
            <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-3 mb-8 min-h-[80px]">
                <AnimatePresence>
                    {isLoading ? (
                        <div className="flex justify-center items-center h-full">
                            <Icon name="Loader" className="animate-spin text-primary" />
                        </div>
                    ) : uncompletedTasks?.length > 0 ? (
                        uncompletedTasks.map(task => (
                            <TaskItem key={task.id} task={task} onToggle={onToggleTask} />
                        ))
                    ) : (
                        <motion.p variants={itemVariants} className="text-center text-muted-foreground py-4">{t('dashboard.myDay.noTasks')}</motion.p>
                    )}
                </AnimatePresence>
            </motion.div>

            {/* Events Section */}
            <h3 className="font-semibold text-muted-foreground mb-3">{t('dashboard.myDay.events')}</h3>
            <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-4 min-h-[80px]">
                <AnimatePresence>
                    {isLoading ? (
                        <div className="flex justify-center items-center h-full">
                            <Icon name="Loader" className="animate-spin text-primary" />
                        </div>
                    ) : events?.length > 0 ? (
                        events.map(event => (
                            <EventItem key={event.id} event={event} onClick={onEventClick} />
                        ))
                    ) : (
                        <motion.p variants={itemVariants} className="text-center text-muted-foreground py-4">{t('dashboard.myDay.noEvents')}</motion.p>
                    )}
                </AnimatePresence>
            </motion.div>
        </SectionCard>
    );
};