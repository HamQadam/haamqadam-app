// src/app/panel/events/EventsMobileView.presentational.tsx (New Component)

/**
 * @file Events Mobile View
 * @description A mobile-optimized agenda view for events.
 * @version 1.0.0
 */
"use client";

import { Event } from "@/types";
import EventListItem from "@/components/molecules/EventListItem";

interface EventsMobileViewProps {
    events: Event[];
    onSelectEvent: (event: Event) => void;
}

const EventsMobileView = ({ events, onSelectEvent }: EventsMobileViewProps) => {
    return (
        <div className="space-y-2">
            {events.length > 0 ? (
                events.map(event => (
                    <EventListItem key={event.id} event={event} onClick={() => onSelectEvent(event)} />
                ))
            ) : (
                <div className="text-center py-16 text-muted-foreground">
                    <p>هیچ رویدادی برای نمایش وجود ندارد.</p>
                </div>
            )}
        </div>
    );
};

export default EventsMobileView;