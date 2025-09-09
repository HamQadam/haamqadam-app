/**
 * @file types/lms.ts
 * @version 1.0.0
 * @description Data types for the Learning Management System (LMS) module.
 */

import { UserResponseDTO } from "./identity";

// Enum for course paths, matching the backend's CoursePath
export type CoursePath = 'FRONTEND' | 'BACKEND' | 'ML' | 'INFRA';

// --- API DTOs (Data Transfer Objects) ---

/**
 * DTO for the course creation form data from the frontend.
 */
export interface CourseSubmitDTO {
    title: string;
    coursePath: CoursePath;
    introText: string;
    location: string;
    dateTime: string;
    introVideoUrl?: string;
    posterUrl?: string;
    introVideoFileId?: string;
}

/**
 * DTO for course registration.
 */
export interface CourseRegistrationDTO {
    courseId: string; // Changed to string for UUID
}

// --- API Response DTOs ---

/**
 * DTO for a simplified course list item.
 */
export interface CourseListResponseDTO {
    id: string; // Changed to string for UUID
    title: string;
    path: CoursePath;
    introText: string;
    location: string;
    dateTime: string;
    instructor: UserResponseDTO;
    participantsCount: number;
}

/**
 * DTO for a detailed course view.
 */
export interface CourseDetailResponseDTO {
    id: string; // Changed to string for UUID
    title: string;
    path: CoursePath;
    introText: string;
    introVideoUrl?: string;
    posterUrl?: string;
    location: string;
    dateTime: string;
    instructor: UserResponseDTO;
    participants: UserResponseDTO[];
}