/**
 * @file MasterTimelineWidget (Direction-Aware Version)
 * @description This version resolves the critical RTL layout bug. The component now fetches the
 * current text direction from the AppContext and conditionally applies `left` or `right` CSS
 * properties for positioning. This ensures the timeline renders perfectly in both LTR (English)
 * and RTL (Persian, Arabic) languages.
 * @version 1.1.0
 */
"use client";

import { useRef, useEffect } from "react";
import { motion } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import { Task } from '@/types/tasks';
import Icon from "@/components/atoms/Icon";
import SectionCard from "@/components/organisms/SectionCard";
import Button from "@/components/atoms/Button/Button";
import UserAvatar from "@/components/atoms/UserAvatar";
import {useTranslator} from "@/lib/useTranslator";

// ============================================================================
// SECTION: Rich Mock Data & Configuration
// ============================================================================
const DAY_WIDTH = 50;
const today = new Date(2025, 8, 2);

// ============================================================================
// SECTION: The Definitive, Direction-Aware Master Timeline Widget
// ============================================================================
export const MasterTimelineWidget = ({ items, onTaskClick }: { items: any[], onTaskClick: (task: Task) => void }) => {
    // --- FIX: Get the current text direction from the context ---
    const { state: {language} } = useAppContext();
    const t = useTranslator(language)
    const isRTL = t('dir') === 'rtl';

    const timelineRef = useRef<HTMLDivElement>(null);
    const startDate = new Date(2025, 7, 18);
    const totalDays = 60;

    const getPosition = (date: Date): number => {
        const diffTime = date.getTime() - startDate.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays * DAY_WIDTH;
    };

    const getWidth = (start: Date, end: Date): number => {
        const diffTime = end.getTime() - start.getTime();
        const diffDays = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
        return diffDays * DAY_WIDTH - 4; // -4 for padding
    };

    // --- FIX: Create a helper function for direction-aware styling ---
    const getItemStyle = (start: Date, end?: Date) => {
        const position = getPosition(start);
        const width = end ? getWidth(start, end) : undefined;

        if (isRTL) {
            return { right: `${position}px`, width: width ? `${width}px` : undefined };
        }
        return { left: `${position}px`, width: width ? `${width}px` : undefined };
    };

    const handleGoToToday = () => {
        const todayPosition = getPosition(today);
        if (timelineRef.current) {
            timelineRef.current.scrollTo({
                left: todayPosition - (timelineRef.current.offsetWidth / 2),
                behavior: 'smooth'
            });
        }
    };

    useEffect(() => {
        handleGoToToday();
    }, []);

    return (
        <SectionCard className="!p-0 overflow-hidden">
            <div className="flex justify-between items-center p-4 border-b border-border">
                <h3 className="widget-header !mb-0"><Icon name="SquareChartGantt" /> تایم‌لاین فرماندهی</h3>
                <Button variant="secondary" iconName="Calendar" onClick={handleGoToToday}>برو به امروز</Button>
            </div>

            <div ref={timelineRef} className="horizontal-scrollbar p-4 relative" style={{ backgroundSize: `${DAY_WIDTH}px 100%` }}>
                <div className="relative" style={{ width: `${totalDays * DAY_WIDTH}px` }}>
                    {/* Today Marker - FIX: Now uses the style helper */}
                    <div className="absolute h-full w-0.5 bg-destructive top-0 z-20" style={getItemStyle(today)}>
                        <div className="absolute -top-3.5 -translate-x-1/2 text-xs bg-destructive text-destructive-foreground px-1.5 py-0.5 rounded-full font-semibold">امروز</div>
                    </div>

                    {/* Timeline Grid Background - FIX: Conditional border direction */}
                    <div className={`absolute inset-0 grid grid-cols-60`}>
                        {[...Array(totalDays)].map((_, i) => <div key={i} className={`h-full ${isRTL ? 'border-l' : 'border-r'} border-border/20`}></div>)}
                    </div>

                    <div className="relative space-y-2">
                        {/* Lane 1 & 2: Phases & Sprints - FIX: Now uses the style helper */}
                        <div className="relative h-20">
                            {items.filter(i => i.type === 'PHASE' || i.type === 'SPRINT').map(item => (
                                <div key={item.id} title={item.title} className={`absolute flex items-center px-3 rounded-md text-xs font-bold ${item.type === 'PHASE' ? 'bg-primary/20 h-8 top-0' : 'bg-muted h-8 top-10'}`}
                                     style={getItemStyle(item.start, item.end)}>
                                    <span className="truncate">{item.title}</span>
                                </div>
                            ))}
                        </div>
                        {/* Lane 3: Tasks - FIX: Now uses the style helper */}
                        <div className="relative h-12">
                            {items.filter(i => i.type === 'TASK').map(item => (
                                <motion.div
                                    key={item.id}
                                    title={item.title}
                                    onClick={() => onTaskClick(item)}
                                    className="absolute h-10 bg-card border-2 border-border rounded-full flex items-center px-2 text-sm font-semibold cursor-pointer shadow-md hover:scale-105 hover:z-10 transition-transform"
                                    style={getItemStyle(item.start, item.end)}
                                    whileHover={{ borderColor: 'hsl(var(--primary))' }}
                                >
                                    <UserAvatar user={item.assignee} size="sm" className="!w-6 !h-6" />
                                    <span className="truncate mx-2">{item.title}</span>
                                </motion.div>
                            ))}
                        </div>
                        {/* Lane 4: Events & Milestones - FIX: Now uses the style helper */}
                        <div className="absolute w-full h-full top-0">
                            {items.filter(i => i.type === 'EVENT' || i.type === 'MILESTONE').map(item => (
                                <div key={item.id} title={item.title} className="absolute top-[120px] flex flex-col items-center group cursor-pointer" style={getItemStyle(item.start)}>
                                    <div className="w-px h-6 bg-border"></div>
                                    <Icon name={item.type === 'EVENT' ? 'CalendarDays' : 'Trophy'} className="w-6 h-6 p-1 bg-card border-2 border-special rounded-full text-special" />
                                    <span className="absolute -top-8 text-xs bg-card p-1 px-2 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-30">{item.title}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </SectionCard>
    );
};