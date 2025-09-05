/**
 * @file InteractiveTimelineWidget (V3 - The Definitive Version)
 * @description A highly advanced, multi-layered, and interactive timeline component that serves as the
 * project's "living map." It features zoom controls, toggleable data layers (phases, tasks, events),
 * and deep interactivity, allowing users to gain critical insights and manage workflows visually.
 * @version 3.0.0
 */
"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import { Task, Event, UserSummary } from '@/types';
import Icon from '@/components/atoms/Icon';
import SectionCard from '@/components/organisms/SectionCard';
import UserAvatar from '@/components/atoms/UserAvatar';

// ============================================================================
// SECTION: Rich Mock Data for the Advanced Timeline
// ============================================================================
const mockAdvancedTimelineData = {
    sprints: [
        { id: 'sprint1', title: 'اسپرینت ۱: پایه‌ریزی', start: 0, end: 45 },
        { id: 'sprint2', title: 'اسپرینت ۲: فیچرهای اصلی', start: 45, end: 90 },
    ],
    tasks: [
        { id: 'task1', title: 'طراحی UI Kit', start: 5, end: 25, assignee: { fullName: { fa: 'سارا' } } as UserSummary, type: 'TEAM' },
        { id: 'task-my-1', title: 'نوشتن مستندات API', start: 20, end: 40, assignee: { fullName: { fa: 'شما' } } as UserSummary, type: 'MINE' },
        { id: 'task2', title: 'پیاده‌سازی لاگین', start: 48, end: 70, assignee: { fullName: { fa: 'علی' } } as UserSummary, type: 'TEAM' },
        { id: 'task-my-2', title: 'مرور کدها', start: 72, end: 85, assignee: { fullName: { fa: 'شما' } } as UserSummary, type: 'MINE' },
    ],
    events: [
        { id: 'event1', title: 'دموی هفتگی', start: 30, type: 'EVENT' },
        { id: 'achieve1', title: 'لانچ نسخه آلفا', start: 95, type: 'MILESTONE' },
    ],
};

type Layer = 'myTasks' | 'teamTasks' | 'events';

// ============================================================================
// SECTION: Child Components for Rendering Timeline Items
// ============================================================================

const TimelineBar = ({ item, colorClass, onBarClick }: any) => (
    <div
        onClick={() => onBarClick(item)}
        title={item.title}
        className={`absolute h-8 ${colorClass} rounded-md flex items-center px-3 text-sm font-bold cursor-pointer hover:ring-2 hover:ring-offset-2 hover:ring-offset-card transition-all`}
        style={{ left: `${item.start}%`, width: `${item.end - item.start}%` }}
    >
        <span className="truncate">{item.title}</span>
    </div>
);

const TimelineTask = ({ task, onTaskClick }: any) => (
    <motion.div
        layout
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => onTaskClick(task)}
        title={task.title}
        className="absolute h-10 bg-card border-2 border-border rounded-full flex items-center px-2 text-sm font-semibold cursor-pointer hover:scale-105 hover:z-10 transition-transform shadow-md"
        style={{ left: `${task.start}%`, width: `${task.end - task.start}%` }}
    >
        <UserAvatar user={task.assignee} size="sm" className="!w-6 !h-6" />
        <span className="truncate mx-2">{task.title}</span>
    </motion.div>
);

const TimelineMarker = ({ marker, onEventClick }: any) => (
    <motion.div
        onClick={() => onEventClick(marker)}
        title={marker.title}
        className="absolute top-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer group"
        style={{ left: `${marker.start}%` }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
    >
        <div className="w-0.5 h-4 bg-border"></div>
        <Icon name={marker.type === 'EVENT' ? 'Calendar' : 'Trophy'} className="w-7 h-7 p-1 bg-card border-2 border-special rounded-full text-special" />
        <span className="absolute -top-8 text-xs bg-card p-1 px-2 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">{marker.title}</span>
    </motion.div>
);


// ============================================================================
// SECTION: The Main Advanced Timeline Widget
// ============================================================================

export const AdvancedTimelineWidget = ({ onTaskClick, onEventClick }: { onTaskClick: (task: any) => void, onEventClick: (event: any) => void }) => {
    const { t } = useAppContext();
    const [activeLayers, setActiveLayers] = useState<Set<Layer>>(new Set(['myTasks', 'teamTasks', 'events']));

    const toggleLayer = (layer: Layer) => {
        const newLayers = new Set(activeLayers);
        if (newLayers.has(layer)) {
            newLayers.delete(layer);
        } else {
            newLayers.add(layer);
        }
        setActiveLayers(newLayers);
    };

    const layerToggles: { id: Layer; icon: React.ComponentProps<typeof Icon>['name']; label: string }[] = [
        { id: 'myTasks', icon: 'UserCheck', label: 'وظایف من' },
        { id: 'teamTasks', icon: 'Users', label: 'تیم' },
        { id: 'events', icon: 'Calendar', label: 'رویدادها' },
    ];

    return (
        <SectionCard>
            {/* Widget Header with Controls */}
            <header className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
                <h3 className="widget-header !mb-0"><Icon name="SquareChartGantt" /> نقشه زنده پروژه</h3>
                <div className="flex items-center gap-2 p-1 bg-muted rounded-lg">
                    {layerToggles.map(toggle => (
                        <button
                            key={toggle.id}
                            onClick={() => toggleLayer(toggle.id)}
                            title={toggle.label}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${activeLayers.has(toggle.id) ? 'bg-card shadow-sm' : 'opacity-50 hover:opacity-100'}`}
                        >
                            <Icon name={toggle.icon} className="w-4 h-4" />
                            {toggle.label}
                        </button>
                    ))}
                </div>
            </header>

            {/* Timeline Body */}
            <div className="space-y-2">
                {/* Sprints/Phases Lane (Always Visible) */}
                <div className="relative w-full h-8">
                    {mockAdvancedTimelineData.sprints.map(sprint => (
                        <TimelineBar key={sprint.id} item={sprint} colorClass="bg-primary/30 text-primary-foreground" onBarClick={() => {}} />
                    ))}
                </div>

                {/* Tasks & Events Lanes */}
                <div className="relative w-full h-20 border-y border-dashed border-border py-2">
                    <AnimatePresence>
                        {activeLayers.has('teamTasks') && mockAdvancedTimelineData.tasks.filter(t => t.type === 'TEAM').map(task => (
                            <TimelineTask key={task.id} task={task} onTaskClick={onTaskClick} />
                        ))}
                    </AnimatePresence>
                    <AnimatePresence>
                        {activeLayers.has('myTasks') && mockAdvancedTimelineData.tasks.filter(t => t.type === 'MINE').map(task => (
                            <TimelineTask key={task.id} task={task} onTaskClick={onTaskClick} />
                        ))}
                    </AnimatePresence>
                    <AnimatePresence>
                        {activeLayers.has('events') && mockAdvancedTimelineData.events.map(marker => (
                            <TimelineMarker key={marker.id} marker={marker} onEventClick={onEventClick} />
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </SectionCard>
    );
};