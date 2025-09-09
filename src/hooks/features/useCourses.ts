// src/hooks/features/useCourses.ts (New File)

/**
 * @file useCourses Hook
 * @description A comprehensive hook to manage all aspects of courses, including fetching,
 * creating, enrolling, and managing sessions. It is designed based on the existing
 * backend patterns and serves as a contract for the required APIs.
 * @version 1.0.0
 */

import { useState, useCallback } from 'react';
import { useAppContext } from '@/context/AppContext';
import { Course, CourseSession } from '@/types/courses';
import {I18nString} from "@/types";

// --- API Payload Interfaces (based on backend patterns) ---
interface CreateCoursePayload {
    title: I18nString;
    description: I18nString;
}
interface CreateSessionPayload {
    title: I18nString;
    description: I18nString;
}

export const useCourses = (courseId?: string) => {
    const { t, apiClient, notifier } = useAppContext();

    // --- STATE MANAGEMENT ---
    const [courses, setCourses] = useState<Course[]>([]); // For lists of courses
    const [currentCourse, setCurrentCourse] = useState<Course | null>(null); // For a single course view
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    // --- ACTIONS ---

    /**
     * Fetches a list of courses, optionally with a search query.
     */
    const fetchCourses = useCallback(async (searchQuery?: string) => {
        setIsLoading(true);
        setError(null);
        try {
            // Assumes an endpoint like GET /api/v1/courses?q=...
            const response = await apiClient.getCourses({ q: searchQuery });
            setCourses(response.data);
        } catch (err) {
            notifier.show(t('errors.fetchCoursesFailed'), 'error');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, [apiClient, notifier, t]);

    /**
     * Fetches the details of a single course by its ID.
     */
    const fetchCourseById = useCallback(async () => {
        if (!courseId) return;
        setIsLoading(true);
        setError(null);
        try {
            // Assumes an endpoint like GET /api/v1/courses/{courseId}
            const response = await apiClient.getCourse(courseId);
            setCurrentCourse(response.data);
        } catch (err) {
            notifier.show(t('errors.fetchCourseFailed'), 'error');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, [courseId, apiClient, notifier, t]);

    /**
     * Creates a new course.
     */
    const createCourse = async (data: CreateCoursePayload) => {
        try {
            // Assumes an endpoint like POST /api/v1/courses
            const response = await apiClient.createCourse(data);
            notifier.show(t('courses.createSuccess'), 'success');
            return response.data as Course; // Return the new course
        } catch (err) {
            console.log(err)
            notifier.show(t('errors.createCourseFailed'), 'error');
            return null;
        }
    };

    /**
     * Enrolls the current user in a course.
     */
    const enrollInCourse = async (id: string) => {
        try {
            // Assumes an endpoint like POST /api/v1/courses/{id}/enroll
            await apiClient.enrollInCourse(id);
            notifier.show(t('courses.enrollSuccess'), 'success');
            // Optionally refresh the course data to show the new participant
        } catch (err) {
            console.log(err)
            notifier.show(t('errors.enrollFailed'), 'error');
        }
    };

    /**
     * Invites a user to a course.
     */
    const inviteToCourse = async (id: string, userId: string) => {
        try {
            // Assumes an endpoint like POST /api/v1/courses/{id}/invite
            await apiClient.inviteToCourse(id, { userId });
            notifier.show(t('courses.inviteSuccess'), 'success');
        } catch (err) {
            console.log(err)
            notifier.show(t('errors.inviteFailed'), 'error');
        }
    };

    /**
     * Adds a new session to the current course.
     */
    const addSession = async (data: CreateSessionPayload) => {
        if (!currentCourse) return;
        try {
            // Assumes an endpoint like POST /api/v1/courses/{courseId}/sessions
            const response = await apiClient.addCourseSession(currentCourse.id, data);
            const newSession = response.data as CourseSession;

            // Optimistic update
            setCurrentCourse(prev => prev ? { ...prev, sessions: [...prev.sessions, newSession] } : null);
            notifier.show(t('courses.sessionAddSuccess'), 'success');
        } catch (err) {
            console.log(err)
            notifier.show(t('errors.sessionAddFailed'), 'error');
        }
    };

    /**
     * Removes a session from the current course.
     */
    const removeSession = async (sessionId: string) => {
        if (!currentCourse) return;

        // Optimistic update
        const originalSessions = currentCourse.sessions;
        setCurrentCourse(prev => prev ? { ...prev, sessions: prev.sessions.filter(s => s.id !== sessionId) } : null);

        try {
            // Assumes an endpoint like DELETE /api/v1/courses/{courseId}/sessions/{sessionId}
            await apiClient.removeCourseSession(currentCourse.id, sessionId);
            notifier.show(t('courses.sessionRemoveSuccess'), 'success');
        } catch (err) {
            console.log(err)
            // Revert on failure
            setCurrentCourse(prev => prev ? { ...prev, sessions: originalSessions } : null);
            notifier.show(t('errors.sessionRemoveFailed'), 'error');
        }
    };

    return {
        // State
        courses,
        currentCourse,
        isLoading,
        error,
        // Actions
        fetchCourses,
        fetchCourseById,
        createCourse,
        enrollInCourse,
        inviteToCourse,
        addSession,
        removeSession,
    };
};