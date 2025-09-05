/**
 * @file Projects Management Page
 * @description A dynamic, animated grid view for managing user projects.
 * @version 2.0.0
 */
"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import { Project, I18nString } from '@/types';
import Icon from '@/components/atoms/Icon';
import CreateProjectModal from "@/components/organisms/CreateProjectModal";
import SectionCard from "@/components/organisms/SectionCard";
import Button from '@/components/atoms/Button/Button';
import { useRouter } from "next/navigation";

// Mock data
const mockProjects: Project[] = [
    { id: 'proj-1', name: { fa: 'پروژه آلفا', en: 'Project Alpha' } } as Project,
    { id: 'proj-2', name: { fa: 'پروژه گاما', en: 'Project Gamma' } } as Project,
];

const ProjectCard = ({ project }: { project: Project }) => {
    const { setActiveContext, t } = useAppContext();
    const router = useRouter();

    const handleSelectProject = () => {
        setActiveContext({
            type: 'PROJECT',
            id: project.id,
            name: project.name as I18nString,
            icon: 'FolderKanban'
        });
        router.push('/panel/home');
    };

    return (
        <motion.div
            layout
            variants={{ hidden: { opacity: 0, scale: 0.9 }, visible: { opacity: 1, scale: 1 } }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="h-full"
        >
            <SectionCard className="h-full flex flex-col group hover:border-primary transition-colors">
                <h3 className="text-2xl font-bold mb-2 flex-grow">{project.name.fa}</h3>
                <Button onClick={handleSelectProject} variant="primary" className="w-full mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    {t('projects.selectProject')}
                </Button>
            </SectionCard>
        </motion.div>
    );
};

const ProjectsPage = () => {
    const { t } = useAppContext();
    const [projects, setProjects] = useState<Project[]>(mockProjects);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    const handleCreateProject = (newProject: Project) => {
        setProjects(prev => [newProject, ...prev]);
    };

    return (
        <>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-black">{t('sidebar.projects')}</h1>
                <Button onClick={() => setIsCreateModalOpen(true)} variant="special" iconName="Plus">
                    {t('projects.newProject')}
                </Button>
            </div>

            <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
                initial="hidden"
                animate="visible"
            >
                <AnimatePresence>
                    {projects.map(project => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </AnimatePresence>
            </motion.div>

            <CreateProjectModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onCreate={handleCreateProject} />
        </>
    );
};

export default ProjectsPage;