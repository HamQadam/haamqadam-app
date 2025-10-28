// src/app/panel/tasks/page.tsx
"use client";
import { useState, useMemo } from 'react';
import { UserSummary} from '@/types';
import TaskDetailModal from '../../../../components/organisms/modals/TaskDetailModal';
import TaskListPage from './components/TaskListPage.presentational';
import {Task, TaskFilterStatus} from '@/types/tasks';

const MOCK_TASKS: Task[] = [
    { id: 'task-1', title: { fa: 'طراحی UI Kit جدید' }, status: 'TODO', priority: 'HIGH', assignee: { id: 'user-1', fullName: { fa: 'سارا رضایی' } } as UserSummary, createdAt: new Date(2025, 7, 20).toISOString() } as Task,
    { id: 'task-2', title: { fa: 'پیاده‌سازی صفحه لاگین' }, status: 'IN_PROGRESS', priority: 'HIGH', assignee: { id: 'user-2', fullName: { fa: 'علی محمدی' } } as UserSummary, createdAt: new Date(2025, 7, 18).toISOString() } as Task,
    { id: 'task-3', title: { fa: 'نوشتن مستندات API' }, status: 'IN_PROGRESS', priority: 'MEDIUM', assignee: null, createdAt: new Date(2025, 7, 15).toISOString() } as Task,
    { id: 'task-4', title: { fa: 'بازبینی کدهای بخش پروفایل' }, status: 'IN_REVIEW', priority: 'LOW', assignee: { id: 'user-1', fullName: { fa: 'سارا رضایی' } } as UserSummary, createdAt: new Date(2025, 7, 12).toISOString() } as Task,
    { id: 'task-5', title: { fa: 'رفع باگ‌های گزارش شده' }, status: 'DONE', priority: 'MEDIUM', assignee: { id: 'user-2', fullName: { fa: 'علی محمدی' } } as UserSummary, createdAt: new Date(2025, 7, 10).toISOString() } as Task,
];

const TaskListContainer = () => {
    const [tasks] = useState<Task[]>(MOCK_TASKS);
    const [selectedTask, setSelectedTask] = useState<Task | null>(null);
    const [filterStatus, setFilterStatus] = useState<TaskFilterStatus>('ALL');

    const filteredTasks = useMemo(() => {
        if (filterStatus === 'ALL') return tasks;
        return tasks.filter(task => task.status === filterStatus);
    }, [tasks, filterStatus]);

    return (
        <>
            <TaskListPage
                tasks={filteredTasks}
                filterStatus={filterStatus}
                onFilterChange={setFilterStatus}
                onViewTask={setSelectedTask}
                onNewTask={() => { /* Logic to open create modal */ }}
            />
            <TaskDetailModal isOpen={!!selectedTask} onClose={() => setSelectedTask(null)} task={selectedTask} onUpdateTask={() => {}} />
        </>
    );
};
export default TaskListContainer;