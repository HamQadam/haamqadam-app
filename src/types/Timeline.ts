// src/types/timeline.ts

// Represents the different kinds of items that can appear on the timeline.
// This aligns with the backend entities from the workflow and communication subsystems.
export type TimelineItemType =
    | 'TASK'
    | 'PHASE'
    | 'SPRINT'
    | 'EVENT'
    | 'MILESTONE'
    | 'GOAL'
    | 'ACHIEVEMENT'
    | 'ROUTINE';

// The core data structure for any single item displayed on the timeline.
export interface TimelineItem {
    id: string;
    type: TimelineItemType;
    title: string;
    start: Date;
    end?: Date; // Optional: Events and Milestones might not have an end date.
    timelineId: string; // Which timeline this item belongs to.
    assignee?: { fullName: string; avatarUrl?: string }; // For tasks
    // Add other polymorphic properties as needed
    [key: string]: any;
}

// Represents a single timeline source, e.g., "My Personal Timeline" or "Project Phoenix Timeline".
export interface Timeline {
    id: string;
    name: string;
}

// The complete data package required by the UniversalTimeline component.
export interface TimelineData {
    timelines: Timeline[];
    items: TimelineItem[];
}

// Defines the state of the user's filtering choices.
export interface TimelineFilter {
    source: 'all' | string; // 'all' for the aggregated view, or a specific timeline ID.
    types: Set<TimelineItemType>; // A set of visible item types.
}

// Defines the zoom level of the timeline.
export type TimelineView = 'day' | 'week' | 'month';

// An object passed down to child components for consistent position calculation.
export interface ItemPositioning {
    isRTL: boolean;
    startDate: Date;
    dayWidth: number;
    getPosition: (date: Date) => number;
    getWidth: (start: Date, end: Date) => number;
}