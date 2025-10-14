// src/components/widgets/UniversalTimeline/timelineUtils.ts
import { differenceInDays, startOfDay, addDays } from 'date-fns';
import {TimelineItem} from "@/types/Timeline";

const PADDING_DAYS = 15; // Add some empty space at the start and end of the timeline.

/**
 * Calculates the start date and total duration of the timeline based on its items.
 */
export const getTimelineBoundaries = (items: TimelineItem[]): { startDate: Date; totalDays: number } => {
    if (items.length === 0) {
        return { startDate: startOfDay(addDays(new Date(), -PADDING_DAYS)), totalDays: 30 };
    }

    const allDates = items.flatMap(item => [item.start, item.end]).filter(Boolean) as Date[];
    const minDate = new Date(Math.min(...allDates.map(d => d.getTime())));
    const maxDate = new Date(Math.max(...allDates.map(d => d.getTime())));

    const startDate = startOfDay(addDays(minDate, -PADDING_DAYS));
    const totalDays = differenceInDays(maxDate, startDate) + (PADDING_DAYS * 2);

    return { startDate, totalDays };
};

/**
 * Calculates the absolute horizontal position (in pixels) for a given date.
 */
export const getPosition = (date: Date, startDate: Date, dayWidth: number): number => {
    const diffDays = differenceInDays(date, startDate);
    return diffDays * dayWidth;
};

/**
 * Calculates the width (in pixels) for an item based on its start and end dates.
 */
export const getWidth = (start: Date, end: Date, dayWidth: number): number => {
    // Ensure at least 1 day for the difference calculation.
    const diffDays = Math.max(1, differenceInDays(end, start));
    return diffDays * dayWidth - 4; // -4 for horizontal padding
};