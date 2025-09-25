/**
 * @file ActionItemsWidget Component
 * @description A stateless and fully controlled widget for displaying items that require direct user action,
 * such as approvals or reviews. It is designed to be highly actionable and integrated into dashboards.
 * @version 1.0.0
 */
"use client";

import { useAppContext } from "@/context/AppContext";
import SectionCard from "@/components/organisms/SectionCard";
import Icon, { IconName } from "@/components/atoms/Icon";
import Button from "@/components/atoms/Button/Button";
import { motion, AnimatePresence } from "framer-motion";
import { I18nString, User } from "@/types";
import {useTranslator} from "@/lib/useTranslator";

// ============================================================================
// SECTION: Animation Variants
// ============================================================================

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
    exit: { opacity: 0, scale: 0.95 },
};

// ============================================================================
// SECTION: Type Definitions
// ============================================================================

/**
 * @interface ActionItem
 * @description Defines the structure of an item requiring user action.
 */
export interface ActionItem {
    /** A unique identifier for the action item. */
    id: string;
    /** The type of action required, used to determine the icon and behavior. */
    type: 'REVIEW_REQUEST' | 'EXPENSE_APPROVAL' | string;
    /** The internationalized title or description of the action item. */
    title: I18nString;
    /** The user who initiated the action request (optional). */
    from?: User;
}

/**
 * @interface ActionItemsWidgetProps
 * @description Props for the ActionItemsWidget component.
 */
export interface ActionItemsWidgetProps {
    /** An array of action items to display. */
    items: ActionItem[];
    /** Callback function triggered when a user clicks the "View" button on an item. */
    onItemClick: (itemId: string) => void;
    /** A flag to indicate if the data is currently being loaded. */
    isLoading?: boolean;
}

// ============================================================================
// SECTION: Main Widget Component
// ============================================================================

/**
 * @name ActionItemsWidget
 * @description A critical widget showing items awaiting the user's direct action.
 * This component is presentational and relies on its parent for data and logic.
 * @param {ActionItemsWidgetProps} props The component props.
 * @returns {React.ReactElement}
 */
export const ActionItemsWidget = ({ items, onItemClick, isLoading = false }: ActionItemsWidgetProps) => {
    const { state: { language: currentLang } } = useAppContext();
    const t = useTranslator(currentLang)

    /**
     * @description Maps an action item type to a corresponding icon name.
     * @param {string} type The type of the action item.
     * @returns {IconName} The name of the icon to be rendered.
     */
    const getIconForType = (type: string): IconName => {
        switch (type) {
            case 'REVIEW_REQUEST': return 'FileCheck';
            case 'EXPENSE_APPROVAL': return 'Banknote';
            case 'MEMBERSHIP_REQUEST': return 'UserPlus';
            default: return 'TriangleAlert';
        }
    };

    const renderContent = () => {
        if (isLoading) {
            return (
                <div className="flex justify-center items-center h-24">
                    <Icon name="Loader" className="animate-spin text-primary" size={24} />
                </div>
            );
        }

        if (items.length === 0) {
            return (
                <motion.div initial="hidden" animate="visible" variants={itemVariants}>
                    <p className="text-center text-muted-foreground py-4">{t('dashboard.actionItems.noItems')}</p>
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
                    {items.map(item => (
                        <motion.div
                            layout
                            key={item.id}
                            variants={itemVariants}
                            exit="exit"
                            className="flex items-center gap-4 p-3 bg-muted/80 rounded-lg"
                        >
                            <Icon name={getIconForType(item.type)} className="w-6 h-6 text-warning flex-shrink-0" />
                            <div className="flex-grow min-w-0">
                                <p className="font-semibold text-foreground truncate" title={item.title[currentLang]}>
                                    {item.title[currentLang]}
                                </p>
                                {item.from && (
                                    <p className="text-sm text-muted-foreground">
                                        {t('common.from')}: {item.from.fullName[currentLang]}
                                    </p>
                                )}
                            </div>
                            <Button
                                variant='secondary'
                                size='sm'
                                onClick={() => onItemClick(item.id)}
                            >
                                {t('actions.view')}
                            </Button>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>
        );
    }

    return (
        <SectionCard>
            <h2 className="text-2xl font-bold mb-4">{t('dashboard.actionItems.title')}</h2>
            {renderContent()}
        </SectionCard>
    );
};