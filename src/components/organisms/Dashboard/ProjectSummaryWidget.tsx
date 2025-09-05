/**
 * @file Project Summary Widget
 * @description An interactive widget displaying project progress bars with animations.
 * @version 3.0.0
 */
"use client";

import { ProjectSummary } from '@/types';
import { useAppContext } from "@/context/AppContext";
import SectionCard from '@/components/organisms/SectionCard';
import { motion } from 'framer-motion';
import Link from 'next/link';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
};

const ProjectProgressBar = ({ title, progress, href }: { title: string, progress: number, href: string }) => (
    <motion.div variants={itemVariants} whileHover={{ scale: 1.02 }} className="group">
        <Link href={href} className="cursor-pointer">
            <div className="flex justify-between items-center mb-1">
                <span className="font-semibold text-foreground group-hover:text-primary transition-colors">{title}</span>
                <span className="font-mono text-sm text-muted-foreground">{progress}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2.5 overflow-hidden">
                <motion.div
                    className="bg-primary h-2.5 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }} // A smooth ease-out quint
                />
            </div>
        </Link>
    </motion.div>
);

export const ProjectSummaryWidget = ({ projects }: { projects: ProjectSummary[] }) => {
    const { t, state: { language: currentLang } } = useAppContext();

    return (
        <SectionCard>
            <h2 className="text-2xl font-bold mb-6">{t('dashboard.projectSummary.title')}</h2>
            <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
                {projects.map(project => (
                    <ProjectProgressBar
                        key={project.id}
                        title={project.title[currentLang] || ''}
                        progress={project.progress}
                        href={`/panel/projects/${project.id}`}
                    />
                ))}
            </motion.div>
        </SectionCard>
    );
};