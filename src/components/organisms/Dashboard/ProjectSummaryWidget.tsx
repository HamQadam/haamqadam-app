/**
 * @file Project Summary Widget
 * @description An interactive widget displaying project progress bars.
 * @version 2.0.0
 */
"use client";

import { ProjectSummary } from '@/types';
import { useAppContext } from "@/context/AppContext";
import SectionCard from '@/components/organisms/SectionCard';
import { motion } from 'framer-motion';

const ProjectProgressBar = ({ title, progress }: { title: string, progress: number }) => (
    <motion.div
        whileHover={{ scale: 1.02, x: 5 }}
        className="cursor-pointer group"
        onClick={() => alert(`Navigating to project: ${title}`)}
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
                transition={{ duration: 0.8, ease: "easeOut" }}
            />
        </div>
    </motion.div>
);


export const ProjectSummaryWidget = ({ projects }: { projects: ProjectSummary[] }) => {
    const { t, state: { language: currentLang } } = useAppContext();

    return (
        <SectionCard>
            <h2 className="text-2xl font-bold mb-6">{t('dashboard.projectSummary.title')}</h2>
            <div className="space-y-6">
                {projects.map(project => (
                    <ProjectProgressBar
                        key={project.id}
                        title={project.title[currentLang] || ''}
                        progress={project.progress}
                    />
                ))}
            </div>
        </SectionCard>
    );
};