// src/types/courses.ts (New File)

import { I18nString, UserSummary } from '@/types';

/**
 * @file Type definitions for the Courses feature.
 */

/**
 * @interface CourseSession
 * @description Represents a single session or lesson within a course.
 */
export interface CourseSession {
    id: string;
    title: I18nString;
    description: I18nString;
    videoUrl?: string;
    order: number;
}

/**
 * @interface Course
 * @description Defines the structure of a course entity.
 */
export interface Course {
    id: string;
    title: I18nString;
    description: I18nString;
    instructor: UserSummary;
    participants: UserSummary[];
    sessions: CourseSession[];
    coverImageUrl?: string;
}

export interface CreateSessionPayload {
    title: I18nString;
    description: I18nString;
}