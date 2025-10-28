// src/types/timelines.ts (New File)

import { Timeline as HamQadamTimeline, TimelineEntry } from '@/types';

/**
 * @file Type definitions for the Timelines Hub feature.
 */

/**
 * @interface TimelinesPageProps
 * @description Defines props for the pure TimelinesPage presentational component.
 */
export interface TimelinesPageProps {
    allTimelines: HamQadamTimeline[];
    visibleTimelines: HamQadamTimeline[];
    entriesByTimeline: Record<string, TimelineEntry[]>; // A map of timelineId -> entries
    visibleTimelineIds: Set<string>;
    isLoading: boolean;
    // --- Event Handlers ---
    onTimelineToggle: (timelineId: string) => void;
    onNewTimeline: () => void;
}