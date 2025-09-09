// src/app/panel/teams/page.tsx (Final Version with Real Hook)

"use client";

import { useState } from 'react';
import { I18nString } from '@/types';
import CreateTeamModal from '@/components/organisms/CreateTeamModal';
import TeamsPage from './TeamsPage.presentational';
import { useTeams } from '@/hooks/features/useTeams'; // <-- Import the hook
import LoadingComponent from '@/components/organisms/LoadingComponent';

const TeamsContainer = () => {
    // --- All core logic is now in the hook! ---
    const { teams, isLoading, error, createTeam, refresh } = useTeams();

    // UI-specific state for the modal
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    const handleCreateTeam = async (newTeamData: { name: I18nString, handle: string }) => {
        const success = await createTeam(newTeamData);
        if (success) {
            setIsCreateModalOpen(false); // Close modal only on successful creation
        }
    };

    if (error) {
        return <div>{error} <button onClick={refresh}>Try Again</button></div>;
    }

    // We can pass the loading state down to the presentational component
    // or handle it here for a full-page loader.
    if (isLoading) {
        return <LoadingComponent />;
    }

    return (
        <>
            <TeamsPage
                teams={teams as any} // Cast might be needed if TeamWithStats is used in Presentational
                onNewTeam={() => setIsCreateModalOpen(true)}
            />
            <CreateTeamModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                onCreate={handleCreateTeam}
            />
        </>
    );
};
export default TeamsContainer;