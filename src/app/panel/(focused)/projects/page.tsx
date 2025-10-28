// src/app/panel/projects/page.tsx (Final Version with Real Hook)

"use client";

import { useState } from 'react';
import { I18nString } from '@/types';
import CreateProjectModal from "../../../../components/organisms/modals/CreateProjectModal";
import ProjectsPage from './components/ProjectsPage.presentational';
import { useProjects } from '@/hooks/features/useProjects'; // <-- Import the hook
import LoadingComponent from '../../../../components/organisms/share/LoadingComponent';

const ProjectsContainer = () => {
    // --- All core logic is now in the hook! ---
    const { projects, isLoading, error, createProject, refresh } = useProjects();

    // UI-specific state for the modal
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    const handleCreateProject = async (newProjectData: { name: I18nString }) => {
        const success = await createProject(newProjectData);
        if (success) {
            setIsCreateModalOpen(false); // Close modal only on successful creation
        }
    };

    if (error) {
        return <div>{error} <button onClick={refresh}>Try Again</button></div>;
    }

    if (isLoading) {
        return <LoadingComponent />;
    }

    return (
        <>
            <ProjectsPage
                projects={projects}
                onNewProject={() => setIsCreateModalOpen(true)}
            />
            <CreateProjectModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                onCreate={handleCreateProject}
            />
        </>
    );
};
export default ProjectsContainer;