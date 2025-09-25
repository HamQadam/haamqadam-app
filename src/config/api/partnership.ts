// --- Partnership Subsystem ---

import {Partnership} from "@/types";
import {ApiDescriptor, ApiResponse} from "@/lib/apiClient";

/**
 * @description Creates a new partnership proposal.
 */
export const CreatePartnershipAPI: ApiDescriptor<Partial<Partnership>, ApiResponse<Partnership>> = {
    service: 'CORE',
    path: '/partnerships',
    method: 'POST',
};

/**
 * @description Lists partnerships for the current user.
 */
export const ListPartnershipsAPI: ApiDescriptor<void, ApiResponse<Partnership[]>> = {
    service: 'CORE',
    path: '/partnerships',
    method: 'GET',
};

/**
 * @description Fetches a single partnership by its ID.
 */
export const GetPartnershipAPI: ApiDescriptor<{ id: string }, ApiResponse<Partnership>> = {
    service: 'CORE',
    path: '/partnerships/:id',
    method: 'GET',
};

/**
 * @description Accepts a partnership invitation.
 */
export const AcceptPartnershipAPI: ApiDescriptor<{ id: string }, ApiResponse<void>> = {
    service: 'CORE',
    path: '/partnerships/:id/accept',
    method: 'POST',
};

