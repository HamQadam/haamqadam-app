/**
 * @file UniversalTimeline component.
 * @description Renders an interactive, vertical timeline for navigation in the Workflow Hub.
 * @version 3.0.0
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
    const { t } = useAppContext();
    const [activeIndex, setActiveIndex] = useState(
        mockTimelineData.findIndex(item => item.type === 'MONTH_CURRENT')
    );

    const handleClick = (index: number) => {
        setActiveIndex(index);
        onDateChange(mockTimelineData[index].date);
    };

    return (
        <aside className="timeline-nav">
            <div className="timeline-nav-scrollable">
                <div className="timeline-nav-line" />
                <div className="flex flex-col items-center gap-16 py-12">
                    {mockTimelineData.map((item, index) => (
                        <motion.div
                            key={index}
                            onClick={() => handleClick(index)}
                            className="timeline-nav-item"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <div className={`timeline-nav-dot ${activeIndex === index ? 'active' : 'inactive'}`} />
                            <span className={`timeline-nav-label ${activeIndex === index ? 'active' : 'inactive'}`}>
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