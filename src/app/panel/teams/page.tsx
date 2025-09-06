// src/app/panel/teams/page.tsx
"use client";
import { useState } from 'react';
import { Team } from '@/types';
import CreateTeamModal from '@/components/organisms/CreateTeamModal';
import TeamsPage from './TeamsPage.presentational';
import { TeamWithStats } from '@/types/teams';

const MOCK_TEAMS: TeamWithStats[] = [
    { id: 'team-1', name: { fa: 'تیم طراحی' }, members: [{ id: 'u1', fullName: { fa: 'سارا' } }, { id: 'u2', fullName: { fa: 'علی' } }] as any, projectCount: 3, progress: 80 } as any,
    { id: 'team-2', name: { fa: 'تیم بک‌اند' }, members: [{ id: 'u3', fullName: { fa: 'مریم' } }] as any, projectCount: 5, progress: 65 } as any,
];

const TeamsContainer = () => {
    const [teams, setTeams] = useState(MOCK_TEAMS);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    const handleCreateTeam = (newTeam: Team) => {
        setTeams(prev => [...prev, { ...newTeam, members: (newTeam as any).members || [], projectCount: 0, progress: 0 }]);
        setIsCreateModalOpen(false);
    };

    return (
        <>
            <TeamsPage teams={teams} onNewTeam={() => setIsCreateModalOpen(true)} />
            <CreateTeamModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onCreate={handleCreateTeam} />
        </>
    );
};
export default TeamsContainer;