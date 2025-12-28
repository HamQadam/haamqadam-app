// --- LMS Subsystem (Courses) ---

import {ApiDescriptor, ApiResponse} from "@/lib/apiClient";
import {CourseDetailResponseDTO, CourseListResponseDTO, CourseRegistrationDTO, CourseSubmitDTO} from "@/types/lms";
import {CourseSession, CreateSessionPayload} from "@/types/courses";

/**
 * @description Fetches a list of available courses.
 */
export const ListCoursesAPI: ApiDescriptor<void, ApiResponse<CourseListResponseDTO[]>> = {
    service: 'CORE',
    path: '/courses',
    method: 'GET',
};

/**
 * @description Fetches the details for a single course.
 */
export const GetCourseDetailsAPI: ApiDescriptor<{ id: string }, ApiResponse<CourseDetailResponseDTO>> = {
    service: 'CORE',
    path: '/courses/:id',
    method: 'GET',
};

/**
 * @description Submits a new course for creation.
 */
export const SubmitCourseAPI: ApiDescriptor<CourseSubmitDTO, ApiResponse<CourseDetailResponseDTO>> = {
    service: 'CORE',
    path: '/courses/submit',
    method: 'POST',
};

/**
 * @description Registers the current user for a course.
 */
export const RegisterForCourseAPI: ApiDescriptor<CourseRegistrationDTO, ApiResponse<void>> = {
    service: 'CORE',
    path: '/courses/register',
    method: 'POST',
};

/**
 * @description De-registers the current user from a course.
 */
export const DeregisterCourseAPI: ApiDescriptor<{ course_id: string }, ApiResponse<void>> = {
    service: 'CORE',
    path: '/courses/:course_id/register',
    method: 'DELETE',
};


export const InviteToCourseAPI: ApiDescriptor<{ userId: string }, ApiResponse<void>> = {
    service: 'CORE',
    path: '/courses/:courseId/invite',
    method: 'POST',
};

export const AddCourseSessionAPI: ApiDescriptor<{ data: CreateSessionPayload }, ApiResponse<CourseSession>> = {
    service: 'CORE',
    path: '/courses/:courseId/sessions',
    method: 'POST',
};

export const RemoveCourseSessionAPI: ApiDescriptor<{ courseId: string; sessionId: string }, ApiResponse<void>> = {
    service: 'CORE',
    path: '/courses/:courseId/sessions/:sessionId',
    method: 'DELETE',
};

// [NEW] Add Module
export const AddCourseModuleAPI: ApiDescriptor<{ courseId: string; title: string }, ApiResponse<string>> = {
    service: 'CORE',
    path: '/courses/:courseId/modules',
    method: 'POST',
};

// [NEW] Add Lesson
export const AddCourseLessonAPI: ApiDescriptor<{ moduleId: string; title: string; duration: number }, ApiResponse<string>> = {
    service: 'CORE',
    path: '/courses/modules/:moduleId/lessons',
    method: 'POST',
};