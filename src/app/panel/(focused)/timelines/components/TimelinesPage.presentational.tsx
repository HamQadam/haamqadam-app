// src/app/panel/timelines/TimelinesPage.presentational.tsx (New Component)

/**
 * @file Timelines Hub Page - Presentational
 * @description Renders the UI for creating, layering, and managing timelines.
 * @version 8.0.0
 */
"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import Icon from '@/components/atoms/Icon';
import SectionCard from '../../../../../components/organisms/cards/SectionCard';
import Timeline from "../../../(hubs)/workflow/components/Timeline";
import Button from '@/components/atoms/Button';
import { TimelinesPageProps } from '@/types/timelines';
import './timelines.css';
import {MoreHorizontalIcon} from "lucide-react";
import {useTranslator} from "@/lib/useTranslator";

const TimelinesPage = ({
                           allTimelines,
                           visibleTimelines,
                           entriesByTimeline,
                           visibleTimelineIds,
                           onTimelineToggle,
                           onNewTimeline
                       }: TimelinesPageProps) => {
    const { state: { language: currentLang } } = useAppContext();
    const t = useTranslator(currentLang);


    return (
        <div className="flex flex-col h-full">
            <header className="flex justify-between items-center mb-6 shrink-0">
                <h1 className="text-4xl font-black">{t('sidebar.timeline')}</h1>
                <Button variant="special" iconName="Plus" onClick={onNewTimeline}>
                    {t('timelines.newTimeline')}
                </Button>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 flex-grow">
                {/* Control Panel */}
                <aside className="lg:col-span-1">
                    <div className="self-start sticky top-6">
                        <SectionCard>
                            <h3 className="font-bold text-lg mb-3 px-1">{t('timelines.layersTitle')}</h3>
                            <div className="space-y-2">
                                {allTimelines.map(tl => (
                                    <div
                                        key={tl.id}
                                        onClick={() => onTimelineToggle(tl.id)}
                                        className={`flex items-center justify-between p-3 rounded-lg border-2 transition-all cursor-pointer ${visibleTimelineIds.has(tl.id) ? 'border-primary bg-primary/5' : 'border-transparent hover:bg-muted'}`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <Icon name={visibleTimelineIds.has(tl.id) ? "SquareCheck" : "Square"} className={`w-5 h-5 transition-colors ${visibleTimelineIds.has(tl.id) ? 'text-primary' : 'text-muted-foreground'}`} />
                                            <span className="font-semibold">{tl.title[currentLang]}</span>
                                        </div>
                                        {/* Placeholder for future actions like 'edit' or 'share' */}
                                        <MoreHorizontalIcon className="w-5 h-5 text-muted-foreground opacity-50" />
                                    </div>
                                ))}
                            </div>
                        </SectionCard>
                    </div>
                </aside>

                {/* Timeline Visualization */}
                <main className="lg:col-span-3">
                    <AnimatePresence>
                        {visibleTimelines.length > 0 ? (
                            <motion.div className="space-y-8" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { staggerChildren: 0.1 } }}>
                                {visibleTimelines.map(tl => (
                                    <motion.div key={tl.id} layout initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }}>
                                        <Timeline
                                            timeline={tl as any}
                                            entries={entriesByTimeline[tl.id] as any || []}
                                        />
                                    </motion.div>
                                ))}
                            </motion.div>
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center text-center text-muted-foreground p-8 rounded-lg border-2 border-dashed">
                                <Icon name="EyeOff" size={48} className="mb-4" />
                                <h3 className="text-xl font-bold">{t('timelines.noTimelinesSelected.title')}</h3>
                                <p>{t('timelines.noTimelinesSelected.description')}</p>
                            </div>
                        )}
                    </AnimatePresence>
                </main>
            </div>
        </div>
    );
};

export default TimelinesPage;