// src/types/workflow.ts (Updated)

import {Task, TaskStatus} from '@/types/tasks';
import { UserSummary } from '@/types';

/**
 * @file Type definitions for the Workflow Hub feature.
 */

export type TimelineItemType = 'PHASE' | 'SPRINT' | 'TASK' | 'EVENT';

/**
 * @interface TimelineItem
 * @description Represents a generic item on the master timeline.
 */
export interface TimelineItem {
    id: string;
    type: TimelineItemType;
    title: string;
    start: Date;
    end?: Date;
    status?: TaskStatus;
    assignee?: UserSummary;
}

/**
 * @interface WorkflowHubPageProps
 * @description Defines props for the pure WorkflowHubPage presentational component.
 */
export interface WorkflowHubPageProps {
    mode: 'workspace' | 'time-travel';
    projectName: string;
    timelineItems: TimelineItem[];
    onSwitchMode: (mode: 'workspace' | 'time-travel') => void;
    onTaskClick: (task: Task) => void;
}