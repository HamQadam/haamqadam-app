/**
 * @file Task Board (Kanban) Page.
 * Displays tasks in columns based on their status (e.g., To Do, In Progress, Done).
 * Allows for task creation and will be the basis for drag-and-drop functionality.
 * @version 1.0.0
 */

"use client";

import { useEffect, useState } from 'react';
import { useAppContext } from "@/context/AppContext";
import {Task, User, UserSummary} from '@/types';
import Icon from '@/components/atoms/Icon';
import LoadingComponent from '@/components/organisms/LoadingComponent';

// A placeholder for team members to show avatars on task cards
// const mockTeamMembers: User[] = [
//     { id: '1', name: 'سارا رضایی', avatar: null, confirmed: true, role: 'admin', fullName: { en: 'Sara Rezaei', fa: 'سارا رضایی', ar: 'سارا رضایی' }, email: 'sara@example.com', bio: null, skills: null, profilePictureUrl: null, accountStatus: 'ACTIVE', createdAt: '' },
//     { id: '2', name: 'علی محمدی', avatar: 'https://i.pravatar.cc/150?u=ali', confirmed: true, role: 'member', fullName: { en: 'Ali Mohammadi', fa: 'علی محمدی', ar: 'علي محمدي' }, email: 'ali@example.com', bio: null, skills: null, profilePictureUrl: 'https://i.pravatar.cc/150?u=ali', accountStatus: 'ACTIVE', createdAt: '' },
// ];


const TaskBoardPage = () => {
    const { t, apiClient, state } = useAppContext();
    const [tasks, setTasks] = useState<Task[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const taskStatuses: Task['status'][] = ['TODO', 'IN_PROGRESS', 'IN_REVIEW', 'DONE'];

    useEffect(() => {
        const fetchTasks = async () => {
            if (!state.activeContext.id) {
                // Handle case where there's no active project/team context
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

    const getAssigneeAvatar = (assignee: User | null | undefined | UserSummary) => {
        if (!assignee?.profilePictureUrl) {
            return `https://ui-avatars.com/api/?name=${assignee?.fullName?.en || '?'}&background=161b22&color=bf8bff&bold=true`;
        }
        return assignee.profilePictureUrl;
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-black">{t('sidebar.board')}</h1>
                <button className="special-button flex items-center gap-2">
                    <Icon name="Plus" className="w-5 h-5" />
                    {t('boardPage.newTask', { ns: 'fa' })}
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                {taskStatuses.map(status => {
                    const tasksInStatus = tasks.filter(task => task.status === status);
                    return (
                        <div key={status} className="bg-bg-secondary rounded-2xl p-4 flex flex-col">
                            <h3 className="font-bold text-center mb-4 uppercase text-text-secondary">
                                {t(`boardPage.${status.toLowerCase()}`, { ns: 'fa' })} ({tasksInStatus.length})
                            </h3>
                            <div className="tasks-container min-h-[50vh] space-y-4 bg-bg-primary/50 p-2 rounded-lg">
                                {tasksInStatus.map(task => (
                                    <div key={task.id} className="bg-bg-tertiary rounded-lg p-4 shadow-md cursor-pointer transition-transform hover:scale-105">
                                        <p className="font-bold text-text-primary">{task.title.fa}</p>
                                        <div className="flex items-center justify-between mt-3">
                                            <span className="text-sm text-text-secondary">
                                                {task.assignee ? task.assignee.fullName.fa : 'بدون مسئول'}
                                            </span>
                                            {task.assignee && (
                                                <img
                                                    src={getAssigneeAvatar(task.assignee)}
                                                    className="w-6 h-6 rounded-full"
                                                    title={task.assignee.fullName.fa || ''}
                                                />
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default TaskBoardPage;