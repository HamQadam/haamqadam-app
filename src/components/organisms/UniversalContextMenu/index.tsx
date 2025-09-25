/**
 * @file UniversalContextMenu/index.tsx
 * @version 1.0.0
 * @description A global component that renders a context-aware menu
 * based on the currently selected entity in the AppContext.
 */

"use client";

import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '@/context/AppContext';
import { useOnClickOutside } from '@/hooks/useOnClickOutside';
import Icon from '@/components/atoms/Icon';
import { InteractableEntity } from '@/types';
import {useTranslator} from "@/lib/useTranslator";

type MenuItem = {
    labelKey: string;
    icon: React.ComponentProps<typeof Icon>['name'];
    action: (entity: InteractableEntity) => void;
    isFeatured?: boolean;
    isDestructive?: boolean;
};

const UniversalContextMenu = () => {
    const { state, dispatch } = useAppContext();
    const { isOpen, position, entity } = state.contextMenu;
    const menuRef = React.useRef<HTMLDivElement>(null);
    const t = useTranslator(state.language)

    const closeMenu = () => dispatch({ type: 'CLOSE_CONTEXT_MENU' });
    useOnClickOutside(menuRef, closeMenu);

    // --- Mock Actions ---
    // In a real app, these would trigger API calls or other logic.
    const handleComment = (entity: InteractableEntity) => console.log('Comment on', entity);
    const handleReact = (entity: InteractableEntity) => console.log('React to', entity);
    const handleMention = (entity: InteractableEntity) => {
        const mentionText = `@[${entity.type}:${entity.id}]`;
        navigator.clipboard.writeText(mentionText);
        // Here you would show a success toast
        console.log('Copied mention:', mentionText);
    };
    const handleConvertToTask = (entity: InteractableEntity) => console.log('Convert to Task', entity);
    const viewProfile = (entity: InteractableEntity) => console.log('View Profile', entity);


    // --- Context-Aware Menu Items ---
    const menuItems = useMemo((): MenuItem[] => {
        if (!entity) return [];

        const baseActions: MenuItem[] = [
            { labelKey: 'actions.mention', icon: 'AtSign', action: handleMention, isFeatured: true },
            { labelKey: 'actions.react', icon: 'Smile', action: handleReact },
            { labelKey: 'actions.comment', icon: 'MessageSquare', action: handleComment },
        ];

        const entitySpecificActions: Partial<Record<InteractableEntity['type'], MenuItem[]>> = {
            'PROJECT': [{ labelKey: 'actions.viewProfile', icon: 'FolderKanban', action: viewProfile }],
            'TEAM': [{ labelKey: 'actions.viewProfile', icon: 'Users', action: viewProfile }],
            'USER': [{ labelKey: 'actions.viewProfile', icon: 'User', action: viewProfile }],
            'POST': [{ labelKey: 'actions.convertToTask', icon: 'ClipboardCheck', action: handleConvertToTask }],
        };

        return [...baseActions, ...(entitySpecificActions[entity.type] || [])];
    }, [entity]);


    return (
        <AnimatePresence>
            {isOpen && entity && (
                <motion.div
                    ref={menuRef}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.15, ease: 'easeOut' }}
                    className="fixed z-50 w-64 rounded-xl shadow-2xl bg-card border border-border p-2"
                    style={{
                        top: position.y,
                        left: position.x,
                        // Add logic to prevent menu from going off-screen
                    }}
                >
                    <div className="border-b border-border p-2 mb-2">
                        <p className="text-sm font-bold truncate text-foreground">{entity.type}</p>
                        <p className="text-xs text-muted-foreground truncate">ID: {entity.id}</p>
                    </div>
                    <ul className="space-y-1">
                        {menuItems.map((item) => (
                            <li key={item.labelKey}>
                                <button
                                    onClick={() => {
                                        item.action(entity);
                                        closeMenu();
                                    }}
                                    className={`w-full flex items-center gap-3 p-2 rounded-md text-sm transition-colors
                                        ${item.isDestructive
                                        ? 'text-destructive hover:bg-destructive/10'
                                        : 'text-card-foreground hover:bg-muted'}
                                        ${item.isFeatured ? 'font-bold text-primary' : ''}
                                    `}
                                >
                                    <Icon name={item.icon} className="w-4 h-4" />
                                    <span>{t(item.labelKey)}</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default UniversalContextMenu;