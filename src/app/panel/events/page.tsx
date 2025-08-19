/**
 * @file Events & Calendar Page.
 * Provides a calendar view for managing and tracking events, meetings, and deadlines.
 * @version 1.0.0
 */

"use client";

import { useState } from 'react';
import { useAppContext } from "@/context/AppContext";
import Icon from '@/components/atoms/Icon';
import SectionCard from '@/components/organisms/SectionCard';

// Mock data for demonstration - Replace with API call
// const mockEvents = [
//     { id: 'evt1', title: 'جلسه برنامه‌ریزی اسپرینت', date: '2025-07-01T10:00:00', location: 'اتاق جلسات پروژه' },
//     { id: 'evt2', title: 'دموی هفتگی به مشتری', date: '2025-07-04T14:30:00', location: 'لینک گوگل میت' },
//     { id: 'evt3', title: 'ددلاین انتشار نسخه آلفا', date: '2025-07-15T23:59:00', location: 'Production Server' },
// ];

const EventsPage = () => {
    const { t } = useAppContext();
    const [currentDate, setCurrentDate] = useState(new Date());

    // Basic calendar logic (can be replaced with a library like react-big-calendar)
    const monthName = new Intl.DateTimeFormat('fa-IR', { month: 'long', year: 'numeric' }).format(currentDate);
    const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
    const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
    // Adjust for Persian calendar start of week (Saturday)
    const startOffset = (firstDayOfMonth + 1) % 7;
    const calendarDays = Array.from({ length: daysInMonth }, (_, i) => i + 1);

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-black">{t('sidebar.events')}</h1>
                <button className="special-button flex items-center gap-2">
                    <Icon name="Plus" className="w-5 h-5" />
                    ایجاد رویداد جدید
                </button>
            </div>

            <SectionCard>
                <div className="flex justify-between items-center mb-6">
                    <button onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() - 1)))} className="p-2 rounded-full hover:bg-bg-tertiary">
                        <Icon name="ChevronRight" />
                    </button>
                    <h2 className="text-2xl font-bold">{monthName}</h2>
                    <button onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() + 1)))} className="p-2 rounded-full hover:bg-bg-tertiary">
                        <Icon name="ChevronLeft" />
                    </button>
                </div>

                <div className="grid grid-cols-7 gap-2 text-center font-bold text-text-secondary border-b border-border-color pb-2 mb-2">
                    {['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'].map(day => <div key={day}>{day}</div>)}
                </div>

                <div className="grid grid-cols-7 gap-2">
                    {Array.from({ length: startOffset }).map((_, i) => <div key={`empty-${i}`}></div>)}
                    {calendarDays.map(day => (
                        <div key={day} className="h-28 bg-bg-primary/50 border border-border-color/50 rounded-lg p-2 text-sm">
                           <span className={new Date().getDate() === day && new Date().getMonth() === currentDate.getMonth() ? 'bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center font-bold' : ''}>
                                {day}
                           </span>
                            {/* Add event rendering logic here */}
                        </div>
                    ))}
                </div>
            </SectionCard>
        </div>
    );
};

export default EventsPage;