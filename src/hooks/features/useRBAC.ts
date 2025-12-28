import useSWR from 'swr';
import apiClient from "@/lib/apiClient";
import {
    ListRolesAPI,
    AssignRoleAPI,
    RevokeRoleAPI,
    CreateMembershipRequestAPI,
    ListMembershipRequestsAPI,
    AcceptMembershipRequestAPI,
    RejectMembershipRequestAPI
} from "@/config/api/rbac";
import { MembershipRequest } from "@/types";

const fetcher = (descriptor: any, params?: any) => apiClient.call(descriptor, params).then(res => res.data);

export const useRoles = () => {
    const { data: roles, error, isLoading } = useSWR('roles', () => fetcher(ListRolesAPI));

    const assignRole = async (userId: string, roleId: string) => {
        return await apiClient.call(AssignRoleAPI, { userId, roleId });
    };

    const revokeRole = async (assignmentId: string) => {
        return await apiClient.call(RevokeRoleAPI, { pathParams: { id: assignmentId } });
    };

    return { roles, isLoading, isError: error, actions: { assignRole, revokeRole } };
};

export const useMembershipRequests = (targetEntityId?: string) => {
    const { data: requests, error, isLoading, mutate } = useSWR(
        [`membership-requests`, targetEntityId],
        () => fetcher(ListMembershipRequestsAPI, { queryParams: { targetEntityId } })
    );

    const createRequest = async (data: Partial<MembershipRequest>) => {
        const res = await apiClient.call(CreateMembershipRequestAPI, data);
        await mutate();
        return res;
    };

    const acceptRequest = async (id: string) => {
        const res = await apiClient.call(AcceptMembershipRequestAPI, { pathParams: { id } });
        await mutate();
        return res;
    };

    const rejectRequest = async (id: string) => {
        const res = await apiClient.call(RejectMembershipRequestAPI, { pathParams: { id } });
        await mutate();
        return res;
    };

    return {
        requests,
        isLoading,
        isError: error,
        mutate,
        actions: { createRequest, acceptRequest, rejectRequest }
    };
};