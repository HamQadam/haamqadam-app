// src/app/panel/projects/page.tsx
"use client";
import { useState } from 'react';
import { Project } from '@/types';
import CreateProjectModal from "@/components/organisms/CreateProjectModal";
import ProjectsPage from './ProjectsPage.presentational';

const MOCK_PROJECTS: Project[] = [
    { id: 'proj-1', name: { fa: 'پروژه آلفا', en: 'Project Alpha' } } as Project,
    { id: 'proj-2', name: { fa: 'پروژه گاما', en: 'Project Gamma' } } as Project,
];

const ProjectsContainer = () => {
    const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    const handleCreateProject = (newProject: Project) => {
        setProjects(prev => [newProject, ...prev]);
        setIsCreateModalOpen(false);
    };

    return (
        <>
            <ProjectsPage projects={projects} onNewProject={() => setIsCreateModalOpen(true)} />
            <CreateProjectModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onCreate={handleCreateProject} />
        </>
    );
};
export default ProjectsContainer;