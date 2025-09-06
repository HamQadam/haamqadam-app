// src/types/tasks.ts

import { DropResult } from '@hello-pangea/dnd';
import {UserSummary} from "@/types/index";

// Assuming I18nString and User models exist
export interface I18nString {
    fa: string;
    en?: string;
    ar?: string;
}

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
    status: TaskStatus;
    project: { id: string, name: I18nString }; // Embedded project summary
    priority: TaskPriority;
    assignee: UserSummary | null;
    createdAt: string; // ISO date string
    updatedAt: string; // ISO Date String
    description?: I18nString;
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