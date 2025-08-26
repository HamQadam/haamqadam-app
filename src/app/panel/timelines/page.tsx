/**
 * @file Timelines Hub Page.
 * @description A fully interactive, zoomable, and layered timeline hub that
 * aggregates data from multiple sources. It allows users to visualize phases,
 * events, and achievements across different contexts.
 * @version 2.0.0
 */

"use client";

import { useEffect, useState } from 'react';
import Timeline, { TimelineGroupBase, TimelineItemBase, ReactCalendarTimelineProps } from 'react-calendar-timeline';
import moment from 'moment';
import { useAppContext } from "@/context/AppContext";
import { Timeline as HamQadamTimeline, TimelineEntry } from '@/types';
import Icon from '@/components/atoms/Icon';
import LoadingComponent from '@/components/organisms/LoadingComponent';

import './timeline-custom.css'; // A new CSS file for custom styling

// --- Helper Types for the Library ---
interface TimelineGroup extends TimelineGroupBase {
    id: string;
    title: string;
}
interface TimelineItem extends TimelineItemBase<moment.Moment> {
    id: string;
    group: string;
    title: string;
    start_time: moment.Moment;
    end_time: moment.Moment;
    // Custom properties
    entryType: TimelineEntry['entryEntityType'];
    bgColor: string;
}

