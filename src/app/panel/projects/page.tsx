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
import Link from 'next/link';

// Mock data - Replace with an API call to fetch user's projects
const mockProjects: Project[] = [
    { id: 'proj-1', name: { fa: 'پروژه آلفا', en: 'Project Alpha', ar: '' }, descriptivePostId: '', status: 'ACTIVE', createdAt: '', updatedAt: '' },
    { id: 'proj-2', name: { fa: 'پروژه گاما', en: 'Project Gamma', ar: '' }, descriptivePostId: '', status: 'PLANNING', createdAt: '', updatedAt: '' },
];


const ProjectsPage = () => {
    const { t, apiClient, state, setActiveContext } = useAppContext();
    const [projects, setProjects] = useState<Project[]>([]);
    const [isLoading, setIsLoading] = useState(true);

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
                <h1 className="text-4xl font-black">{t('context.projects')}</h1>
                <button className="special-button flex items-center gap-2">
                    <Icon name="Plus" className="w-5 h-5" />
                    ایجاد پروژه جدید
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map(project => (
                    <div key={project.id} className="section-card !p-6 flex flex-col justify-between">
                        <div>
                            <h3 className="text-2xl font-bold mb-2">{project.name.fa}</h3>
                            <p className="text-text-secondary mb-4">وضعیت: {project.status}</p>
                        </div>
                        <button
                            onClick={() => handleSelectProject(project)}
                            className="primary-button w-full mt-4"
                        >
                            انتخاب پروژه
                        </button>
                    </div>
                ))}
                <div className="section-card !p-6 flex flex-col items-center justify-center border-2 border-dashed border-border-color hover:border-primary transition-colors cursor-pointer">
                    <Icon name="PlusCircle" className="w-12 h-12 text-text-secondary mb-4"/>
                    <h3 className="text-xl font-bold">ایجاد پروژه جدید</h3>
                </div>
            </div>
        </div>
    );
};

export default ProjectsPage;