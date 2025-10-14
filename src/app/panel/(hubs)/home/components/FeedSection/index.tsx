/**
 * @file FeedSection component.
 * @description A container component that groups related FeedCard items under a
 * contextual title (e.g., "Team Activities"). It uses stagger animations for its children.
 * @version 1.0.0
 */
"use client";

import { motion } from 'framer-motion';
import Icon from '@/components/atoms/Icon';
import React from 'react';

interface FeedSectionProps {
    icon: React.ComponentProps<typeof Icon>['name'];
    title: string;
    children: React.ReactNode;
}

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const FeedSection = ({ icon, title, children }: FeedSectionProps) => {
    return (
        <motion.section
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
        >
            {/* Section Header */}
            <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-card border border-border rounded-full">
                    <Icon name={icon} className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-muted-foreground">{title}</h3>
            </div>

            {/* Section Content with Stagger Animation */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-4"
            >
                {children}
            </motion.div>
        </motion.section>
    );
};

export default FeedSection;