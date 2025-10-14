// src/components/widgets/UniversalTimeline/UniversalTimeline.tsx
"use client";

import { useState, useMemo, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useAppContext } from '@/context/AppContext';
import { useTranslator } from '@/lib/useTranslator';
import { getPosition, getWidth, getTimelineBoundaries } from './timelineUtils';

// Import sub-components
import { TimelineHeader } from './TimelineHeader';
import { TimelineGrid } from './TimelineGrid';
import { TimelineLanes } from './TimelineLanes';
import { AddItemModal } from './AddItemModal';
import {TimelineData, TimelineFilter, TimelineItem, TimelineView} from "@/types/Timeline";
import {Task} from "@/types/tasks";

// Import types

// Configuration
const DAY_WIDTHS = { day: 80, week: 40, month: 20 };

export const UniversalTimeline = ({ initialData, onTaskClick }: { initialData: TimelineData, onTaskClick: (task: Task) => void; }) => {
    const { state: { language } } = useAppContext();
    const t = useTranslator(language);
    const isRTL = t('dir') === 'rtl';

    const [timelines, setTimelines] = useState(initialData.timelines);
    const [items, setItems] = useState(initialData.items);
    const [view, setView] = useState<TimelineView>('day');
    const [isModalOpen, setModalOpen] = useState(false);
    const [filters, setFilters] = useState<TimelineFilter>({
        source: 'all', // 'all' or a specific timeline ID
        types: new Set(items.map(i => i.type)) // Initially all types are selected
    });

    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const dayWidth = DAY_WIDTHS[view];

    const { startDate, totalDays } = useMemo(() => getTimelineBoundaries(items), [items]);

    const filteredItems = useMemo(() => {
        return items.filter(item => {
            const typeMatch = filters.types.has(item.type);
            const sourceMatch = filters.source === 'all' || item.timelineId === filters.source;
            return typeMatch && sourceMatch;
        });
    }, [items, filters]);

    const itemPositioning = {
        isRTL,
        startDate,
        dayWidth,
        getPosition: (date: Date) => getPosition(date, startDate, dayWidth),
        getWidth: (start: Date, end: Date) => getWidth(start, end, dayWidth),
    };

    const handleAddItem = (newItem: Omit<TimelineItem, 'id'>) => {
        const fullItem = { ...newItem, id: `item_${Date.now()}` } as any;
        setItems(prev => [...prev, fullItem]);
        // Here you would also call the API to persist the new item
        // e.g., POST /api/v1/workflow/timeline-entries
    };

    return (
        <div className="bg-card text-card-foreground rounded-lg shadow-md flex flex-col h-[70vh]">
            <TimelineHeader
                timelines={timelines}
                filters={filters}
                setFilters={setFilters}
                onAddClick={() => setModalOpen(true)}
                scrollRef={scrollContainerRef}
                positioning={itemPositioning}
            />

            <div
                ref={scrollContainerRef}
                className="horizontal-scrollbar relative flex-grow overflow-x-auto"
            >
                <div style={{ width: `${totalDays * dayWidth}px` }} className="relative h-full">
                    <TimelineGrid totalDays={totalDays} dayWidth={dayWidth} isRTL={isRTL} />
                    <TimelineLanes items={filteredItems} positioning={itemPositioning} />
                </div>
            </div>

            <AnimatePresence>
                {isModalOpen && (
                    <AddItemModal
                        onClose={() => setModalOpen(false)}
                        onSubmit={handleAddItem}
                    />
                )}
            </AnimatePresence>
        </div>
    );
};

export const MasterTimelineWidget = UniversalTimeline;