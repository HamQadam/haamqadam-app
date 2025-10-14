// src/app/panel/tasks/TaskListPage.presentational.tsx
"use client";
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import Icon from '@/components/atoms/Icon';
import UserAvatar from '@/components/atoms/UserAvatar';
import SectionCard from "../../../../../components/organisms/cards/SectionCard";
import Button from '@/components/atoms/Button';
import StatusBadge from '@/components/molecules/StatusBadge';
import { TaskListPageProps } from '@/types/tasks';
import {useTranslator} from "@/lib/useTranslator";

const TaskListPage = ({ tasks, onViewTask, onNewTask }: TaskListPageProps) => {
    const { state: { language: currentLang } } = useAppContext();
    const t = useTranslator(currentLang);
    return (
        <>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-black">{t('sidebar.tasks')}</h1>
                <Button variant="special" iconName="Plus" onClick={onNewTask}>{t('board.newTask')}</Button>
            </div>
            <div className="list-filters">{/* ... Filter buttons with onFilterChange ... */}</div>
            <SectionCard className="!p-2">
                <div className="list-header list-row">{/* ... Headers ... */}</div>
                <motion.div layout className="mt-2">
                    <AnimatePresence>
                        {tasks.map(task => (
                            <motion.div key={task.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, x: -20 }} className="list-row hover:bg-muted">
                                <div className="col-span-6 font-bold text-foreground">{task.title[currentLang]}</div>
                                <div className="col-span-2">{task.assignee ? <UserAvatar user={task.assignee} size="sm" /> : <span className="text-muted-foreground">-</span>}</div>
                                <div className="col-span-2 flex justify-center"><StatusBadge status={task.status as any} domain="tasks" /></div>
                                <div className="col-span-2 flex justify-end">
                                    <Button onClick={() => onViewTask(task)} size="icon" variant="ghost"><Icon name="Eye" /></Button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </SectionCard>
        </>
    );
};
export default TaskListPage;