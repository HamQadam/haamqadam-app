/**
 * @file NotificationsWidget Component
 * @description A stateless and fully controlled widget for displaying a summary of recent unread notifications.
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

// ============================================================================
// SECTION: Animation Variants
// ============================================================================

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.07 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, scale: 0.95 },
};

// ============================================================================
// SECTION: Type Definitions
// ============================================================================

/**
 * @interface NotificationItemData
 * @description Defines the structure for a single notification item.
 * This should align with the Notification DTO from the backend.
 */
export interface NotificationItemData {
    /** A unique identifier for the notification. */
    id: string;
    /** The type of notification, used to determine the icon. */
    type: 'MENTION' | 'TASK_ASSIGNED' | 'DEADLINE_REMINDER' | 'NEW_COMMENT' | string;
    /** The internationalized message content of the notification. */
    message: I18nString;
    /** A potential link or route for navigation when the notification is clicked. */
    link?: string;
}

/**
 * @interface NotificationsWidgetProps
 * @description Props for the NotificationsWidget component.
 */
export interface NotificationsWidgetProps {
    /** An array of notification items to display. */
    notifications: NotificationItemData[];
    /** Callback function triggered when a notification item is clicked. */
    onNotificationClick: (notification: NotificationItemData) => void;
    /** Callback function triggered when the "View All" button is clicked. */
    onViewAllClick: () => void;
    /** A flag to indicate if the data is currently being loaded. */
    isLoading?: boolean;
}

// ============================================================================
// SECTION: Sub-Components
// ============================================================================

/**
 * @description Maps a notification type to a corresponding icon name.
 * @param {string} type The type of the notification.
 * @returns {IconName} The name of the icon.
 */
const getIconForType = (type: string): IconName => {
    switch (type) {
        case 'MENTION': return 'AtSign';
        case 'TASK_ASSIGNED': return 'UserCheck';
        case 'DEADLINE_REMINDER': return 'Clock';
        case 'NEW_COMMENT': return 'MessageSquare';
        default: return 'Bell';
    }
};

const NotificationItem = React.memo(({ item, onClick, lang }: { item: NotificationItemData, onClick: (item: NotificationItemData) => void, lang: string }) => (
    <motion.div
        layout
        variants={itemVariants}
        exit="exit"
        whileHover={{ backgroundColor: 'var(--primary-10)' }}
        className="flex items-center gap-3 p-3 bg-primary/5 rounded-lg cursor-pointer transition-colors"
        onClick={() => onClick(item)}
    >
        <Icon name={getIconForType(item.type)} className="w-5 h-5 text-primary flex-shrink-0" />
        <p className="text-sm font-semibold text-primary/90">{item.message[lang]}</p>
    </motion.div>
));
NotificationItem.displayName = 'NotificationItem';


// ============================================================================
// SECTION: Main Widget Component
// ============================================================================

/**
 * @name NotificationsWidget
 * @description A compact summary of the most important unread notifications.
 * @param {NotificationsWidgetProps} props The component props.
 * @returns {React.ReactElement}
 */
export const NotificationsWidget = ({ notifications, onNotificationClick, onViewAllClick, isLoading = false }: NotificationsWidgetProps) => {
    const { state: { language: currentLang } } = useAppContext();
    const t = useTranslator(currentLang)

    const renderContent = () => {
        if (isLoading) {
            return (
                <div className="space-y-3">
                    {Array.from({ length: 4 }).map((_, index) => (
                        <div key={index} className="h-12 w-full bg-muted/80 rounded-lg animate-pulse" />
                    ))}
                </div>
            );
        }

        if (!notifications || notifications.length === 0) {
            return (
                <motion.div initial="hidden" animate="visible" variants={itemVariants}>
                    <p className="text-center text-muted-foreground py-4">{t('dashboard.notifications.noNotifications')}</p>
                </motion.div>
            );
        }

        return (
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-3"
            >
                <AnimatePresence>
                    {notifications.map(item => (
                        <NotificationItem key={item.id} item={item} onClick={onNotificationClick} lang={currentLang} />
                    ))}
                </AnimatePresence>
            </motion.div>
        );
    };

    return (
        <SectionCard>
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold">{t('dashboard.notifications.title')}</h3>
                {!isLoading && notifications && notifications.length > 0 && (
                    <Button variant="ghost" size="sm" onClick={onViewAllClick}>
                        {t('actions.viewAll')}
                    </Button>
                )}
            </div>
            {renderContent()}
        </SectionCard>
    );
};