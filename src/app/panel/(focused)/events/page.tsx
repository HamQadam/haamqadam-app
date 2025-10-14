// src/app/panel/events/page.tsx (The Final Container)

/**
 * @file Events & Calendar Page - Container
 * @description Manages state and logic for the events page, and responsively
 * renders either a mobile-friendly agenda or a full desktop calendar.
 * @version 4.0.0
 */
"use client";

import { useState, useMemo, useEffect } from 'react';
import { useAppContext } from "@/context/AppContext";
import { Event } from '@/types';
import Button from '@/components/atoms/Button';
import SectionCard from "../../../../components/organisms/cards/SectionCard";
import EventDetailModal from "../../../../components/organisms/modals/EventDetailModal";
import EventsMobileView from './components/EventsMobileView.presentational';
import EventsDesktopView from './components/EventsDesktopView.presentational';
import { useMediaQuery } from '@/hooks/useMediaQuery'; // Assuming a custom hook for responsiveness
import './components/calendar-custom.css'
import {useTranslator} from "@/lib/useTranslator";

// MOCK DATA
const MOCK_EVENTS: Event[] = [
    { id: 'evt1', title: { fa: 'برنامه‌ریزی اسپرینت' }, startTime: '2025-09-08T10:00:00', endTime: '2025-09-08T11:30:00' } as any,
    { id: 'evt2', title: { fa: 'دموی هفتگی محصول' }, startTime: '2025-09-12T14:30:00', endTime: '2025-09-12T15:00:00' } as any,
    { id: 'evt3', title: { fa: 'ددلاین نسخه آلفا' }, startTime: '2025-09-15T23:59:00', endTime: '2025-09-15T23:59:00' } as any,
];

const EventsPageContainer = () => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language);
    const isDesktop = useMediaQuery('(min-width: 768px)');

    // --- STATE MANAGEMENT ---
    const [events, setEvents] = useState<Event[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedEventInfo, setSelectedEventInfo] = useState<Partial<Event> | null>(null);

    useEffect(() => {
        // Fetch events from API and convert start/end times to Date objects
        const processedEvents = MOCK_EVENTS.map(e => ({
            ...e,
            startTime: new Date(e.startTime),
            endTime: new Date(e.endTime),
        }));
        setEvents(processedEvents as any);
    }, []);

    // --- LOCALIZATION & CONFIG ---
    const calendarMessages = useMemo(() => ({ /* ... messages from original component ... */ }), [t]);

    // --- EVENT HANDLERS ---
    const handleOpenModal = (eventOrSlotInfo: any) => {
        // If it has an `id`, it's an existing event. Otherwise, it's a new slot.
        const eventData = eventOrSlotInfo.id ? eventOrSlotInfo : { startTime: eventOrSlotInfo.start, endTime: eventOrSlotInfo.end };
        setSelectedEventInfo(eventData);
        setIsModalOpen(true);
    };

    const handleSaveEvent = (savedEvent: Event) => {
        console.log("Saving event:", savedEvent);
        // Logic to create or update event via API
        // Then update the `events` state
        setIsModalOpen(false);
    };

    return (
        <>
            <header className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-black">{t('sidebar.events')}</h1>
                <Button variant="special" iconName="Plus" onClick={() => handleOpenModal({})}>
                    {t('events.createNew')}
                </Button>
            </header>

            <SectionCard>
                {isDesktop ? (
                    <EventsDesktopView
                        events={events}
                        messages={calendarMessages}
                        onSelectEvent={handleOpenModal}
                        onSelectSlot={handleOpenModal}
                    />
                ) : (
                    <EventsMobileView
                        events={events}
                        onSelectEvent={handleOpenModal}
                    />
                )}
            </SectionCard>

            <EventDetailModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                eventInfo={selectedEventInfo}
                onSave={handleSaveEvent}
            />
        </>
    );
};
export default EventsPageContainer;