// src/components/molecules/EventListItem/index.tsx (New Component)

/**
 * @file Event List Item
 * @description A component to display a single event in an agenda/list view.
 * @version 1.0.0
 */
"use client";

import { Event } from "@/types";
import Icon from "@/components/atoms/Icon";

interface EventListItemProps {
    event: Event;
    onClick: () => void;
}

const EventListItem = ({ event, onClick }: EventListItemProps) => {
    // Helper to format time
    const formatTime = (dateString: string) => new Date(dateString).toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' });

    return (
        <button onClick={onClick} className="w-full flex items-center gap-4 p-4 rounded-lg hover:bg-muted transition-colors text-start">
            <div className="flex flex-col items-center justify-center w-16">
                <span className="font-bold text-lg text-primary">{formatTime(event.startTime)}</span>
                <Icon name="ArrowDown" size={16} className="text-muted-foreground" />
                <span className="text-sm text-muted-foreground">{formatTime(event.endTime)}</span>
            </div>
            <div className="h-16 w-1 bg-primary rounded-full" />
            <div className="flex-1">
                <h3 className="font-bold text-foreground">{event.title.fa}</h3>
                {event.location && <p className="text-sm text-muted-foreground flex items-center gap-1"><Icon name="MapPin" size={12} /> {event.location}</p>}
            </div>
        </button>
    );
};

export default EventListItem;