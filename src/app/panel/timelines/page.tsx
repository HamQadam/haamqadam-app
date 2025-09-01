/**
 * @file Timelines Hub Page.
 * @description A fully custom, beautiful, and functional interface for creating,
 * layering, and managing collaborative timelines as real entities in time.
 * @version 7.0.0
 */
"use client";

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import { Timeline as HamQadamTimeline, TimelineEntry, UserSummary } from '@/types';
import Icon from '@/components/atoms/Icon';
import SectionCard from '@/components/organisms/SectionCard';
import UserAvatar from '@/components/atoms/UserAvatar';
import './timelines.css';
import CreateTimelineModal from "@/components/organisms/CreateTimelineModal";

// --- Mock Data ---
const mockUsers: UserSummary[] = [
    { id: 'user-1', fullName: { fa: 'سارا رضایی' } } as UserSummary,
    { id: 'user-2', fullName: { fa: 'علی محمدی' } } as UserSummary,
];
const mockTimelines: (HamQadamTimeline & { members: UserSummary[] })[] = [
    { id: 'tl1', title: {fa: 'تایم‌لاین پروژه آلفا'}, members: mockUsers } as any,
    { id: 'tl2', title: {fa: 'برنامه‌ریزی شخصی من'}, members: [mockUsers[0]] } as any,
];
const mockEntries: (TimelineEntry & { color: string })[] = [
    { id: 'e1', timelineId: 'tl1', entryEntityType: 'PHASE', title: {fa: 'فاز ۱: تحقیق'}, startTime: '2025-08-01T00:00:00Z', endTime: '2025-08-20T00:00:00Z', color: 'bg-primary' } as any,
    { id: 'e2', timelineId: 'tl1', entryEntityType: 'PHASE', title: {fa: 'فاز ۲: طراحی'}, startTime: '2025-08-21T00:00:00Z', endTime: '2025-09-10T00:00:00Z', color: 'bg-primary/80' } as any,
    { id: 'e3', timelineId: 'tl1', entryEntityType: 'EVENT', title: {fa: 'دمو'}, startTime: '2025-08-29T10:00:00Z', endTime: '2025-08-29T11:00:00Z', color: 'bg-special' } as any,
    { id: 'e4', timelineId: 'tl2', entryEntityType: 'TASK', title: {fa: 'گزارش ماهانه'}, startTime: '2025-08-25T00:00:00Z', endTime: '2025-08-27T00:00:00Z', color: 'bg-info' } as any,
];

const getPositionAndWidth = (start: string, end: string, month: number) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    const daysInMonth = 30; // Simplified for mock

    const startDay = startDate.getMonth() === month ? startDate.getDate() : 1;
    const endDay = endDate.getMonth() === month ? endDate.getDate() : daysInMonth;

    const left = ((startDay - 1) / daysInMonth) * 100;
    const width = ((endDay - startDay) / daysInMonth) * 100;

    return { left: `${left}%`, width: `${width}%` };
};

