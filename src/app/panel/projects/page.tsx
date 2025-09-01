/**
 * @file Projects Management Page.
 * Allows users to view their projects, switch between them (updating the global context), and create new ones.
 * @version 1.0.0
 */

"use client";

import { useEffect, useState } from 'react';
import { useAppContext } from "@/context/AppContext";
import { Project } from '@/types'; // Assuming a basic Project type exists
import Icon from '@/components/atoms/Icon';
import LoadingComponent from '@/components/organisms/LoadingComponent';
import CreateProjectModal from "@/components/organisms/CreateProjectModal";
import SectionCard from "@/components/organisms/SectionCard";

// Mock data - Replace with an API call to fetch user's projects
const mockProjects: Project[] = [
    { id: 'proj-1', name: { fa: 'پروژه آلفا', en: 'Project Alpha', ar: '' }, descriptivePostId: '', status: 'ACTIVE', createdAt: '', updatedAt: '' },
    { id: 'proj-2', name: { fa: 'پروژه گاما', en: 'Project Gamma', ar: '' }, descriptivePostId: '', status: 'PLANNING', createdAt: '', updatedAt: '' },
];


const ProjectCard = ({ project, handleSelectProject }: { project: Project, handleSelectProject: (project: Project) => void }) => {
    // ... (ProjectCard component can be defined here or imported)
    return (
        <SectionCard className="hover:border-primary transition-colors">
            <div>
                <h3 className="text-2xl font-bold mb-2">{project.name.fa}</h3>
                <p className="text-text-secondary mb-4">وضعیت: {project.status}</p>
            </div>
            <button
                onClick={() => handleSelectProject(project)}
                className="btn-primary w-full mt-4"
            >
                انتخاب پروژه
            </button>
        </SectionCard>
    );
};

const ProjectsPage = () => {
    const { t, apiClient, setActiveContext } = useAppContext();
    const [projects, setProjects] = useState<Project[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                // In a real app, you would fetch projects associated with the user
                // const userProjects = await apiClient.listProjects();
                // setProjects(userProjects);
                setProjects(mockProjects);
            } catch (error) {
                console.error("Failed to fetch projects:", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchProjects();
    }, [apiClient]);
    const handleCreateProject = (newProject: Project) => {
        setProjects(prev => [newProject, ...prev]);
    };

    const handleSelectProject = (project: Project) => {
        setActiveContext({
            type: 'PROJECT',
            id: project.id,
            name: project.name,
        });
        // Optionally navigate to the dashboard after selection
        // router.push('/dashboard');
        alert(`کانتکست به ${project.name.fa} تغییر کرد.`);
    };

    if (isLoading) return <LoadingComponent />;

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-black">{t('sidebar.projects')}</h1>
                <button onClick={() => setIsCreateModalOpen(true)} className="btn-special flex items-center gap-2">
                    <Icon name="Plus" className="w-5 h-5" />
                    پروژه جدید
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map(project => (
                    <ProjectCard key={project.id} project={project} handleSelectProject={handleSelectProject} />
                ))}
            </div>

            <CreateProjectModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                onCreate={handleCreateProject}
            />
        </div>
    );
};

export default ProjectsPage;