// journeyApi.ts
// Frontend API descriptors + DTO types for the Journeys service
// Pattern follows the Authentication API file you provided.

// Imports used across your project
import { ApiDescriptor, ApiResponse } from "@/lib/apiClient";
import {
    JourneyCreationRequest,
    JourneyInviteRequest,
    JourneyInviteResponse,
    JourneyReservationRequest, JourneyReservationResponse,
    JourneyResponse, JourneyUpdateRequest
} from "@/types/journey";


/* ----------------------------
   API descriptors
   ---------------------------- */

/**
 * Create a new journey for the authenticated user.
 * POST /api/v1/journeys
 * Response: ApiResponse<JourneyResponse> (201 on success)
 */
export const CreateJourneyAPI: ApiDescriptor<JourneyCreationRequest, ApiResponse<JourneyResponse>> = {
    service: "CORE",
    path: "/api/v1/journeys",
    method: "POST",
};

/**
 * Get my current journey.
 * GET /api/v1/journeys/me
 * Response: ApiResponse<JourneyResponse>
 */
export const GetMyJourneyAPI: ApiDescriptor<void, ApiResponse<JourneyResponse>> = {
    service: "CORE",
    path: "/api/v1/journeys/me",
    method: "GET",
};

/**
 * Get journey by id.
 * GET /api/v1/journeys/{journeyId}
 * Requires membership (server-side security).
 * Response: ApiResponse<JourneyResponse>
 */
export const GetJourneyByIdAPI: ApiDescriptor<{ journeyId: string }, ApiResponse<JourneyResponse>> = {
    service: "CORE",
    path: "/api/v1/journeys/{journeyId}",
    method: "GET",
};

/**
 * Create an invite for a journey.
 * POST /api/v1/journeys/{journeyId}/invites
 * Body may be null / empty for a general link.
 * Response: ApiResponse<JourneyInviteResponse>
 */
export const CreateJourneyInviteAPI: ApiDescriptor<Partial<JourneyInviteRequest>, ApiResponse<JourneyInviteResponse>> = {
    service: "CORE",
    path: "/api/v1/journeys/{journeyId}/invites",
    method: "POST",
};

/**
 * Join a journey using an invite code.
 * POST /api/v1/journeys/join/{inviteCode}
 * Response: ApiResponse<JourneyResponse>
 */
export const JoinJourneyWithInviteAPI: ApiDescriptor<{ inviteCode: string }, ApiResponse<JourneyResponse>> = {
    service: "CORE",
    path: "/api/v1/journeys/join/{inviteCode}",
    method: "POST",
};

/**
 * Reserve a journey without an account (anonymous reservation).
 * POST /api/v1/journeys/reserve
 * Response: ApiResponse<JourneyReservationResponse>
 */
export const ReserveJourneyAPI: ApiDescriptor<JourneyReservationRequest, ApiResponse<JourneyReservationResponse>> = {
    service: "CORE",
    path: "/api/v1/journeys/reserve",
    method: "POST",
};

/**
 * Update a journey (not listed in provided controller but usually exists).
 * If your backend exposes a PATCH/PUT endpoint, update the path/method accordingly.
 * Example placeholder:
 * PUT /api/v1/journeys/{journeyId}
 */
export const UpdateJourneyAPI: ApiDescriptor<{ journeyId: string } & JourneyUpdateRequest, ApiResponse<JourneyResponse>> = {
    service: "CORE",
    path: "/api/v1/journeys/{journeyId}",
    method: "PUT",
};

/* ----------------------------
   Usage examples (short)
   ---------------------------- */

/**
 * Example (pseudo) usage with your api client:
 *
 * // create
 * apiClient.call(CreateJourneyAPI, { handle: "my-book", name: "My Book", path: "BOOK_WRITING", creatorRole: "WRITER" })
 *   .then(res => res.data) // ApiResponse<JourneyResponse>
 *
 * // get my journey
 * apiClient.call(GetMyJourneyAPI)
 *   .then(res => res.data)
 *
 * // create invite (general link)
 * apiClient.call(CreateJourneyInviteAPI, {}, { pathParams: { journeyId: journeyId } })
 *   .then(res => res.data)
 *
 * // reserve (anonymous)
 * apiClient.call(ReserveJourneyAPI, { handle: "reserved-handle", name: "Reserved", path: "BOOK_WRITING", creatorRole: "WRITER" })
 *   .then(res => res.data)
 *
 * Adjust call signature according to your apiClient implementation (path params, query params, headers).
 */

export default {
    CreateJourneyAPI,
    GetMyJourneyAPI,
    GetJourneyByIdAPI,
    CreateJourneyInviteAPI,
    JoinJourneyWithInviteAPI,
    ReserveJourneyAPI,
    UpdateJourneyAPI,
};
