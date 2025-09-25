// --- Identity Subsystem ---

import {ApiDescriptor, ApiResponse} from "@/lib/apiClient";
import {Organization, Team, User, UserSummary} from "@/types";

/**
 * @description Fetches the currently authenticated user's profile.
 */
export const GetMeAPI: ApiDescriptor<void, ApiResponse<User>> = {
    service: 'CORE',
    path: '/identity/me',
    method: 'GET',
};

/**
 * @description Updates the currently authenticated user's profile.
 */
export const UpdateMeAPI: ApiDescriptor<Partial<User>, ApiResponse<User>> = {
    service: 'CORE',
    path: '/identity/me',
    method: 'PUT',
};

/**
 * @description Fetches a public profile for a user or team.
 */
export const GetProfileAPI: ApiDescriptor<{ entityType: 'user' | 'team', handleOrId: string }, ApiResponse<User | Team>> = {
    service: 'CORE',
    path: '/identity/profiles/:entityType/:handleOrId',
    method: 'GET',
};

/**
 * @description Creates a new team.
 */
export const CreateTeamAPI: ApiDescriptor<Partial<Team>, ApiResponse<Team>> = {
    service: 'CORE',
    path: '/identity/teams',
    method: 'POST',
};

/**
 * @description Fetches a team by its ID.
 */
export const GetTeamAPI: ApiDescriptor<{ id: string }, ApiResponse<Team>> = {
    service: 'CORE',
    path: '/identity/teams/:id',
    method: 'GET',
};

/**
 * @description Updates a team's information.
 */
export const UpdateTeamAPI: ApiDescriptor<{ id: string, data: Partial<Team> }, ApiResponse<Team>> = {
    service: 'CORE',
    path: '/identity/teams/:id',
    method: 'PUT',
};

/**
 * @description Invites a user to a team.
 */
export const InviteTeamMemberAPI: ApiDescriptor<{ id: string, userId: string, role: string }, ApiResponse<void>> = {
    service: 'CORE',
    path: '/identity/teams/:id/members',
    method: 'POST',
};

/**
 * @description Updates a team member's role.
 */
export const UpdateTeamMemberAPI: ApiDescriptor<{ id: string, userId: string, role: string }, ApiResponse<void>> = {
    service: 'CORE',
    path: '/identity/teams/:id/members/:userId',
    method: 'PUT',
};

/**
 * @description Removes a member from a team.
 */
export const RemoveTeamMemberAPI: ApiDescriptor<{ id: string, userId: string }, ApiResponse<void>> = {
    service: 'CORE',
    path: '/identity/teams/:id/members/:userId',
    method: 'DELETE',
};

/**
 * @description Creates a new organization.
 */
export const CreateOrganizationAPI: ApiDescriptor<Partial<Organization>, ApiResponse<Organization>> = {
    service: 'CORE',
    path: '/identity/organizations',
    method: 'POST',
};

/**
 * @description Fetches an organization by its ID.
 */
export const GetOrganizationAPI: ApiDescriptor<{ id: string }, ApiResponse<Organization>> = {
    service: 'CORE',
    path: '/identity/organizations/:id',
    method: 'GET',
};

/**
 * @description (Admin) Lists all users in the system.
 */
export const ListUsersAPI: ApiDescriptor<void, ApiResponse<UserSummary[]>> = {
    service: 'CORE',
    path: '/admin/users',
    method: 'GET',
};
