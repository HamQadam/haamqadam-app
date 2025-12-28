import apiClient from "@/lib/apiClient";
import {
    GetMeAPI,
    UpdateMeAPI,
    GetProfileAPI,
    CreateTeamAPI,
    GetTeamAPI,
    UpdateTeamAPI,
    InviteTeamMemberAPI,
    UpdateTeamMemberAPI,
    RemoveTeamMemberAPI,
    CreateOrganizationAPI,
    GetOrganizationAPI,
    ListUsersAPI
} from "@/config/api/identity";
import { Organization, Team, User } from "@/types";
import useSWR from "swr";

// Fetcher function for SWR
const fetcher = (descriptor: any, params?: any) => apiClient.call(descriptor, params).then(res => res.data);

export const useIdentity = () => {
    const { data: user, error, isLoading, mutate } = useSWR('me', () => fetcher(GetMeAPI));

    const updateProfile = async (data: Partial<User>) => {
        const res = await apiClient.call(UpdateMeAPI, data);
        await mutate(); // Revalidate user data
        return res;
    };

    return {
        user,
        isLoading,
        isError: error,
        mutate,
        actions: {
            updateProfile
        }
    };
};

export const usePublicProfile = (entityType: 'user' | 'team', handleOrId: string) => {
    const { data, error, isLoading } = useSWR(
        handleOrId ? [`profile`, entityType, handleOrId] : null,
        () => fetcher(GetProfileAPI, { pathParams: { entityType, handleOrId } })
    );

    return {
        profile: data,
        isLoading,
        isError: error
    };
};

export const useTeams = () => {
    const createTeam = async (data: Partial<Team>) => {
        return await apiClient.call(CreateTeamAPI, data);
    };

    return { actions: { createTeam } };
};

export const useTeamDetail = (teamId: string) => {
    const { data: team, error, isLoading, mutate } = useSWR(
        teamId ? [`team`, teamId] : null,
        () => fetcher(GetTeamAPI, { pathParams: { id: teamId } })
    );

    const updateTeam = async (data: Partial<Team>) => {
        const res = await apiClient.call(UpdateTeamAPI, { pathParams: { id: teamId }, data });
        await mutate();
        return res;
    };

    const inviteMember = async (userId: string, role: string) => {
        const res = await apiClient.call(InviteTeamMemberAPI, { pathParams: { id: teamId }, userId, role });
        await mutate();
        return res;
    };

    const updateMemberRole = async (userId: string, role: string) => {
        const res = await apiClient.call(UpdateTeamMemberAPI, { pathParams: { id: teamId, userId }, role });
        await mutate();
        return res;
    };

    const removeMember = async (userId: string) => {
        const res = await apiClient.call(RemoveTeamMemberAPI, { pathParams: { id: teamId, userId } });
        await mutate();
        return res;
    };

    return {
        team,
        isLoading,
        isError: error,
        mutate,
        actions: {
            updateTeam,
            inviteMember,
            updateMemberRole,
            removeMember
        }
    };
};

export const useOrganizations = () => {
    const createOrganization = async (data: Partial<Organization>) => {
        return await apiClient.call(CreateOrganizationAPI, data);
    };

    return { actions: { createOrganization } };
};

export const useOrganizationDetail = (orgId: string) => {
    const { data: organization, error, isLoading, mutate } = useSWR(
        orgId ? [`organization`, orgId] : null,
        () => fetcher(GetOrganizationAPI, { pathParams: { id: orgId } })
    );

    return {
        organization,
        isLoading,
        isError: error,
        mutate
    };
};

export const useUsersList = () => {
    const { data: users, error, isLoading } = useSWR('users-list', () => fetcher(ListUsersAPI));
    return { users, isLoading, isError: error };
};