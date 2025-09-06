// src/app/panel/board/page.tsx

/**
 * @file Task Board (Kanban) Page - Container Component
 * @description This component manages the state, logic, and data fetching for the
 * Kanban board. It will use the `useTaskBoard` hook in the future.
 * @version 7.0.0
 */
"use client";

import { useState, useEffect } from 'react';
import { DropResult } from '@hello-pangea/dnd';
import { Task, TaskStatus } from '@/types/tasks';
import TaskBoardPage from './TaskBoardPage.presentational';
import TaskDetailModal from '@/components/organisms/TaskDetailModal';
import CreateTaskModal from '@/components/organisms/CreateTaskModal';
import { TASK_STATUSES } from "@/components/organisms/TaskCard";

// Mock data should be moved to a separate file or be fetched from the hook
const MOCK_TASKS: Task[] = [
    {
        id: 'task-1', title: {fa: 'طراحی UI Kit جدید'}, status: 'TODO', priority: 'HIGH', assignee: {
            id: 'user-1', fullName: {fa: 'سارا رضایی'},
            profilePictureUrl: ''
        }, createdAt: new Date().toISOString(),
        project: {
            id: '',
            name: undefined
        },
        updatedAt: ''
    },
    {
        id: 'task-2', title: {fa: 'پیاده‌سازی صفحه لاگین'}, status: 'IN_PROGRESS', priority: 'HIGH', assignee: {
            id: 'user-2', fullName: {fa: 'علی محمدی'},
            profilePictureUrl: ''
        }, createdAt: new Date().toISOString(),
        project: {
            id: '',
            name: undefined
        },
        updatedAt: ''
    },
    {
        id: 'task-3',
        title: {fa: 'نوشتن مستندات API'},
        status: 'IN_PROGRESS',
        priority: 'MEDIUM',
        assignee: null,
        createdAt: new Date().toISOString(),
        project: {
            id: '',
            name: undefined
        },
        updatedAt: ''
    },
    {
        id: 'task-4', title: {fa: 'بازبینی کدهای بخش پروفایل'}, status: 'IN_REVIEW', priority: 'LOW', assignee: {
            id: 'user-1', fullName: {fa: 'سارا رضایی'},
            profilePictureUrl: ''
        }, createdAt: new Date().toISOString(),
        project: {
            id: '',
            name: undefined
        },
        updatedAt: ''
    },
];


const TaskBoardPageContainer = () => {
    // --- STATE MANAGEMENT ---
    // All of this will be replaced by a single hook call: `const { ... } = useTaskBoard();`
    const [columns, setColumns] = useState<Record<TaskStatus, Task[]>>({ TODO: [], IN_PROGRESS: [], IN_REVIEW: [], DONE: [] });
    const [isLoading, setIsLoading] = useState(true);
    const [selectedTask, setSelectedTask] = useState<Task | null>(null);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    useEffect(() => {
        // This logic will be inside the hook
        const groupedTasks = TASK_STATUSES.reduce((acc, status) => {
            acc[status] = MOCK_TASKS.filter(task => task.status === status);
            return acc;
        }, {} as Record<TaskStatus, Task[]>);
        setColumns(groupedTasks);
        setIsLoading(false);
    }, []);

    // --- EVENT HANDLERS ---
    // These handlers will be provided by the hook
    const handleDragEnd = (result: DropResult) => {
        const { source, destination } = result;
        if (!destination) return;

        const sourceColKey = source.droppableId as TaskStatus;
        const destColKey = destination.droppableId as TaskStatus;

        const currentColumns = { ...columns };
        const sourceCol = [...currentColumns[sourceColKey]];
        const destCol = (sourceColKey === destColKey) ? sourceCol : [...currentColumns[destColKey]];
        const [movedTask] = sourceCol.splice(source.index, 1);

        if (sourceColKey !== destColKey) {
            movedTask.status = destColKey; // Optimistically update status
        }
        destCol.splice(destination.index, 0, movedTask);

        const newColumns = { ...currentColumns, [sourceColKey]: sourceCol, [destColKey]: destCol };
        setColumns(newColumns);

        // In the real implementation, this would be followed by an API call:
        // updateTaskStatus(movedTask.id, destColKey, destination.index);
    };

    const handleUpdateTask = (updatedTask: Task) => {
        // Logic to update a task in the state, will be in the hook
        console.log("Updating task:", updatedTask);
        // Close modal after update
        setSelectedTask(null);
    };

    const handleCreateTask = (newTask: Omit<Task, 'id' | 'createdAt'>) => {
        // Logic to create a task, will be in the hook
        console.log("Creating task:", newTask);
        // Close modal after creation
        setIsCreateModalOpen(false);
    }

    return (
        <>
            <TaskBoardPage
                columns={columns}
                isLoading={isLoading}
                onDragEnd={handleDragEnd}
                onTaskClick={setSelectedTask}
                onNewTaskClick={() => setIsCreateModalOpen(true)}
            />

            {/* Modals are controlled by the container */}
            <TaskDetailModal
                isOpen={!!selectedTask}
                onClose={() => setSelectedTask(null)}
                task={selectedTask}
                onUpdateTask={handleUpdateTask}
            />
            <CreateTaskModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                onTaskCreate={handleCreateTask}
            />
        </>
    );
};

export default TaskBoardPageContainer;