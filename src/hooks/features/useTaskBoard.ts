// src/hooks/features/useTaskBoard.ts (Final, Real Version)

/**
 * @file useTaskBoard Hook
 * @description This hook encapsulates all business logic for the Task Board page.
 * It handles fetching tasks for the active context and processing drag-and-drop updates
 * by calling the actual backend API.
 * @version 2.0.0
 */

import { useState, useEffect, useCallback } from 'react';
import { DropResult } from '@hello-pangea/dnd';
import { useAppContext } from '@/context/AppContext';
import { Task, TaskStatus } from '@/types/tasks';
import { TASK_STATUSES } from '@/components/organisms/TaskCard';

// This interface should align with the UpdateTaskRequest DTO in WorkflowDtos.kt
interface UpdateTaskPayload {
    status?: TaskStatus;
    // We might also need to send order/index in a real implementation
    // order?: number;
}


export const useTaskBoard = () => {
    const { t, apiClient, state: {activeContext}, notifier } = useAppContext();

    // --- STATE MANAGEMENT ---
    const [columns, setColumns] = useState<Record<TaskStatus, Task[]>>({ TODO: [], IN_PROGRESS: [], IN_REVIEW: [], DONE: [] });
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    // --- DATA FETCHING ---
    const fetchTasks = useCallback(async () => {
        if (!activeContext.id) {
            setIsLoading(false);
            return;
        }
        setIsLoading(true);
        setError(null);
        try {
            // REAL API CALL using the method from apiClient
            const response = await apiClient.getTasksForContext({ contextId: activeContext.id });
            const tasks = response.data as Task[];

            // Group tasks into columns
            const groupedTasks = TASK_STATUSES.reduce((acc, status) => {
                acc[status] = tasks.filter(task => task.status === status);
                return acc;
            }, {} as Record<TaskStatus, Task[]>);

            setColumns(groupedTasks);
        } catch (err) {
            setError(t('errors.fetchTasksFailed'));
            notifier.show(t('errors.fetchTasksFailed'), 'error');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, [apiClient, activeContext.id, t, notifier]);

    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);


    // --- ACTIONS ---
    const handleDragEnd = useCallback(async (result: DropResult) => {
        const { source, destination, draggableId: taskId } = result;
        if (!destination) return;

        const sourceColKey = source.droppableId as TaskStatus;
        const destColKey = destination.droppableId as TaskStatus;

        // --- Optimistic Update ---
        // We update the UI instantly for a smooth user experience.
        const originalColumns = columns; // Keep a copy in case the API call fails
        setColumns(currentColumns => {
            const newColumns = { ...currentColumns };
            const sourceCol = [...newColumns[sourceColKey]];
            const destCol = (sourceColKey === destColKey) ? sourceCol : [...newColumns[destColKey]];

            const [movedTask] = sourceCol.splice(source.index, 1);
            movedTask.status = destColKey;
            destCol.splice(destination.index, 0, movedTask);

            return { ...newColumns, [sourceColKey]: sourceCol, [destColKey]: destCol };
        });

        // --- API Call ---
        // After the UI update, we send the change to the server.
        try {
            const payload: UpdateTaskPayload = { status: destColKey };
            await apiClient.updateTask(taskId, payload);
            // If the API call is successful, we're done.
            notifier.show(t('board.taskMovedSuccess'), 'success');
        } catch (err) {
            // If the API call fails, revert the UI change and show an error.
            notifier.show(t('errors.updateTaskFailed'), 'error');
            setColumns(originalColumns); // Revert to the original state
            console.error(err);
        }

    }, [columns, apiClient, t, notifier]);

    // Return the state and the actions for the component to use.
    return {
        columns,
        isLoading,
        error,
        handleDragEnd,
        refresh: fetchTasks,
    };
};