// src/types/tasks.ts

import { DropResult } from '@hello-pangea/dnd';
import {I18nString, UserSummary} from "@/types/index";

export interface BoardUser {
    id: string;
    fullName: I18nString;
    avatarUrl?: string;
}

export type TaskPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'IN_REVIEW' | 'DONE';

/**
 * Represents a single task within a project.
 * @interface Task
 * @description Defines the core structure of a task entity.
 */
export interface Task {
    id: string;
    title: I18nString;
    description?: string; // [NEW]
    status: TaskStatus;
    priority: TaskPriority; // [NEW]

    project: { id: string; name: I18nString }; // ProjectSummary
    assignee?: UserSummary;

    tags: string[]; // [NEW]
    orderIndex: number; // [NEW] For Kanban

    estimatedMinutes?: number; // [NEW]
    loggedMinutes: number; // [NEW]

    dueDate?: string; // [NEW] ISO Date
    isFocusForToday: boolean; // [NEW]

    createdAt: string;
    updatedAt: string;
}

/**
 * @interface TaskBoardPageProps
 * @description Defines the props for the pure TaskBoardPage component.
 */
export interface TaskBoardPageProps {
    columns: Record<TaskStatus, Task[]>;
    isLoading: boolean;
    onDragEnd: (result: DropResult) => void;
    onTaskClick: (task: Task) => void;
    onNewTaskClick: () => void;
}


export type TaskFilterStatus = 'ALL' | Task['status'];

export interface TaskListPageProps {
    tasks: Task[];
    filterStatus: TaskFilterStatus;
    onFilterChange: (status: TaskFilterStatus) => void;
    onViewTask: (task: Task) => void;
    onNewTask: () => void;
}





// Request Types
export interface CreateTaskPayload {
    projectId: string;
    title: I18nString;
    assigneeId?: string;
    priority?: TaskPriority;
    tags?: string[];
    estimatedMinutes?: number;
    dueDate?: string;
    description?: string;
}

export interface UpdateTaskPayload {
    title?: I18nString;
    status?: TaskStatus;
    priority?: TaskPriority;
    assigneeId?: string;
    tags?: string[];
    loggedMinutes?: number;
    orderIndex?: number;
    description?: string;
}