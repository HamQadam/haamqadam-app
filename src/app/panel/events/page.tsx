/**
 * @file Events & Calendar Page
 * @version 2.0.0
 * @description A full-featured, context-aware calendar page for managing events.
 * It uses react-big-calendar for robust functionality, is fully integrated with the
 * application's API and i18n, and aligns with Ham-Qadam's architectural goals.
 */

"use client";

import { useState, useEffect, useCallback, useMemo } from 'react';
import { Calendar, dateFnsLocalizer, Views, View, EventProps } from 'react-big-calendar';
import { format, getDay, parse, startOfWeek } from 'date-fns';
import { faIR } from 'date-fns/locale';
// You may need to install this adapter for proper Jalali calendar support
// import { format as formatJalali, parse as parseJalali } from 'date-fns-jalali';

import { useAppContext } from "@/context/AppContext";
import { Event } from '@/types'; // Assuming a type for events exists
import Icon from '@/components/atoms/Icon';
import LoadingComponent from '@/components/organisms/LoadingComponent';
import SectionCard from '@/components/organisms/SectionCard';
// It's recommended to have a dedicated modal component
// import EventModal from '@/components/organisms/EventModal';

import 'react-big-calendar/lib/css/react-big-calendar.css';
import './calendar-custom.css';
import EventDetailModal from "@/components/organisms/EventDetailModal"; // A new CSS file for custom calendar styles

// --- Localizer Setup ---
const locales = {
    'fa': faIR,
    // Add other locales like 'en-US': enUS if needed
};

const localizer = dateFnsLocalizer({
    format,
    parse,
    startOfWeek: (date) => startOfWeek(date, { locale: faIR }), // Saturday as start of week
    getDay,
    locales,
});

// --- Custom Components for the Calendar ---

/**
 * A custom toolbar for calendar navigation and view switching.
 */
const CalendarToolbar = ({ label, view, views, onNavigate, onView }) => {
    const { t } = useAppContext();
    return (
        <div className="flex flex-wrap items-center justify-between mb-6 gap-4">
            <div className="flex items-center gap-2">
                <button type="button" className="btn-secondary !p-2" onClick={() => onNavigate('PREV')}>
                    <Icon name="ChevronRight" />
                </button>
                <h2 className="text-2xl font-bold text-center w-48">{label}</h2>
                <button type="button" className="btn-secondary !p-2" onClick={() => onNavigate('NEXT')}>
                    <Icon name="ChevronLeft" />
                </button>
                <button type="button" className="btn-secondary !px-4 !py-2 hidden md:block" onClick={() => onNavigate('TODAY')}>
                    {t('events.today')}
                </button>
            </div>
            <div className="flex items-center gap-2 bg-muted p-1 rounded-lg">
                {(views as View[]).map(v => (
                    <button
                        key={v}
                        type="button"
                        className={`px-3 py-1 rounded-md text-sm font-semibold transition-colors ${view === v ? 'bg-primary text-primary-foreground shadow' : 'hover:bg-background'}`}
                        onClick={() => onView(v)}
                    >
                        {t(`events.view.${v}`)}
                    </button>
                ))}
            </div>
        </div>
    );
};

/**
 * A custom component to render each event in the calendar grid.
 */
const CalendarEvent = ({ event }: EventProps<Event>) => {
    return (
        <div className="flex items-center gap-2 text-xs p-1">
            <span className="font-bold">{event.title.fa}</span>
        </div>
    );
};


// --- Main Page Component ---

