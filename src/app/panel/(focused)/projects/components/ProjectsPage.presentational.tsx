// src/app/panel/projects/ProjectsPage.presentational.tsx
"use client";
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import Button from '@/components/atoms/Button';
import ProjectCard from "../../../../../components/organisms/cards/ProjectCard";
import { ProjectsPageProps } from '@/types/projects';
import {useTranslator} from "@/lib/useTranslator";

const ProjectsPage = ({ projects, onNewProject }: ProjectsPageProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language);
    return (
        <>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-black">{t('sidebar.projects')}</h1>
                <Button onClick={onNewProject} variant="special" iconName="Plus">{t('projects.newProject')}</Button>
            </div>
            <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" variants={{ visible: { transition: { staggerChildren: 0.05 } } }} initial="hidden" animate="visible">
                <AnimatePresence>
                    {projects.map(project => <ProjectCard key={project.id} project={project} />)}
                </AnimatePresence>
            </motion.div>
        </>
    );
};
export default ProjectsPage;