/**
 * @file UniversalTimeline component.
 * @version 2.1.0
 * @description Renders an interactive, vertical timeline. Now uses standard theme tokens.
 */

"use client";

import { motion } from 'framer-motion';
import { useState } from 'react';
import { useAppContext } from "@/context/AppContext";

export const mockTimelineData = [
    { label: "مهر ۱۴۰۴", date: new Date(2025, 9, 1), type: 'MONTH' },
    { label: "شهریور ۱۴۰۴", date: new Date(2025, 8, 1), type: 'MONTH' },
    { label: "مرداد ۱۴۰۴", date: new Date(2025, 7, 1), type: 'MONTH_CURRENT' },
    { label: "تیر ۱۴۰۴", date: new Date(2025, 6, 1), type: 'MONTH' },
    { label: "خرداد ۱۴۰۴", date: new Date(2025, 5, 1), type: 'MONTH' },
];

interface UniversalTimelineProps {
    onDateChange: (date: Date) => void;
}

const UniversalTimeline = ({ onDateChange }: UniversalTimelineProps) => {
    const {  } = useAppContext();
    const [activeIndex, setActiveIndex] = useState(
        mockTimelineData.findIndex(item => item.type === 'MONTH_CURRENT')
    );

    const handleClick = (index: number) => {
        setActiveIndex(index);
        onDateChange(mockTimelineData[index].date);
    };

    return (
        <aside className="h-full w-48 hidden lg:flex flex-col items-center pt-8 bg-card rounded-l-2xl border-r border-border">
            <div className="relative h-full w-full overflow-y-auto no-scrollbar">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 h-full w-0.5 bg-border" />

                <div className="flex flex-col items-center gap-16 py-12">
                    {mockTimelineData.map((item, index) => (
                        <motion.div
                            key={index}
                            onClick={() => handleClick(index)}
                            className="relative flex items-center cursor-pointer group"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <div className={`
                                absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-2 transition-all duration-300
                                ${activeIndex === index
                                ? 'bg-primary scale-125 border-primary/50'
                                // CHANGED: Replaced 'bg-bg-tertiary' with 'bg-background'
                                : 'bg-background border-border group-hover:bg-primary/50'}
                            `} />
                            <span className={`
                                font-bold px-4 py-1 rounded-full text-sm transition-colors duration-300
                                ${activeIndex === index
                                ? 'text-primary'
                                // CHANGED: Replaced 'text-text-secondary' with 'text-muted-foreground'
                                : 'text-muted-foreground group-hover:text-foreground'}
                            `}>
                                {item.label}
                            </span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </aside>
    );
};

export default UniversalTimeline;