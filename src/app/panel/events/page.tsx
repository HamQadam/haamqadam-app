/**
 * @file Events & Calendar Page
 * @description A full-featured, context-aware calendar page for managing events.
 * @version 3.0.0
 */
"use client";

import { useState, useMemo } from 'react';
import { Calendar, dateFnsLocalizer, Views, View } from 'react-big-calendar';
import { format, getDay, parse, startOfWeek } from 'date-fns';
import { faIR } from 'date-fns/locale';
import { useAppContext } from "@/context/AppContext";
import { Event } from '@/types';
import Icon from '@/components/atoms/Icon';
import SectionCard from '@/components/organisms/SectionCard';
import EventDetailModal from "@/components/organisms/EventDetailModal";
import 'react-big-calendar/lib/css/react-big-calendar.css';
import './calendar-custom.css';
import Button from '@/components/atoms/Button/Button';

const localizer = dateFnsLocalizer({ format, parse, startOfWeek: (date) => startOfWeek(date, { locale: faIR }), getDay, locales: { 'fa': faIR } });

const EventsPage = () => {
    const { t } = useAppContext();
    const [events, setEvents] = useState<Event[]>([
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
    ] as any);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedEventInfo, setSelectedEventInfo] = useState<Partial<Event> | null>(null);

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

    const handleOpenModal = (slotInfo?: any) => {
        setSelectedEventInfo(slotInfo || {});
        setIsModalOpen(true);
    };

    return (
        <>
            <header className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-black">{t('sidebar.events')}</h1>
                <Button variant="special" iconName="Plus" onClick={() => handleOpenModal()}>
                    {t('events.createNew')}
                </Button>
            </header>
            <SectionCard>
                <Calendar
                    selectable
                    localizer={localizer}
                    events={events}
                    startAccessor="start"
                    endAccessor="end"
                    messages={messages}
                    culture='fa'
                    rtl={true}
                    onSelectSlot={handleOpenModal}
                    onSelectEvent={handleOpenModal}
                />
            </SectionCard>
            <EventDetailModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} eventInfo={selectedEventInfo} onSave={() => {}} />
        </>
    );
};
export default EventsPage;