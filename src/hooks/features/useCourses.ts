/**
 * @file useCourses Hook
 * @description A comprehensive hook to manage all aspects of courses, including fetching,
 * creating, enrolling, and managing sessions. It uses the declarative ApiDescriptor
 * pattern for making API calls.
 * @version 2.0.0
 */

import { useState, useCallback } from 'react';
import { useAppContext } from '@/context/AppContext';
import { Call } from "@/lib/apiClient";
import {
    ListCoursesAPI,
    GetCourseDetailsAPI,
    SubmitCourseAPI,
    RegisterForCourseAPI, InviteToCourseAPI, AddCourseSessionAPI, RemoveCourseSessionAPI
} from "@/config/api/lms"; // Assuming these are in the central API config
import { CourseListResponseDTO, CourseDetailResponseDTO, CourseSubmitDTO } from "@/types/lms";
import {CreateSessionPayload} from "@/types/courses";
import {useNotifier} from "@/context/NotifierContext";
import {useTranslator} from "@/lib/useTranslator";



/**
 * A custom hook for managing course-related data and actions.
 * @param {string} [courseId] - The ID of a specific course to operate on.
 */
export const useCourses = (courseId?: string) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language)
    const notifier = useNotifier();

    // --- STATE MANAGEMENT ---
    const [courses, setCourses] = useState<CourseListResponseDTO[]>([]);
    const [currentCourse, setCurrentCourse] = useState<CourseDetailResponseDTO | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    // --- ACTIONS ---

    /**
     * Fetches a list of all courses, with an optional search query.
     */
    const fetchCourses = useCallback(async (searchQuery?: string) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await Call(ListCoursesAPI, {query: { q: searchQuery }});
            if (response.data) {
                setCourses(response.data);
            }
        } catch (err) {
            const errorMessage = (err as Error).message || t('errors.fetchCoursesFailed');
            setError(errorMessage);
            notifier.show({message: errorMessage, type: 'error'});
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, [notifier, t]);

    /**
     * Fetches the detailed information for a single course by its ID.
     */
    const fetchCourseById = useCallback(async () => {
        if (!courseId) return;
        setIsLoading(true);
        setError(null);
        try {
            const response = await Call(GetCourseDetailsAPI, {pathParams: { id: courseId }});
            if (response.data) {
                setCurrentCourse(response.data);
            }
        } catch (err) {
            const errorMessage = (err as Error).message || t('errors.fetchCourseFailed');
            setError(errorMessage);
            notifier.show({message: errorMessage, type: 'error'});
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, [courseId, notifier, t]);

    /**
     * Creates a new course.
     * @param {CourseSubmitDTO} body - The data for the new course.
     * @returns {Promise<CourseDetailResponseDTO | null>} The created course data or null on failure.
     */
    const createCourse = async (body: CourseSubmitDTO): Promise<CourseDetailResponseDTO | null> => {
        try {
            const response = await Call(SubmitCourseAPI, {body});
            notifier.show({message: t('courses.createSuccess'), type: 'success'});
            return response.data;
        } catch (err) {
            const errorMessage = (err as Error).message || t('errors.createCourseFailed');
            notifier.show({message: errorMessage, type: 'error'});
            console.error(err);
            return null;
        }
    };

    // Analyse
    // Design
    // Implementation
    // Operation
    // Promotion


    /**
     * Enrolls the current user in the specified course.
     * @param {string} id - The ID of the course to enroll in.
     */
    const enrollInCourse = async (id: string) => {
        try {
            await Call(RegisterForCourseAPI, {body: { courseId: id }});
            notifier.show({message: t('courses.enrollSuccess'), type: 'success'});
            // Refresh course data to reflect the new enrollment status
            if (id === courseId) {
                fetchCourseById();
            }
        } catch (err) {
            const errorMessage = (err as Error).message || t('errors.enrollFailed');
            notifier.show({message: errorMessage, type: 'error'});
            console.error(err);
        }
    };

    /**
     * Invites another user to a course.
     * @param {string} id - The ID of the course.
     * @param {string} userId - The ID of the user to invite.
     */
    const inviteToCourse = async (id: string, userId: string) => {
        try {
            await Call(InviteToCourseAPI, {body: { userId }, pathParams: { courseId: id }});
            notifier.show({message: t('courses.inviteSuccess'), type: 'success'});
        } catch (err) {
            const errorMessage = (err as Error).message || t('errors.inviteFailed');
            notifier.show({message: errorMessage, type: 'error'});
            console.error(err);
        }
    };

    /**
     * Adds a new session (e.g., a lesson or module) to the current course.
     * @param {CreateSessionPayload} data - The data for the new session.
     */
    const addSession = async (data: CreateSessionPayload) => {
        if (!currentCourse) return;
        try {
            const response = await Call(AddCourseSessionAPI, { body: {data}, pathParams: {courseId: currentCourse.id} });
            const newSession = response.data;

            // Optimistic update
            setCurrentCourse(prev => prev ? { ...prev, sessions: [...(prev as any).sessions, newSession] } : null);
            notifier.show({message: t('courses.sessionAddSuccess'), type: 'success'});
        } catch (err) {
            const errorMessage = (err as Error).message || t('errors.sessionAddFailed');
            notifier.show({message: errorMessage, type: 'error'});
            console.error(err);
        }
    };

    /**
     * Removes a session from the current course.
     * @param {string} sessionId - The ID of the session to remove.
     */
    const removeSession = async (sessionId: string) => {
        if (!currentCourse) return;

        const originalSessions = currentCourse.participants; // Assuming sessions are part of the detailed DTO
        setCurrentCourse(prev => prev ? { ...prev, sessions: (prev as any).sessions.filter(s => s.id !== sessionId) } : null);

        try {
            await Call(RemoveCourseSessionAPI, {pathParams: {courseId: currentCourse.id, sessionId}});
            notifier.show({message: t('courses.sessionRemoveSuccess'), type: 'success'});
        } catch (err) {
            // Revert on failure
            setCurrentCourse(prev => prev ? { ...prev, sessions: originalSessions } : null);
            const errorMessage = (err as Error).message || t('errors.sessionRemoveFailed');
            notifier.show({message: errorMessage, type: 'error'});
            console.error(err);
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