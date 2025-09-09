// src/hooks/features/useRoadmap.ts (New File)

/**
 * @file useRoadmap Hook
 * @description A comprehensive hook for creating, fetching, managing, and editing
 * modular learning roadmaps and their content.
 * @version 1.0.0
 */

import { useState, useCallback } from 'react';
import { useAppContext } from '@/context/AppContext';
import { Roadmap, RoadmapNode, RoadmapNodeContent } from '@/types/roadmaps';
import {I18nString} from "@/types";

export const useRoadmap = (roadmapId?: string) => {
    const { t, apiClient, notifier } = useAppContext();

    // --- STATE MANAGEMENT ---
    const [roadmap, setRoadmap] = useState<Roadmap | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    // --- DATA FETCHING ---
    const fetchRoadmap = useCallback(async (id: string) => {
        setIsLoading(true);
        setError(null);
        try {
            // Assumes an endpoint like GET /api/v1/roadmaps/{id}
            const response = await apiClient.getRoadmap(id);
            setRoadmap(response.data);
        } catch (err) {
            notifier.show(t('errors.fetchRoadmapFailed'), 'error');
            console.error(err, roadmapId);
        } finally {
            setIsLoading(false);
        }
    }, [apiClient, notifier, t]);

    // --- CRUD ACTIONS ---

    const createRoadmap = async (data: { title: I18nString, description: I18nString }) => {
        try {
            // Assumes an endpoint like POST /api/v1/roadmaps
            const response = await apiClient.createRoadmap(data);
            notifier.show(t('roadmaps.createSuccess'), 'success');
            return response.data as Roadmap;
        } catch (err) {
            console.log(err)
            notifier.show(t('errors.createRoadmapFailed'), 'error');
            return null;
        }
    };

    const addNode = async (parentId: string | null, nodeData: Omit<RoadmapNode, 'id' | 'children'>) => {
        if (!roadmap) return;
        try {
            // Assumes an endpoint like POST /api/v1/roadmaps/{id}/nodes
            const response = await apiClient.addRoadmapNode(roadmap.id, { parentId, ...nodeData });
            console.log(response);
            // Refresh the whole roadmap to get the new structure with the new node's ID
            await fetchRoadmap(roadmap.id);
            notifier.show(t('roadmaps.nodeAddSuccess'), 'success');
        } catch (err) {
            console.log(err)
            notifier.show(t('errors.nodeAddFailed'), 'error');
        }
    };

    const updateNode = async (nodeId: string, updatedData: Partial<RoadmapNode>) => {
        if (!roadmap) return;
        try {
            // Assumes an endpoint like PUT /api/v1/roadmaps/{id}/nodes/{nodeId}
            await apiClient.updateRoadmapNode(roadmap.id, nodeId, updatedData);
            // Refresh for consistency
            await fetchRoadmap(roadmap.id);
            notifier.show(t('roadmaps.nodeUpdateSuccess'), 'success');
        } catch (err) {
            console.log(err)
            notifier.show(t('errors.nodeUpdateFailed'), 'error');
        }
    };

    const addContentToNode = async (nodeId: string, content: RoadmapNodeContent) => {
        if (!roadmap) return;
        try {
            // Assumes an endpoint like POST /api/v1/roadmaps/{id}/nodes/{nodeId}/content
            await apiClient.addContentToNode(roadmap.id, nodeId, content);
            // Refresh for consistency
            await fetchRoadmap(roadmap.id);
            notifier.show(t('roadmaps.contentAddSuccess'), 'success');
        } catch (err) {
            console.log(err)
            notifier.show(t('errors.contentAddFailed'), 'error');
        }
    };


    return {
        // State
        roadmap,
        isLoading,
        error,
        // Actions
        fetchRoadmap,
        createRoadmap,
        addNode,
        updateNode,
        addContentToNode,
    };
};