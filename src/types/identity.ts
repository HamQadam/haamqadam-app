/**
 * @file types/identity.ts
 * @version 1.0.0
 * @description Data types for the Identity module, mirroring backend DTOs.
 */

// I18nString is a common type used across the application.
export interface I18nString {
    en: string;
    fa: string;
    ar: string;
}

/**
 * DTO for a user's basic public profile, used for responses.
 * Based on ir.hamqadam.core.dto.identity.UserResponseDTO.kt
 */
export interface UserResponseDTO {
    id: string;
    username: string;
    fullName: I18nString;
    email: string;
    avatarUrl?: string;
}