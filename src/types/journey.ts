/* ----------------------------
   Domain enums / types
   ---------------------------- */

import {UserSummary} from "@/types/index";

/**
 * مسیر (theme/path) اصلی‌ی یک Journey.
 * تغییر / گسترش این union مطابق با بک‌اند انجام شود.
 */
export type JourneyPath = "BOOK_WRITING" | "GAME_DESIGN" | "PODCAST" | string;

/**
 * نقش یک عضو در Journey.
 * گسترش/همگام‌سازی با enum های سرور لازم است.
 */
export type JourneyRole = "WRITER" | "EDITOR" | "READER" | "ADMIN" | string;

/* ----------------------------
   Request DTOs
   ---------------------------- */

/**
 * Payload to create a new journey.
 */
export interface JourneyCreationRequest {
    /**
     * Unique, URL-friendly handle.
     * Lowercase, alphanumeric and dashes only (server validates).
     * Example: "my-first-book"
     */
    handle: string;

    /** Display name of the journey. */
    name: string;

    /** Optional short description (max length on server). */
    description?: string | null;

    /** Primary path / theme of the journey. */
    path: JourneyPath;

    /** The creator's role within this journey. */
    creatorRole: JourneyRole;
}

/**
 * Payload to update an existing journey's fields.
 */
export interface JourneyUpdateRequest {
    /** New display name for the journey. */
    name: string;

    /** Optional updated description. */
    description?: string | null;
}

/**
 * Payload for creating an invite. Email is optional; omit to create a general-purpose invite link.
 */
export interface JourneyInviteRequest {
    /** Email of the user to invite. If omitted, a general-use link is created. */
    email?: string | null;
}

/**
 * Payload to reserve a journey handle before sign-up (anonymous reservation).
 */
export interface JourneyReservationRequest {
    handle: string;
    name: string;
    description?: string | null;
    path: JourneyPath;
    creatorRole: JourneyRole;
}

/* ----------------------------
   Response DTOs
   ---------------------------- */

/**
 * Member representation inside a journey.
 */
export interface JourneyMemberResponse {
    user: UserSummary;
    role: JourneyRole;
    joinedAt: string; // ISO Instant string
}

/**
 * Invite response returned when an invite/link is created.
 */
export interface JourneyInviteResponse {
    inviteCode: string;
    inviteLink: string; // full clickable link
    expiresAt: string; // ISO Instant string
}

/**
 * Journey full representation returned by the server.
 */
export interface JourneyResponse {
    id: string; // UUID
    handle: string;
    name: string;
    description?: string | null;
    path: JourneyPath;
    members: JourneyMemberResponse[];
    createdAt: string; // ISO Instant
}

/**
 * Reservation response for anonymous reservations.
 */
export interface JourneyReservationResponse {
    reservationToken: string;
    expiresAt: string; // ISO Instant
}