// --- Main Page Component ---
const TimelinesPage = () => {
    const { t, state: { activeContext, language: currentLang } } = useAppContext();

    // State
    const [availableTimelines, setAvailableTimelines] = useState<HamQadamTimeline[]>([]);
    const [selectedTimelineIds, setSelectedTimelineIds] = useState<Set<string>>(new Set());
    const [timelineData, setTimelineData] = useState<{ groups: TimelineGroup[]; items: TimelineItem[] }>({ groups: [], items: [] });
    const [isLoading, setIsLoading] = useState(true);
    const [timeframe, setTimeframe] = useState({ start: moment().add(-1, 'month'), end: moment().add(1, 'month') });
    // const [selectedItem, setSelectedItem] = useState<TimelineEntry | null>(null);

    // --- Data Fetching ---
    // 1. Fetch the list of available timelines for the current context
    useEffect(() => {
        const fetchAvailableTimelines = async () => {
            if (!activeContext) return;
            try {
                // const data = await apiClient.get(`/timelines?ownerId=${activeContext.id}`);
                const mockData: HamQadamTimeline[] = [
                    {
                        id: 'tl1',
                        title: {fa: 'تایم‌لاین بک‌اند', en: 'Backend Timeline', ar: 'الخط الزمني للواجهة الخلفية'},
                        ownerId: 'proj1',
                        name: '',
                        description: '',
                        ownerType: 'USER',
                        visibility: 'PRIVATE',
                        createdAt: ''
                    },
                    {
                        id: 'tl2',
                        title: {fa: 'تایم‌لاین فرانت‌اند', en: 'Frontend Timeline', ar: 'الخط الزمني للواجهة الأمامية'},
                        ownerId: 'proj1',
                        name: '',
                        description: '',
                        ownerType: 'USER',
                        visibility: 'PRIVATE',
                        createdAt: ''
                    },
                    {
                        id: 'tl3',
                        title: {fa: 'رویدادهای کلی', en: 'General Events', ar: 'الفعاليات العامة'},
                        ownerId: 'proj1',
                        name: '',
                        description: '',
                        ownerType: 'USER',
                        visibility: 'PRIVATE',
                        createdAt: ''
                    },
                ];
                setAvailableTimelines(mockData);
                // Select the first timeline by default
                if (mockData.length > 0) {
                    setSelectedTimelineIds(new Set([mockData[0].id]));
                }
            } catch (error) { console.error(error); }
        };
        fetchAvailableTimelines();
    }, [activeContext]);

    // 2. Fetch aggregated entries for the selected timelines
    useEffect(() => {
        const fetchAggregatedEntries = async () => {
            if (selectedTimelineIds.size === 0) {
                setTimelineData({ groups: [], items: [] });
                setIsLoading(false);
                return;
            }
            setIsLoading(true);
            try {
                // const ids = Array.from(selectedTimelineIds).join(',');
                // const entries = await apiClient.get(`/timelines/aggregate?ids=${ids}`);
                const mockEntries: TimelineEntry[] = [
                    {
                        id: 'e1',
                        timelineId: 'tl1',
                        entryEntityType: 'PHASE',
                        title: {fa: 'فاز ۱: پایه‌ریزی', en: 'Phase 1', ar: 'مرحلة 1'},
                        startTime: '2025-08-15T00:00:00Z',
                        endTime: '2025-09-05T00:00:00Z',
                        entryEntityId: '',
                        titleOverride: '',
                        displayOrder: 0
                    },
                    {
                        id: 'e2',
                        timelineId: 'tl2',
                        entryEntityType: 'PHASE',
                        title: {fa: 'فاز ۱: طراحی UI/UX', en: 'Phase 1', ar: 'مرحلة 1'},
                        startTime: '2025-08-20T00:00:00Z',
                        endTime: '2025-09-10T00:00:00Z',
                        entryEntityId: '',
                        titleOverride: '',
                        displayOrder: 0
                    },
                    {
                        id: 'e3',
                        timelineId: 'tl3',
                        entryEntityType: 'EVENT',
                        title: {fa: 'دموی هفتگی', en: 'Weekly Demo', ar: 'العرض الأسبوعي'},
                        startTime: '2025-08-29T10:00:00Z',
                        endTime: '2025-08-29T11:00:00Z',
                        entryEntityId: '',
                        titleOverride: '',
                        displayOrder: 0
                    },
                ];

                // Transform API data for the timeline library
                const selectedTimelines = availableTimelines.filter(tl => selectedTimelineIds.has(tl.id));
                const groups = selectedTimelines.map(tl => ({ id: tl.id, title: tl.title[currentLang] }));
                const items = mockEntries.map(entry => ({
                    id: entry.id,
                    group: entry.timelineId,
                    title: entry.title[currentLang],
                    start_time: moment(entry.startTime),
                    end_time: moment(entry.endTime),
                    entryType: entry.entryEntityType,
                    // Style items based on type
                    bgColor: entry.entryEntityType === 'PHASE' ? 'hsl(var(--primary) / 0.7)' : 'hsl(var(--special) / 0.7)',
                    itemProps: { 'data-type': entry.entryEntityType } as any
                }));
                setTimelineData({ groups, items });

            } catch (error) { console.error(error); }
            finally { setIsLoading(false); }
        };

        fetchAggregatedEntries();
    }, [selectedTimelineIds, availableTimelines, currentLang]);


    const handleTimelineSelect = (id: string) => {
        const newSet = new Set(selectedTimelineIds);
        if (newSet.has(id)) {
            newSet.delete(id);
        } else {
            newSet.add(id);
        }
        setSelectedTimelineIds(newSet);
    };

    const handleZoom = (unit: 'day' | 'week' | 'month' | 'year') => {
        // const visibleTimeStart = timeframe.start.clone().add(1, unit).valueOf();
        // const visibleTimeEnd = timeframe.start.clone().add(-1, unit).valueOf();
        setTimeframe({ start: moment().add(-1, unit), end: moment().add(1, unit) });
    };

    const itemRenderer: ReactCalendarTimelineProps<any, TimelineGroup>['itemRenderer'] = ({ item, getItemProps }) => {
        const itemProps = getItemProps(item.itemProps);
        return (
            <div {...itemProps} style={{...itemProps.style, background: item.bgColor, border: 'none'}}>
                <div className="text-white text-xs font-bold p-1 truncate">
                    <Icon name={item.entryType === 'PHASE' ? 'Milestone' : 'Calendar'} className="inline-block w-3 h-3 mr-1"/>
                    {item.title}
                </div>
            </div>
        );
    };

    return (
        <div className="relative h-[calc(100vh-8rem)] flex flex-col">
            {/* Header */}
            <div className="flex justify-between items-center mb-6 shrink-0">
                <h1 className="text-4xl font-black">{t('sidebar.timeline')}</h1>
                {/* <button className="btn-special flex items-center gap-2">{t('timelines.new')}</button> */}
            </div>

            {/* Control Panel */}
            <div className="section-card flex flex-wrap justify-between items-center gap-4 mb-4 shrink-0">
                <div>
                    <h3 className="font-bold mb-2">{t('timelines.visibleTimelines')}</h3>
                    <div className="flex flex-wrap gap-4">
                        {availableTimelines.map(tl => (
                            <label key={tl.id} className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={selectedTimelineIds.has(tl.id)}
                                    onChange={() => handleTimelineSelect(tl.id)}
                                    className="form-checkbox"
                                />
                                {tl.title[currentLang]}
                            </label>
                        ))}
                    </div>
                </div>
                <div className="flex items-center gap-2 bg-muted p-1 rounded-lg">
                    <button onClick={() => handleZoom('day')} className="control-btn">{t('timelines.zoom.day')}</button>
                    <button onClick={() => handleZoom('week')} className="control-btn">{t('timelines.zoom.week')}</button>
                    <button onClick={() => handleZoom('month')} className="control-btn">{t('timelines.zoom.month')}</button>
                    <button onClick={() => handleZoom('year')} className="control-btn">{t('timelines.zoom.year')}</button>
                </div>
            </div>

            {/* Timeline */}
            <div className="flex-grow">
                {isLoading ? <LoadingComponent /> : (
                    <Timeline
                        groups={timelineData.groups}
                        items={timelineData.items}
                        // defaultTimeStart={timeframe.start}
                        // defaultTimeEnd={timeframe.end}
                        visibleTimeStart={timeframe.start.valueOf()}
                        visibleTimeEnd={timeframe.end.valueOf()}
                        onTimeChange={(start, end) => setTimeframe({start: moment(start), end: moment(end)})}
                        sidebarWidth={200}
                        itemRenderer={itemRenderer}
                        canMove={false}
                        canResize={false}
                    />
                )}
            </div>
        </div>
    );
};

export default TimelinesPage;