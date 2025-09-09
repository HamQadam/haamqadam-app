// src/hooks/features/useTeams.ts (New File)

/**
 * @file useTeams Hook
 * @description Encapsulates business logic for fetching the user's teams and creating new ones.
 * @version 1.0.0
 */

import { useState, useEffect, useCallback } from 'react';
import { useAppContext } from '@/context/AppContext';
import { Team } from '@/types';
import { I18nString } from '@/types';

// This interface should align with the CreateTeamRequest DTO in TeamDtos.kt
interface CreateTeamPayload {
    name: I18nString;
    handle: string;
    // other fields like description can be added here
}

export const useTeams = () => {
    const { t, apiClient, notifier } = useAppContext();

    // --- STATE MANAGEMENT ---
    const [teams, setTeams] = useState<Team[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    // --- DATA FETCHING ---
    const fetchTeams = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            // In a real scenario, apiClient would have a method like `apiClient.getMyTeams()`
            // For now, we simulate this call.
            console.log("Fetching teams from API...");
            // const response = await apiClient.getMyTeams();
            // setTeams(response.data);

            // Using mock data until the endpoint is available
            const mockTeams: Team[] = [
                { id: 'team-1', name: { fa: 'تیم طراحی' }, handle: 'design-team', members: [] } as any,
                { id: 'team-2', name: { fa: 'تیم بک‌اند' }, handle: 'backend-team', members: [] } as any,
            ];
            setTeams(mockTeams);

        } catch (err) {
            setError(t('errors.fetchTeamsFailed'));
            notifier.show(t('errors.fetchTeamsFailed'), 'error');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, [apiClient, t, notifier]);

    useEffect(() => {
        fetchTeams();
    }, [fetchTeams]);


    // --- ACTIONS ---
    const createTeam = async (data: { name: I18nString, handle: string }) => {
        try {
            const payload: CreateTeamPayload = {
                name: data.name,
                handle: data.handle,
            };
            // Using the actual apiClient method
            const response = await apiClient.createTeam(payload);
            const newTeam = response.data as Team;

            // Add the new team to the list for an instant UI update
            setTeams(prev => [newTeam, ...prev]);

            notifier.show(t('teams.createSuccess'), 'success');
            return true; // Indicate success
        } catch (err) {
            // The apiClient already shows an error notification
            console.error(err);
            return false; // Indicate failure
        }
    };

    return {
        teams,
        isLoading,
        error,
        createTeam,
        refresh: fetchTeams,
    };
};