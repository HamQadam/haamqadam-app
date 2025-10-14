/**
 * @file TimelineControls component.
 * @description Provides floating UI controls for the InfiniteTimeline, allowing users
 * to switch between zoom levels (daily, weekly, monthly) and quickly jump back to the present moment.
 * @version 1.0.0
 */
"use client";

import { motion } from 'framer-motion';
// import { useAppContext } from '@/context/AppContext';
import Icon from '@/components/atoms/Icon';

export type ZoomLevel = 'day' | 'week' | 'month';

interface TimelineControlsProps {
    currentZoom: ZoomLevel;
    onZoomChange: (level: ZoomLevel) => void;
    onGoToToday: () => void;
}

const TimelineControls = ({ currentZoom, onZoomChange, onGoToToday }: TimelineControlsProps) => {
    // const { t } = useAppContext();

    const zoomLevels: { level: ZoomLevel; icon: React.ComponentProps<typeof Icon>['name']; label: string }[] = [
        { level: 'day', icon: 'CalendarDays', label: 'روزانه' },
        { level: 'week', icon: 'Calendar', label: 'هفتگی' },
        { level: 'month', icon: 'Calendar', label: 'ماهانه' },
    ];

    return (
        <div className="fixed bottom-20 sm:bottom-8 end-4 sm:end-8 z-20 flex flex-col justify-center items-center gap-3">
            {/* Zoom Controls */}
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="flex flex-col gap-1 p-1 bg-card/80 backdrop-blur-md rounded-full border border-border shadow-lg"
            >
                {zoomLevels.map(({ level, icon, label }) => (
                    <button
                        key={level}
                        onClick={() => onZoomChange(level)}
                        title={label}
                        className={`w-12 h-12 flex items-center justify-center rounded-full transition-colors ${
                            currentZoom === level ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'
                        }`}
                    >
                        <Icon name={icon} />
                    </button>
                ))}
            </motion.div>

            {/* Go to Today Button */}
            <motion.button
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3 }}
                onClick={onGoToToday}
                title="برو به امروز"
                className="w-14 h-14 flex items-center justify-center rounded-full bg-secondary text-secondary-foreground shadow-lg hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110"
            >
                <Icon name="Locate" />
            </motion.button>
        </div>
    );
};

export default TimelineControls;