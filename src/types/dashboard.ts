// src/types/dashboard.ts (New file or add to existing types)

import {Post, User, Event, ProjectSummary, UserSummary} from '@/types';
import { Task } from '@/types/tasks';

// A generic type for list items in widgets like Notifications or Activity
export interface ListItem {
    id: string;
    type: string;
    title: string;
    sourceUser?: UserSummary; // The user who initiated the action
    timestamp?: string; // ISO date string
}

/**
 * @interface HomePageProps
 * @description Defines the props for the pure HomePage presentational component.
 */
export interface HomePageProps {
    isLoading: boolean;
    userName: string;
    myDay: {
        tasks: Task[];
        events: Event[];
    };
    actionItems: ListItem[];
    projectSummaries: ProjectSummary[];
    notifications: ListItem[];
    myRecentActivity: ListItem[];
}