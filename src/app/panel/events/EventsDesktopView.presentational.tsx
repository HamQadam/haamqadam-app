// src/app/panel/events/EventsDesktopView.presentational.tsx (New Component)

/**
 * @file Events Desktop View
 * @description A desktop-optimized view using react-big-calendar.
 * @version 1.0.0
 */
"use client";

import { Calendar, dateFnsLocalizer } from 'react-big-calendar';
import { format, getDay, parse, startOfWeek } from 'date-fns';
import { faIR } from 'date-fns/locale';
import { Event } from "@/types";
import 'react-big-calendar/lib/css/react-big-calendar.css';

const localizer = dateFnsLocalizer({ format, parse, startOfWeek: (date) => startOfWeek(date, { locale: faIR }), getDay, locales: { 'fa': faIR } });

interface EventsDesktopViewProps {
    events: Event[];
    messages: any; // Messages object for localization
    onSelectSlot: (slotInfo: any) => void;
    onSelectEvent: (event: any) => void;
}

const EventsDesktopView = ({ events, messages, onSelectSlot, onSelectEvent }: EventsDesktopViewProps) => {
    return (
        <Calendar
            selectable
            localizer={localizer}
            events={events}
            startAccessor="startTime"
            endAccessor="endTime"
            messages={messages}
            culture='fa'
            rtl={true}
            onSelectSlot={onSelectSlot}
            onSelectEvent={onSelectEvent}
            // We pass the title with the correct language
            titleAccessor={(event: Event) => event.title.fa || ''}
        />
    );
};

export default EventsDesktopView;