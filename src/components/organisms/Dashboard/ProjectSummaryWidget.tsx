/**
 * @file ProjectSummaryWidget Component
 * @description A stateless, fully controlled widget for displaying project progress bars.
 * It receives all data and emits click events to the parent component.
 * @version 4.0.0
 */
"use client";

import { ProjectSummary } from '@/types';
import { useAppContext } from "@/context/AppContext";
import SectionCard from '@/components/organisms/SectionCard';
import { motion, AnimatePresence } from 'framer-motion';
import React from 'react';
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
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 20 },
};

// ============================================================================
// SECTION: Sub-Components (Pure Presentational Components)
// ============================================================================

/**
 * @interface ProjectProgressBarProps
 * @description Props for the ProjectProgressBar component.
 */
interface ProjectProgressBarProps {
    /** The display title of the project. */
    title: string;
    /** The progress percentage (0-100). */
    progress: number;
    /** Callback function triggered when the progress bar item is clicked. */
    onClick: () => void;
}

/**
 * @description Renders an animated progress bar for a single project. It is a pure, memoized component.
 * @param {ProjectProgressBarProps} props The component props.
 * @returns {React.ReactElement}
 */
const ProjectProgressBar = React.memo(({ title, progress, onClick }: ProjectProgressBarProps) => (
    <motion.div
        variants={itemVariants}
        whileHover={{ scale: 1.02 }}
        className="group cursor-pointer"
        onClick={onClick}
    >
        <div className="flex justify-between items-center mb-1">
            <span className="font-semibold text-foreground group-hover:text-primary transition-colors">{title}</span>
            <span className="font-mono text-sm text-muted-foreground">{progress}%</span>
        </div>
        <div className="w-full bg-muted rounded-full h-2.5 overflow-hidden">
            <motion.div
                className="bg-primary h-2.5 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }} // Smooth ease-out quint
            />
        </div>
    </motion.div>
));
ProjectProgressBar.displayName = 'ProjectProgressBar';

// ============================================================================
// SECTION: Main Widget Component
// ============================================================================

/**
 * @interface ProjectSummaryWidgetProps
 * @description Props for the main ProjectSummaryWidget component.
 */
export interface ProjectSummaryWidgetProps {
    /** An array of project summary objects to be displayed. */
    projects: ProjectSummary[];
    /** Callback function to handle clicking on a project. */
    onProjectClick: (projectId: string) => void;
    /** A flag to indicate if the data is currently being loaded. */
    isLoading?: boolean;
}

/**
 * @description A presentational widget for the "Project Summary" section of the dashboard.
 * It is fully controlled by its parent component.
 * @param {ProjectSummaryWidgetProps} props The component props.
 * @returns {React.ReactElement}
 */
export const ProjectSummaryWidget = ({ projects, onProjectClick, isLoading = false }: ProjectSummaryWidgetProps) => {
    const { state: { language: currentLang } } = useAppContext();
    const t = useTranslator(currentLang)

    const renderContent = () => {
        if (isLoading) {
            // A simple loader state
            return Array.from({ length: 3 }).map((_, index) => (
                <motion.div key={index} variants={itemVariants} className="space-y-2">
                    <div className="h-5 w-3/4 bg-muted/80 rounded animate-pulse" />
                    <div className="h-2.5 bg-muted rounded-full animate-pulse" />
                </motion.div>
            ));
        }

        if (!projects || projects.length === 0) {
            return (
                <motion.p
                    variants={itemVariants}
                    className="text-center text-muted-foreground py-4"
                >
                    {t('dashboard.projectSummary.noProjects')}
                </motion.p>
            );
        }

        return (
            <AnimatePresence>
                {projects.map(project => (
                    <ProjectProgressBar
                        key={project.id}
                        title={project.title[currentLang] || ''}
                        progress={project.progress}
                        onClick={() => onProjectClick(project.id)}
                    />
                ))}
            </AnimatePresence>
        );
    }

    return (
        <SectionCard>
            <h2 className="text-2xl font-bold mb-6">{t('dashboard.projectSummary.title')}</h2>
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-6"
            >
                {renderContent()}
            </motion.div>
        </SectionCard>
    );
};