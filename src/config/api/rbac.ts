// --- RBAC (Role-Based Access Control) Subsystem ---

import {ApiDescriptor, ApiResponse} from "@/lib/apiClient";
import {MembershipRequest, Role} from "@/types";

/**
 * @description Fetches all available roles.
 */
export const ListRolesAPI: ApiDescriptor<void, ApiResponse<Role[]>> = {
    service: 'CORE',
    path: '/rbac/roles',
    method: 'GET',
};

/**
 * @description Assigns a role to a user.
 */
export const AssignRoleAPI: ApiDescriptor<{ userId: string; roleId: string }, ApiResponse<void>> = {
    service: 'CORE',
    path: '/rbac/assignments',
    method: 'POST',
};

/**
 * @description Revokes a role from a user.
 */
export const RevokeRoleAPI: ApiDescriptor<{ id: string }, ApiResponse<void>> = {
    service: 'CORE',
    path: '/rbac/assignments/:id',
    method: 'DELETE',
};

/**
 * @description Creates a membership request (invite or join request).
 */
export const CreateMembershipRequestAPI: ApiDescriptor<Partial<MembershipRequest>, ApiResponse<MembershipRequest>> = {
    service: 'CORE',
    path: '/rbac/requests',
    method: 'POST',
};

/**
 * @description Lists membership requests based on filters.
 */
export const ListMembershipRequestsAPI: ApiDescriptor<{ targetEntityId?: string }, ApiResponse<MembershipRequest[]>> = {
    service: 'CORE',
    path: '/rbac/requests',
    method: 'GET',
    useQuery: true,
};

/**
 * @description Accepts a membership request.
 */
export const AcceptMembershipRequestAPI: ApiDescriptor<{ id: string }, ApiResponse<void>> = {
    service: 'CORE',
    path: '/rbac/requests/:id/accept',
    method: 'POST',
};

/**
 * @description Rejects a membership request.
 */
export const RejectMembershipRequestAPI: ApiDescriptor<{ id: string }, ApiResponse<void>> = {
    service: 'CORE',
    path: '/rbac/requests/:id/reject',
    method: 'POST',
};
