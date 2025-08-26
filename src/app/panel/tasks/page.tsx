/**
 * @file Task List Page.
 * Displays all tasks for the active context in a filterable and sortable list view.
 * @version 1.0.0
 */

"use client";

import { useEffect, useState } from 'react';
import { useAppContext } from "@/context/AppContext";
import { Task } from '@/types';
import Icon from '@/components/atoms/Icon';
import LoadingComponent from '@/components/organisms/LoadingComponent';

const TaskListPage = () => {
    const { t, apiClient, state } = useAppContext();
    const [tasks, setTasks] = useState<Task[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchTasks = async () => {
            if (!state.activeContext.id) {
                setIsLoading(false);
                return;
            }
            try {
                setIsLoading(true);
                const fetchedTasks = await apiClient.getTasksForContext({
                    contextType: state.activeContext.type,
                    contextId: state.activeContext.id,
                }) as Task[];
                setTasks(fetchedTasks);
            } catch (error) {
                console.error("Failed to fetch tasks:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchTasks();
    }, [state.activeContext, apiClient]);

    if (isLoading) {
        return <LoadingComponent />;
    }

    const getStatusBadge = (status: Task['status']) => {
        const styles = {
            TODO: 'bg-yellow-500/10 text-yellow-400',
            IN_PROGRESS: 'bg-blue-500/10 text-blue-400',
            IN_REVIEW: 'bg-purple-500/10 text-purple-400',
            DONE: 'bg-green-500/10 text-green-400',
        };
        return (
            <span className={`px-3 py-1 text-xs font-semibold rounded-full ${styles[status]}`}>
                {t(`boardPage.${status.toLowerCase()}`, { ns: 'fa' })}
            </span>
        );
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-black">{t('sidebar.tasks')}</h1>
                <button className="special-button flex items-center gap-2">
                    <Icon name="Plus" className="w-5 h-5" />
                    {t('boardPage.newTask', { ns: 'fa' })}
                </button>
            </div>

            <div className="bg-bg-secondary rounded-2xl p-4">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="border-b border-border-color text-sm text-text-secondary">
                        <tr>
                            <th className="p-4">عنوان تسک</th>
                            <th className="p-4">مسئول</th>
                            <th className="p-4 text-center">وضعیت</th>
                            <th className="p-4 text-right">تاریخ ایجاد</th>
                        </tr>
                        </thead>
                        <tbody>
                        {tasks.map(task => (
                            <tr key={task.id} className="border-b border-border-color hover:bg-bg-tertiary/50 transition-colors">
                                <td className="p-4 font-bold">{task.title.fa}</td>
                                <td className="p-4 text-text-secondary">{task.assignee?.fullName.fa || '---'}</td>
                                <td className="p-4 text-center">{getStatusBadge(task.status)}</td>
                                <td className="p-4 text-right text-sm text-text-secondary">
                                    {new Date(task.createdAt).toLocaleDateString('fa-IR')}
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default TaskListPage;