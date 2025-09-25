/**
 * @file MyActivityWidget Component
 * @description A stateless and fully controlled widget for displaying a summary of the current user's recent activities.
 * @version 1.0.0
 */
"use client";

import { useAppContext } from "@/context/AppContext";
import SectionCard from "@/components/organisms/SectionCard";
import Icon, { IconName } from "@/components/atoms/Icon";
import Button from "@/components/atoms/Button/Button";
import { motion, AnimatePresence } from "framer-motion";
import { I18nString } from "@/types";
import React from "react";
import {useTranslator} from "@/lib/useTranslator";
// For time formatting like "2 hours ago", a library like date-fns is recommended.
// import { formatDistanceToNow } from 'date-fns';
// import { fa } from 'date-fns/locale'; // For Persian locale

// ============================================================================
// SECTION: Type Definitions
// ============================================================================

/**
 * @typedef ActivityVerb
 * @description Represents the type of action performed in an activity item.
 * This should align with TimelineEntryVerb from the backend.
 */
export type ActivityVerb =
    | 'TASK_COMPLETED'
    | 'KUDOS_RECEIVED'
    | 'COMMENT_ADDED'
    | 'PROJECT_JOINED'
    | 'TASK_CREATED'
    | string;

/**
 * @interface ActivityItemData
 * @description Defines the structure for a single activity feed item.
 */
export interface ActivityItemData {
    /** A unique identifier for the activity item. */
    id: string;
    /** The verb describing the action that was taken. */
    verb: ActivityVerb;
    /** The internationalized, pre-formatted text describing the activity. */
    details: I18nString;
    /** The ISO 8601 timestamp of when the activity occurred. */
    timestamp: string;
}

/**
 * @interface MyActivityWidgetProps
 * @description Props for the MyActivityWidget component.
 */
export interface MyActivityWidgetProps {
    /** An array of activity items to display. */
    activities: ActivityItemData[];
    /** Callback function triggered when an activity item is clicked. */
    onActivityClick: (activity: ActivityItemData) => void;
    /** Callback function triggered when the "View All" button is clicked. */
    onViewAllClick: () => void;
    /** A flag to indicate if the data is currently being loaded. */
    isLoading?: boolean;
}

// ============================================================================
// SECTION: Helper Functions & Sub-Components
// ============================================================================

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.07 } },
};

const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, scale: 0.95 },
};

/**
 * Maps an activity verb to a corresponding icon name.
 */
const getIconForVerb = (verb: ActivityVerb): IconName => {
    if (verb.includes('TASK_COMPLETED')) return 'CircleCheck';
    if (verb.includes('KUDOS')) return 'Sparkles';
    if (verb.includes('COMMENT')) return 'MessageSquare';
    if (verb.includes('JOINED')) return 'LogIn';
    if (verb.includes('CREATED')) return 'CirclePlus';
    return 'History';
};

const ActivityItem = React.memo(({ item, onClick, lang }: { item: ActivityItemData, onClick: (item: ActivityItemData) => void, lang: string }) => {
    // const timeAgo = formatDistanceToNow(new Date(item.timestamp), { addSuffix: true, locale: lang === 'fa' ? fa : undefined });
    return (
        <motion.li
            layout
            variants={itemVariants}
            exit="exit"
            className="flex items-start gap-3 group cursor-pointer"
            onClick={() => onClick(item)}
        >
            <div className="w-5 h-5 flex-shrink-0 mt-0.5">
                <Icon name={getIconForVerb(item.verb)} className="w-full h-full text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
            <div className="flex-grow">
                <p className="text-foreground text-sm leading-relaxed">{item.details[lang]}</p>
                {/* <p className="text-xs text-muted-foreground/80">{timeAgo}</p> */}
            </div>
        </motion.li>
    );
});
ActivityItem.displayName = 'ActivityItem';


// ============================================================================
// SECTION: Main Widget Component
// ============================================================================

/**
 * @name MyActivityWidget
 * @description A personalized feed summarizing the current user's recent activities.
 * @param {MyActivityWidgetProps} props The component props.
 * @returns {React.ReactElement}
 */
export const MyActivityWidget = ({ activities, onActivityClick, onViewAllClick, isLoading = false }: MyActivityWidgetProps) => {
    const { state: { language: currentLang } } = useAppContext();
    const t = useTranslator(currentLang)


    const renderContent = () => {
        if (isLoading) {
            return (
                <div className="space-y-4">
                    {Array.from({ length: 5 }).map((_, index) => (
                        <div key={index} className="flex items-start gap-3">
                            <div className="w-5 h-5 bg-muted rounded-full animate-pulse" />
                            <div className="h-4 w-full bg-muted rounded animate-pulse" />
                        </div>
                    ))}
                </div>
            );
        }

        if (!activities || activities.length === 0) {
            return (
                <motion.div initial="hidden" animate="visible" variants={itemVariants}>
                    <p className="text-center text-muted-foreground py-4">{t('dashboard.myActivity.noActivity')}</p>
                </motion.div>
            );
        }

        return (
            <motion.ul
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-4"
            >
                <AnimatePresence>
                    {activities.map(item => (
                        <ActivityItem key={item.id} item={item} onClick={onActivityClick} lang={currentLang} />
                    ))}
                </AnimatePresence>
            </motion.ul>
        );
    };

    return (
        <SectionCard>
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold">{t('dashboard.myActivity.title')}</h3>
                {!isLoading && activities && activities.length > 0 && (
                    <Button variant="ghost" size="sm" onClick={onViewAllClick}>
                        {t('actions.viewAll')}
                    </Button>
                )}
            </div>
            {renderContent()}
        </SectionCard>
    );
};