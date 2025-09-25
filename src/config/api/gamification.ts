// --- Gamification Subsystem ---

import {ApiDescriptor, ApiResponse} from "@/lib/apiClient";
import {Kudos} from "@/types";
import {LeaderboardUser} from "@/types/leaderboard";

/**
 * @description Gives kudos to another user.
 */
export const GiveKudosAPI: ApiDescriptor<Partial<Kudos>, ApiResponse<Kudos>> = {
    service: 'CORE',
    path: '/gamification/kudos',
    method: 'POST',
};

/**
 * @description Fetches the leaderboard.
 */
export const GetLeaderboardAPI: ApiDescriptor<{ scopeType: string; scopeId: string }, ApiResponse<LeaderboardUser[]>> = {
    service: 'CORE',
    path: '/gamification/leaderboard',
    method: 'GET',
    useQuery: true,
};
