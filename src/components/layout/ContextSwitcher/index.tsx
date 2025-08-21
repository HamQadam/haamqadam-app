/**
 * @file Context Switcher component.
 * @version 2.2.0 (Added text truncation for long names)
 */
"use client";

import { useState, useRef } from 'react';
import { useAppContext } from '@/context/AppContext';
import Icon from '../../atoms/Icon';
import { I18nString } from "@/types";
import { motion, AnimatePresence } from 'framer-motion';
import { useOnClickOutside } from '@/hooks/useOnClickOutside';
import {Variants} from "motion-dom";

const dropdownVariants: Variants = {
    hidden: { opacity: 0, scale: 0.95, y: -10 },
    visible: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: {
            duration: 0.2,
            ease: 'easeOut',
            staggerChildren: 0.05,
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 },
};

const ContextSwitcher = () => {
    const { t, state } = useAppContext();
    const { isMobileView } = state;
    const [isOpen, setIsOpen] = useState(false);
    const switcherRef = useRef<HTMLDivElement>(null);
    useOnClickOutside(switcherRef, () => setIsOpen(false));

    const availableContexts = [
        { type: 'MY_WORKSPACE', id: null, name: { en: 'My Workspace', fa: 'فضای کار من', ar: 'مساحة العمل الخاصة بي' }, icon: "SquareUser" },
        { type: 'PROJECT', id: 'proj-1', name: { en: 'Project Alpha', fa: 'پروژه آلفا', ar: 'مشروع ألفا' }, icon: "FolderKanban" },
        { type: 'TEAM', id: 'team-1', name: { en: 'Frontend Team', fa: 'تیم فرانت‌اند', ar: 'فريق الواجهة الأمامية' }, icon: "Users" },
    ];

    const handleContextChange = (context: unknown) => {
        console.log("Context changed to:", context);
        setIsOpen(false);
    }

    const activeContext = availableContexts.find(c => c.type === state.activeContext.type) || availableContexts[0];

    const getTranslatedType = (type: string) => {
        const key = type.toLowerCase().replace('_', '');
        return t(`context.${key}`) || type;
    }

    return (
        <div className="relative" ref={switcherRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                // CHANGED: Added max-w-[240px] to limit the button's width
                className={`flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary text-foreground font-semibold hover:bg-muted transition-colors duration-200 ${isMobileView ? 'max-w-[200px]' : 'max-w-[240px]'} w-full`}
            >
                {/* CHANGED: Added shrink-0 to prevent the icon from being squashed */}
                <Icon name={activeContext.icon as never} className="w-5 h-5 text-primary shrink-0" />
                {/* CHANGED: Added 'truncate' class to enable ellipsis */}
                <span className="font-bold truncate">{activeContext.name[state.language as keyof I18nString]}</span>
                <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
                    <Icon name="ChevronsUpDown" className="w-4 h-4 text-muted-foreground" />
                </motion.div>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        variants={dropdownVariants}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        className="absolute top-full mt-2 w-72 p-2 rounded-xl shadow-2xl bg-card border border-border origin-top-left ltr:left-0 rtl:right-0"
                    >
                        <p className="px-2 py-1 text-xs font-semibold text-muted-foreground ltr:text-left rtl:text-right">
                            {t('context.selectContext')}
                        </p>
                        <div className="mt-1 space-y-1">
                            {availableContexts.map(context => (
                                <motion.button
                                    key={context.type + (context.id || '')}
                                    variants={itemVariants}
                                    onClick={() => handleContextChange(context)}
                                    className="w-full flex items-center gap-3 p-2 rounded-md hover:bg-muted transition-colors ltr:text-left rtl:text-right"
                                >
                                    <Icon name={context.icon as never} className="w-5 h-5 text-primary shrink-0" />
                                    {/* CHANGED: Added min-w-0 to the container div to help flexbox truncate correctly */}
                                    <div className="min-w-0">
                                        {/* CHANGED: Added 'truncate' class to the name paragraph */}
                                        <p className="font-semibold text-foreground truncate">
                                            {context.name[state.language as keyof I18nString]}
                                        </p>
                                        <p className="text-xs text-muted-foreground uppercase">
                                            {getTranslatedType(context.type)}
                                        </p>
                                    </div>
                                    {activeContext.type === context.type && (
                                        <Icon name="Check" className="w-5 h-5 text-primary ltr:ms-auto rtl:me-auto" />
                                    )}
                                </motion.button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ContextSwitcher;