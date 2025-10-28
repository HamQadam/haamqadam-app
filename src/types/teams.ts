// src/types/teams.ts (New File)
import { Team, UserSummary } from '@/types';

export type TeamWithStats = Team & { members: UserSummary[], projectCount: number, progress: number };

export interface TeamsPageProps {
    teams: TeamWithStats[];
    onNewTeam: () => void;
}