const TimelineLane = ({ timeline, entries }: { timeline: HamQadamTimeline & { members: UserSummary[] }, entries: (TimelineEntry & { color: string })[]}) => {
    const { state: { language: currentLang } } = useAppContext();
    const currentMonth = 8; // August (for mock data)

    return (
        <div className="timeline-lane">
            <header className="flex items-center justify-between mb-2">
                <h4 className="text-lg font-bold text-foreground">{timeline.title[currentLang]}</h4>
                <div className="flex items-center -space-x-2 rtl:space-x-reverse">
                    {timeline.members.map(m => <UserAvatar key={m.id} user={m} size="sm" />)}
                    <button className="w-8 h-8 rounded-full bg-muted border-2 border-card flex items-center justify-center hover:bg-primary/20 transition-colors" title="دعوت اعضا">
                        <Icon name="Plus" className="w-4 h-4" />
                    </button>
                </div>
            </header>
            <div className="relative h-12 w-full bg-background rounded-md">
                {entries.map(entry => {
                    const { left, width } = getPositionAndWidth(entry.startTime, entry.endTime, currentMonth - 1);
                    return (
                        <motion.div
                            key={entry.id}
                            title={entry.title[currentLang] || ''}
                            className={`timeline-entry ${entry.entryEntityType.toLowerCase() === 'phase' ? 'h-12 rounded-md' : ''} ${entry.color}`}
                            style={{ left, width }}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                        >
                            <span className="truncate">{entry.title[currentLang]}</span>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
};

const TimelinesPage = () => {
    const { t, state: { language: currentLang } } = useAppContext();
    const [timelines, setTimelines] = useState(mockTimelines);
    const [visibleTimelineIds, setVisibleTimelineIds] = useState<Set<string>>(new Set(mockTimelines.map(t => t.id)));
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    const handleTimelineToggle = (id: string) => {
        const newSet = new Set(visibleTimelineIds);
        if (newSet.has(id)) newSet.delete(id);
        else newSet.add(id);
        setVisibleTimelineIds(newSet);
    };

    const handleCreateTimeline = (newTimeline: HamQadamTimeline) => {
        setTimelines(prev => [...prev, { ...newTimeline, members: [] }]);
    };

    const visibleTimelines = useMemo(() => timelines.filter(tl => visibleTimelineIds.has(tl.id)), [timelines, visibleTimelineIds]);

    return (
        <>
            <div className="flex flex-col h-full">
                <header className="flex justify-between items-center mb-6 shrink-0">
                    <h1 className="text-4xl font-black">{t('sidebar.timeline')}</h1>
                    <button onClick={() => setIsCreateModalOpen(true)} className="btn-special flex items-center gap-2">
                        <Icon name="Plus" className="w-5 h-5" />
                        تایم‌لاین جدید بساز
                    </button>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 flex-grow">
                    {/* Control Panel */}
                    <div className="lg:col-span-1">
                        <div className="self-start sticky top-6">
                            <SectionCard>
                                <h3 className="font-bold mb-3 px-1">نمایش لایه‌ها</h3>
                                <div className="space-y-2">
                                    {timelines.map(tl => (
                                        <div
                                            key={tl.id}
                                            onClick={() => handleTimelineToggle(tl.id)}
                                            className={`flex items-center justify-between p-3 rounded-lg border-2 border-transparent transition-all cursor-pointer ${visibleTimelineIds.has(tl.id) ? 'selected' : ''}`}
                                        >
                                            <div className="flex items-center gap-3">
                                                <Icon name={visibleTimelineIds.has(tl.id) ? "SquareCheck" : "Square"} className="w-5 h-5" />
                                                <span className="font-semibold">{tl.title[currentLang]}</span>
                                            </div>
                                            <Icon name="MessageSquareMore" className="w-5 h-5 text-muted-foreground" />
                                        </div>
                                    ))}
                                </div>
                            </SectionCard>
                        </div>
                    </div>

                    {/* Timeline Visualization */}
                    <div className="lg:col-span-3">
                        <AnimatePresence>
                            {visibleTimelines.length > 0 ? (
                                <motion.div
                                    className="space-y-8"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1, transition: { staggerChildren: 0.1 } }}
                                >
                                    {visibleTimelines.map(tl => (
                                        <motion.div key={tl.id} layout initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }}>
                                            <TimelineLane
                                                timeline={tl}
                                                entries={mockEntries.filter(e => e.timelineId === tl.id)}
                                            />
                                        </motion.div>
                                    ))}
                                </motion.div>
                            ) : (
                                <div className="h-full flex items-center justify-center">
                                    <p className="text-center text-muted-foreground py-12">هیچ تایم‌لاینی برای نمایش انتخاب نشده است.</p>
                                </div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            <CreateTimelineModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                onCreate={handleCreateTimeline}
            />
        </>
    );
};

export default TimelinesPage;