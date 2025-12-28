// src/types/dashboard.ts (New file or add to existing types)

import {Event, ProjectSummary, UserSummary} from '@/types';
import { Task } from '@/types/tasks';
import {ActionItem} from "../components/organisms/widgets/ActionItemsWidget";
import {NotificationItemData} from "../components/organisms/widgets/NotificationsWidget";
import {ActivityItemData} from "../components/organisms/widgets/MyActivityWidget";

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
    actionItems: ActionItem[];
    projectSummaries: ProjectSummary[];
    notifications: NotificationItemData[];
    myRecentActivity: ActivityItemData[];

    events: Event[];
    /** Callback function to handle toggling the completion status of a task. */
    onToggleTask: (taskId: string) => void;
    /** Callback function to handle clicking on an event for more details. */
    onEventClick: (eventId: string) => void;

}




export interface UserDashboardResponseDTO {
    greeting: string;
    focusTasks: Task[]; // [NEW] My Day tasks
    pendingTasks: Task[];
    upcomingEvents: EventSummaryDTO[];
    recentActivityFeed: Post[]; // Or generic FeedItem type
    stats: DashboardStatsDTO;
}

export interface EventSummaryDTO {
    id: string;
    title: string;
    startTime: string;
}

export interface DashboardStatsDTO {
    totalProjects: number;
    completedTasksThisWeek: number;
    karmaPoints: number;
}