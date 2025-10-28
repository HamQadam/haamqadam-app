/**
 * @file Context Switcher component.
 * @version 3.0.0
 * @description A critical UI component for switching the user's active workspace.
 * It is fully theme-aware, animated, and now fetches context data dynamically from the AppContext.
 */
"use client";

import { useState, useRef, useMemo } from 'react';
import { useAppContext } from '@/context/AppContext';
import Icon from '../../atoms/Icon';
import { I18nString } from "@/types";
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { useOnClickOutside } from '@/hooks/useOnClickOutside';
import {useTranslator} from "@/lib/useTranslator";

// Animation variants remain the same
const dropdownVariants: Variants = {
    hidden: { opacity: 0, scale: 0.95, y: -10 },
    visible: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: { duration: 0.2, ease: 'easeOut', staggerChildren: 0.05 }
    }
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 },
};

// Define a more specific type for a context item
interface ContextItem {
    type: 'MY_WORKSPACE' | 'PROJECT' | 'TEAM' | 'ORGANIZATION' | 'COURSE';
    id: string | null;
    name: I18nString;
    icon: React.ComponentProps<typeof Icon>['name'];
}

const ContextSwitcher = () => {
    const { state, setActiveContext } = useAppContext();
    const t = useTranslator(state.language)
    const { isMobileView, activeContext, user } = state;
    const [isOpen, setIsOpen] = useState(false);
    const switcherRef = useRef<HTMLDivElement>(null);
    useOnClickOutside(switcherRef, () => setIsOpen(false));

    // --- DYNAMIC DATA ---
    // CHANGED: Instead of a hardcoded array, contexts are now dynamically generated
    // from the user's data stored in the global state (AppContext).
    const availableContexts: ContextItem[] = useMemo(() => {
        const userInfo = user as any
        if (!userInfo) return [];
        userInfo.teams = [{
            name: {
                fa: 'تیم توسعه',
                en: 'Develop Team',
            },
            id: 'team_1'
        },{
            name: {
                fa: 'تیم بیزینس',
                en: 'Business Team',
            },
            id: 'team_2'
        }]
        userInfo.projects = [{
            name: {
                fa: 'پروژه همقدم',
                en: 'Ham-Qadam Project'
            },
            id: 'project_1'
        }]
        userInfo.orgs = []
        userInfo.courses = [{
            name: {
                fa: 'دوره هم‌آغاز',
                en: 'Ham-Aghaz Course'
            },
            id: 'course_1'
        }]
        userInfo.journeys = []
        const contexts: ContextItem[] = [
            { type: 'MY_WORKSPACE', id: user.id, name: { en: 'My Workspace', fa: 'فضای کار من', ar: 'مساحة العمل الخاصة بي' }, icon: "SquareUser" },
        ];

        userInfo.teams?.forEach(team => contexts.push({
            type: 'TEAM',
            id: team.id,
            name: team.name,
            icon: "Users"
        }));

        userInfo.projects?.forEach(project => contexts.push({
            type: 'PROJECT',
            id: project.id,
            name: project.name,
            icon: "FolderKanban"
        }));

        userInfo.orgs?.forEach(project => contexts.push({
            type: 'ORGANIZATION',
            id: project.id,
            name: project.name,
            icon: "Building2"
        }));

        userInfo.courses?.forEach(project => contexts.push({
            type: 'COURSE',
            id: project.id,
            name: project.name,
            icon: "BookOpen"
        }));

        return contexts;
    }, [user]);

    // --- LOGIC ---
    // This handler now dispatches an action to update the global state.
    const handleContextChange = (context: ContextItem) => {
        setActiveContext(context);
        // dispatch({ type: 'HYDRATE_STATE', payload: { activeContext: context } });
        setIsOpen(false);
    };

    const currentActiveContext = availableContexts.find(c =>
        c.type === activeContext.type && c.id === activeContext.id
    ) || availableContexts[0];

    const getTranslatedType = (type: string) => {
        const key = type.toLowerCase().replace('_', '');
        return t(`context.${key}`) || type;
    };

    if (!currentActiveContext) {
        return null; // Don't render if there's no context available
    }

    return (
        <div className="relative" ref={switcherRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg btn-secondary font-semibold  transition-colors duration-200 w-full ${isMobileView ? 'max-w-[200px]' : 'max-w-[240px]'}`}
            >
                <Icon name={currentActiveContext.icon} className="w-5 h-5 text-primary shrink-0" />
                <span className="font-bold truncate">{currentActiveContext.name[state.language as keyof I18nString]}</span>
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
                        className="absolute top-full mt-2 w-72 p-2 rounded-xl shadow-2xl bg-card border border-border origin-top-left ltr:left-0 rtl:right-0 z-20"
                    >
                        <p className="px-2 py-1 text-xs font-semibold text-muted-foreground ltr:text-left rtl:text-right">
                            {t('context.selectContext')}
                        </p>
                        <div className="mt-1 space-y-1">
                            {availableContexts.map(context => (
                                <motion.button
                                    key={`${context.type}-${context.id}`}
                                    variants={itemVariants}
                                    onClick={() => handleContextChange(context)}
                                    className="w-full flex items-center gap-3 p-2 rounded-md hover:bg-muted transition-colors ltr:text-left rtl:text-right"
                                >
                                    <Icon name={context.icon} className="w-5 h-5 text-primary shrink-0" />
                                    <div className="min-w-0">
                                        <p className="font-semibold text-foreground truncate">
                                            {context.name[state.language as keyof I18nString]}
                                        </p>
                                        <p className="text-xs text-muted-foreground uppercase">
                                            {getTranslatedType(context.type)}
                                        </p>
                                    </div>
                                    {activeContext.type === context.type && activeContext.id === context.id && (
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