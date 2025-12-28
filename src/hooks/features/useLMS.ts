import apiClient from "@/lib/apiClient";
import {
    ListCoursesAPI,
    GetCourseDetailsAPI,
    SubmitCourseAPI,
    RegisterForCourseAPI,
    DeregisterCourseAPI,
    InviteToCourseAPI,
    AddCourseModuleAPI,
    AddCourseLessonAPI
} from "@/config/api/lms";
import { CourseSubmitDTO, CourseRegistrationDTO } from "@/types/lms";
import useSWR from "swr";

const fetcher = (descriptor: any, params?: any) => apiClient.call(descriptor, params).then(res => res.data);

export const useCourses = () => {
    const { data: courses, error, isLoading, mutate } = useSWR('courses', () => fetcher(ListCoursesAPI));

    const submitCourse = async (data: CourseSubmitDTO) => {
        const res = await apiClient.call(SubmitCourseAPI, data);
        await mutate();
        return res;
    };

    const register = async (data: CourseRegistrationDTO) => {
        const res = await apiClient.call(RegisterForCourseAPI, data);
        await mutate();
        return res;
    };

    return {
        courses,
        isLoading,
        isError: error,
        mutate,
        actions: { submitCourse, register }
    };
};

export const useCourseDetail = (courseId: string) => {
    const { data: course, error, isLoading, mutate } = useSWR(
        courseId ? [`course`, courseId] : null,
        () => fetcher(GetCourseDetailsAPI, { pathParams: { id: courseId } })
    );

    const deregister = async () => {
        const res = await apiClient.call(DeregisterCourseAPI, { pathParams: { course_id: courseId } });
        await mutate();
        return res;
    };

    const invite = async (userId: string) => {
        return await apiClient.call(InviteToCourseAPI, { pathParams: { courseId }, userId });
    };

    const addModule = async (title: string) => {
        const res = await apiClient.call(AddCourseModuleAPI, { pathParams: { courseId }, title });
        await mutate();
        return res;
    };

    const addLesson = async (moduleId: string, title: string, duration: number) => {
        const res = await apiClient.call(AddCourseLessonAPI, { pathParams: { moduleId }, title, duration });
        await mutate();
        return res;
    };

    return {
        course,
        isLoading,
        isError: error,
        mutate,
        actions: { deregister, invite, addModule, addLesson }
    };
};