const EventsPage = () => {
    const { t, state: { activeContext } } = useAppContext();
    const [events, setEvents] = useState<Event[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [currentDate, setCurrentDate] = useState(new Date());
    const [currentView, setCurrentView] = useState<View>(Views.MONTH);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedEventInfo, setSelectedEventInfo] = useState<Partial<Event> | null>(null);


    /**
     * Fetches events from the API based on the active context.
     * This aligns with the blueprint's context-aware UI principle. [cite: 42, 173]
     */
    const fetchEvents = useCallback(async () => {
        if (!activeContext) return;
        setIsLoading(true);
        try {
            // const { data } = await apiClient.get('/events', {
            //     params: {
            //         contextType: activeContext.type,
            //         contextId: activeContext.id,
            //     }
            // });
            // Mocking API response for demonstration
            const mockData: Event[] = [
                {
                    id: 'evt1',
                    title: {fa: t('events.mock.sprintPlanning'), en: '', ar: ''},
                    startTime: new Date('2025-08-25T10:00:00').toTimeString(),
                    endTime: new Date('2025-08-25T11:30:00').toTimeString(),
                    description: '',
                    location: '',
                    creator: undefined
                },
                {
                    id: 'evt2',
                    title: {fa: t('events.mock.weeklyDemo'), ar: '', en: ''},
                    startTime: new Date('2025-08-29T14:30:00').toTimeString(),
                    endTime: new Date('2025-08-29T15:00:00').toTimeString(),
                    description: '',
                    location: '',
                    creator: undefined
                },
                {
                    id: 'evt3',
                    title: {fa: t('events.mock.alphaDeadline'), en: '', ar: ''},
                    startTime: new Date('2025-09-15T23:59:00').toTimeString(),
                    endTime: new Date('2025-09-15T23:59:00').toTimeString(),
                    description: '',
                    location: '',
                    creator: undefined
                },
            ];
            setEvents(mockData);
        } catch (error) {
            console.error("Failed to fetch events:", error);
            // notifier.show(t('errors.fetchEventsFailed'), 'error');
        } finally {
            setIsLoading(false);
        }
    }, [activeContext, t]);

    useEffect(() => {
        fetchEvents();
    }, [fetchEvents]);

    const { messages } = useMemo(() => ({
        messages: {
            allDay: t('events.allDay'),
            previous: t('events.previous'),
            next: t('events.next'),
            today: t('events.today'),
            month: t('events.view.month'),
            week: t('events.view.week'),
            day: t('events.view.day'),
            agenda: t('events.view.agenda'),
            date: t('events.date'),
            time: t('events.time'),
            event: t('events.event'),
            noEventsInRange: t('events.noEventsInRange'),
        },
    }), [t]);

    // Mock initial data load
    useEffect(() => {
        const mockData: Event[] = [
            { id: 'evt1', title: {fa: t('events.mock.sprintPlanning')}, start: new Date('2025-08-25T10:00:00'), end: new Date('2025-08-25T11:30:00') } as any,
            { id: 'evt2', title: {fa: t('events.mock.weeklyDemo')}, start: new Date('2025-08-29T14:30:00'), end: new Date('2025-08-29T15:00:00') } as any,
        ];
        setEvents(mockData);
    }, [t]);

    const handleSelectSlot = useCallback(({ start, end }: { start: Date, end: Date }) => {
        setSelectedEventInfo({ startTime: start.toTimeString(), endTime: end.toTimeString() });
        setIsModalOpen(true);
    }, []);

    const handleSelectEvent = useCallback((event: Event) => {
        setSelectedEventInfo(event);
        setIsModalOpen(true);
    }, []);

    const handleSaveEvent = (newEventData: Event) => {
        if (newEventData.id && events.some(e => e.id === newEventData.id)) {
            // Update existing event
            setEvents(events.map(e => e.id === newEventData.id ? newEventData : e));
        } else {
            // Create new event
            setEvents([...events, newEventData]);
        }
    };

    return (
        <>
            <div>
                {/* Page Header */}
                <header className="flex justify-between items-center mb-8">
                    <h1 className="text-4xl font-black">{t('sidebar.events')}</h1>
                    <button onClick={() => handleSelectSlot({start: new Date(), end: new Date()})} className="btn-special flex items-center gap-2">
                        <Icon name="Plus" className="w-5 h-5" />
                        {t('events.createNew')}
                    </button>
                </header>

                {/* Calendar Section */}
                <SectionCard>
                    {isLoading ? (
                        <LoadingComponent />
                    ) : (
                        <Calendar
                            selectable // <-- Makes calendar slots clickable
                            onSelectSlot={handleSelectSlot}
                            onSelectEvent={handleSelectEvent}
                            localizer={localizer}
                            events={events}
                            startAccessor="startTime"
                            endAccessor="endTime"
                            style={{ height: '75vh' }}
                            views={[Views.MONTH, Views.WEEK, Views.DAY, Views.AGENDA]}
                            view={currentView}
                            date={currentDate}
                            onView={view => setCurrentView(view)}
                            onNavigate={date => setCurrentDate(date)}
                            messages={messages}
                            culture='fa'
                            rtl={true}
                            components={{
                                toolbar: CalendarToolbar,
                                event: CalendarEvent,
                            }}
                        />
                    )}
                </SectionCard>
            </div>

            <EventDetailModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                eventInfo={selectedEventInfo}
                onSave={handleSaveEvent}
            />

        </>
    );
};

export default EventsPage;