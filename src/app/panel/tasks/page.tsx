/**
 * @file Task List Page.
 * @description A feature-rich, interactive list view for all tasks with filtering and sorting.
 * @version 2.0.0
 */
"use client";

import { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import { Task, UserSummary } from '@/types';
import Icon from '@/components/atoms/Icon';
import LoadingComponent from '@/components/organisms/LoadingComponent';
import UserAvatar from '@/components/atoms/UserAvatar';
import TaskDetailModal from '@/components/organisms/TaskDetailModal';
import './tasks.css';
import SectionCard from "@/components/organisms/SectionCard";

// Mock Data
const mockTasks: Task[] = [
    { id: 'task-1', title: { fa: 'طراحی UI Kit جدید' }, status: 'TODO', priority: 'HIGH', assignee: { id: 'user-1', fullName: { fa: 'سارا رضایی' } } as UserSummary, createdAt: new Date(2025, 7, 20).toISOString() } as Task,
    { id: 'task-2', title: { fa: 'پیاده‌سازی صفحه لاگین' }, status: 'IN_PROGRESS', priority: 'HIGH', assignee: { id: 'user-2', fullName: { fa: 'علی محمدی' } } as UserSummary, createdAt: new Date(2025, 7, 18).toISOString() } as Task,
    { id: 'task-3', title: { fa: 'نوشتن مستندات API' }, status: 'IN_PROGRESS', priority: 'MEDIUM', assignee: null, createdAt: new Date(2025, 7, 15).toISOString() } as Task,
    { id: 'task-4', title: { fa: 'بازبینی کدهای بخش پروفایل' }, status: 'IN_REVIEW', priority: 'LOW', assignee: { id: 'user-1', fullName: { fa: 'سارا رضایی' } } as UserSummary, createdAt: new Date(2025, 7, 12).toISOString() } as Task,
    { id: 'task-5', title: { fa: 'رفع باگ‌های گزارش شده' }, status: 'DONE', priority: 'MEDIUM', assignee: { id: 'user-2', fullName: { fa: 'علی محمدی' } } as UserSummary, createdAt: new Date(2025, 7, 10).toISOString() } as Task,
];


const TaskListPage = () => {
    const { t, state: { language: currentLang } } = useAppContext();
    const [tasks, setTasks] = useState<Task[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedTask, setSelectedTask] = useState<Task | null>(null);
    const [filterStatus, setFilterStatus] = useState<'ALL' | Task['status']>('ALL');

    useEffect(() => {
        setIsLoading(false);
        setTasks(mockTasks);
    }, []);

    const filteredTasks = useMemo(() => {
        if (filterStatus === 'ALL') return tasks;
        return tasks.filter(task => task.status === filterStatus);
    }, [tasks, filterStatus]);

    const getStatusBadge = (status: Task['status']) => {
        const styles = { TODO: 'role-tag-warning', IN_PROGRESS: 'role-tag-info', IN_REVIEW: 'role-tag-special', DONE: 'role-tag-success' };
        return <div className={`role-tag ${styles[status]}`}>{t(`board.status.${status}`)}</div>;
    };

    if (isLoading) return <LoadingComponent />;

    return (
        <>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-black">{t('sidebar.tasks')}</h1>
                <button className="btn-special flex items-center gap-2">
                    <Icon name="Plus" className="w-5 h-5" />
                    {t('board.newTask')}
                </button>
            </div>

            <div className="task-filters">
                <div className="flex items-center gap-2">
                    <span className="font-semibold">وضعیت:</span>
                    {(['ALL', 'TODO', 'IN_PROGRESS', 'IN_REVIEW', 'DONE'] as const).map(status => (
                        <button
                            key={status}
                            onClick={() => setFilterStatus(status)}
                            className={`px-3 py-1 rounded-md text-sm font-semibold transition-colors ${filterStatus === status ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'}`}
                        >
                            {status === 'ALL' ? 'همه' : t(`board.status.${status}`)}
                        </button>
                    ))}
                </div>
            </div>

            <SectionCard className="!p-2">
                <div className="task-list-header task-list-row">
                    <div className="col-span-6">عنوان</div>
                    <div className="col-span-2">مسئول</div>
                    <div className="col-span-2 text-center">وضعیت</div>
                    <div className="col-span-2 text-end">اقدامات</div>
                </div>
                <div className="mt-2">
                    <AnimatePresence>
                        {filteredTasks.map(task => (
                            <motion.div
                                key={task.id}
                                layout
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="task-list-row"
                            >
                                <div className="col-span-6 font-bold text-foreground">{task.title[currentLang]}</div>
                                <div className="col-span-2">
                                    {task.assignee ? <UserAvatar user={task.assignee} size="sm" /> : <span className="text-muted-foreground">-</span>}
                                </div>
                                <div className="col-span-2 flex justify-center">{getStatusBadge(task.status)}</div>
                                <div className="col-span-2 flex justify-end">
                                    <button onClick={() => setSelectedTask(task)} className="btn-secondary !p-2">
                                        <Icon name="Eye" className="w-4 h-4" />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </SectionCard>

            <TaskDetailModal isOpen={!!selectedTask} onClose={() => setSelectedTask(null)} task={selectedTask} onUpdateTask={() => {}} />
        </>
    );
};

export default TaskListPage;