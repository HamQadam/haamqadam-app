// src/hooks/features/useProjects.ts (New File)

/**
 * @file useProjects Hook
 * @description Encapsulates business logic for fetching the user's projects and creating new ones.
 * @version 1.0.0
 */

import { useState, useEffect, useCallback } from 'react';
import { useAppContext } from '@/context/AppContext';
import { Project, I18nString } from '@/types';
import {useTranslator} from "@/lib/useTranslator";
import {useNotifier} from "@/context/NotifierContext";
import {Call} from "@/lib/apiClient";
import {CreateProjectAPI, GetProjectAPI, GetProjectsAPI} from "@/config/api/workflow";

// This interface should align with the CreateProjectRequest DTO in ProjectDtos.kt
interface CreateProjectPayload {
    name: I18nString;
    // The owner is implicitly determined by the activeContext on the backend
}

export const useProjects = () => {
    const { state: {activeContext, language} } = useAppContext();
    const t = useTranslator(language)
    const notifier = useNotifier()

    // --- STATE MANAGEMENT ---
    const [projects, setProjects] = useState<Project[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    // --- DATA FETCHING ---
    const fetchProjects = useCallback(async () => {
        if (!activeContext.id) {
            setIsLoading(false);
            return;
        }
        setIsLoading(true);
        setError(null);
        try {
            // REAL API CALL:
            // This would likely be an endpoint that gets projects for the active context.
            const response = await Call(GetProjectsAPI, {pathParams: { id: activeContext.id }});
            // console.log(response);
            // setProjects(response.data);

            // Using mock data for now:
            // const mockProjects: Project[] = [
            //     { id: 'proj-1', name: { fa: 'پروژه آلفا' } } as Project,
            //     { id: 'proj-2', name: { fa: 'پروژه گاما' } } as Project,
            // ];
            setProjects(response.data.content);

        } catch (err) {
            setError(t('errors.fetchProjectsFailed'));
            notifier.show({message: t('errors.fetchProjectsFailed'), type: 'error'});
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, [activeContext?.id, t, notifier]);

    useEffect(() => {
        fetchProjects();
    }, []);


    // --- ACTIONS ---
    const createProject = async (data: Project) => {
        try {
            const payload: CreateProjectPayload = {
                name: data.name,
            };
            // Using the actual apiClient method, which is already defined.
            const response = await Call(CreateProjectAPI, {body: payload});
            const newProject = response.data as Project;

            // Add the new project to the list for an instant UI update
            setProjects(prev => [newProject, ...prev]);

            notifier.show({message: t('projects.createSuccess'), type: 'success'});
            return true; // Indicate success
        } catch (err) {
            // The apiClient will show a generic error. You can add more specific ones here if needed.
            console.error(err);
            return false; // Indicate failure
        }
    };

    return {
        projects,
        isLoading,
        error,
        createProject,
        refresh: fetchProjects,
    };
};