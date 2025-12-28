import useSWR from 'swr';
import apiClient from "@/lib/apiClient";
import { GiveKudosAPI, GetLeaderboardAPI } from "@/config/api/gamification";
import { Kudos } from "@/types";

const fetcher = (descriptor: any, params?: any) => apiClient.call(descriptor, params).then(res => res.data);

export const useGamification = () => {
    const giveKudos = async (data: Partial<Kudos>) => {
        return await apiClient.call(GiveKudosAPI, data);
    };

    return { actions: { giveKudos } };
};

export const useLeaderboard = (scopeType: string, scopeId: string) => {
    const { data: leaderboard, error, isLoading, mutate } = useSWR(
        [`leaderboard`, scopeType, scopeId],
        () => fetcher(GetLeaderboardAPI, { queryParams: { scopeType, scopeId } })
    );

    return { leaderboard, isLoading, isError: error, mutate };
};