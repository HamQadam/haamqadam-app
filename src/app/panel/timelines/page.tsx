// src/app/panel/timelines/page.tsx (The Final Container)

/**
 * @file Timelines Hub Page - Container
 * @description Manages state and logic for the timelines hub.
 * @version 8.0.0
 */
"use client";

import { useState, useMemo } from 'react';
import { Timeline as HamQadamTimeline, TimelineEntry, UserSummary } from '@/types';
import TimelinesPage from './TimelinesPage.presentational';
import CreateTimelineModal from "@/components/organisms/CreateTimelineModal";

// MOCK DATA
const MOCK_TIMELINES: HamQadamTimeline[] = [ /* ... mock timelines ... */ ];
const MOCK_ENTRIES: (TimelineEntry & { color: string })[] = [ /* ... mock entries ... */ ];

const TimelinesContainer = () => {
    // --- STATE MANAGEMENT ---
    const [allTimelines, setAllTimelines] = useState<HamQadamTimeline[]>(MOCK_TIMELINES);
    const [allEntries, setAllEntries] = useState<TimelineEntry[]>(MOCK_ENTRIES);
    const [visibleTimelineIds, setVisibleTimelineIds] = useState<Set<string>>(() => new Set(MOCK_TIMELINES.map(t => t.id)));
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // --- DERIVED STATE / MEMOIZED VALUES ---
    // Filter timelines that should be visible
    const visibleTimelines = useMemo(() =>
            allTimelines.filter(tl => visibleTimelineIds.has(tl.id)),
        [allTimelines, visibleTimelineIds]
    );
    // Group entries by their timeline ID for efficient lookup
    const entriesByTimeline = useMemo(() =>
            allEntries.reduce((acc, entry) => {
                acc[entry.timelineId] = acc[entry.timelineId] || [];
                acc[entry.timelineId].push(entry);
                return acc;
            }, {} as Record<string, TimelineEntry[]>),
        [allEntries]
    );

    // --- EVENT HANDLERS ---
    const handleTimelineToggle = (id: string) => {
        setVisibleTimelineIds(prevSet => {
            const newSet = new Set(prevSet);
            if (newSet.has(id)) {
                newSet.delete(id);
            } else {
                newSet.add(id);
            }
            return newSet;
        });
    };

    const handleCreateTimeline = (newTimelineData: Omit<HamQadamTimeline, 'id'>) => {
        const newTimeline = { ...newTimelineData, id: `tl-${Date.now()}` } as HamQadamTimeline;
        setAllTimelines(prev => [...prev, newTimeline]);
        // Also make the new timeline visible by default
        setVisibleTimelineIds(prevSet => new Set(prevSet).add(newTimeline.id));
        setIsCreateModalOpen(false);
    };

    return (
        <>
            <TimelinesPage
                allTimelines={allTimelines}
                visibleTimelines={visibleTimelines}
                entriesByTimeline={entriesByTimeline}
                visibleTimelineIds={visibleTimelineIds}
                isLoading={isLoading}
                onTimelineToggle={handleTimelineToggle}
                onNewTimeline={() => setIsCreateModalOpen(true)}
            />
            <CreateTimelineModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                onCreate={handleCreateTimeline}
            />
        </>
    );
};

export default TimelinesContainer;