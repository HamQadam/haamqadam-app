// --- Workflow Subsystem ---

import {ApiDescriptor, ApiResponse, PagedApiResponse} from "@/lib/apiClient";
import {Project, Timeline, TimelineEntry} from "@/types";
import {Task} from "@/types/tasks";

/**
 * @description Creates a new project.
 */
export const CreateProjectAPI: ApiDescriptor<Partial<Project>, ApiResponse<Project>> = {
    service: 'CORE',
    path: '/workflow/projects',
    method: 'POST',
};

/**
 * @description Fetches user's projects by.
 */
export const GetProjectsAPI: ApiDescriptor<void, PagedApiResponse<Project>> = {
    service: 'CORE',
    path: '/workflow/projects',
    method: 'GET',
};

/**
 * @description Fetches a project by its ID.
 */
export const GetProjectAPI: ApiDescriptor<{ id: string }, ApiResponse<Project>> = {
    service: 'CORE',
    path: '/workflow/projects/:id',
    method: 'GET',
};

/**
 * @description Fetches tasks for a given context (e.g., a project).
 */
export const GetTasksForContextAPI: ApiDescriptor<{ contextId: string; contextType: string }, ApiResponse<Task[]>> = {
    service: 'CORE',
    path: '/workflow/tasks',
    method: 'GET',
    useQuery: true,
};

/**
 * @description Creates a new task.
 */
export const CreateTaskAPI: ApiDescriptor<Partial<Task>, ApiResponse<Task>> = {
    service: 'CORE',
    path: '/workflow/tasks',
    method: 'POST',
};

/**
 * @description Updates an existing task.
 */
export const UpdateTaskAPI: ApiDescriptor<Partial<Task>, ApiResponse<Task>> = {
    service: 'CORE',
    path: '/workflow/tasks/:id',
    method: 'PUT',
};

/**
 * @description Creates a new timeline.
 */
export const CreateTimelineAPI: ApiDescriptor<Partial<Timeline>, ApiResponse<Timeline>> = {
    service: 'CORE',
    path: '/workflow/timelines',
    method: 'POST',
};

/**
 * @description Fetches timelines for a given context.
 */
export const GetTimelinesAPI: ApiDescriptor<{ ownerId: string; ownerType: string }, ApiResponse<Timeline[]>> = {
    service: 'CORE',
    path: '/workflow/timelines',
    method: 'GET',
    useQuery: true,
};

/**
 * @description Fetches an aggregated timeline for a user or project.
 */
export const GetAggregateTimelineAPI: ApiDescriptor<{ contextId: string }, ApiResponse<TimelineEntry[]>> = {
    service: 'CORE',
    path: '/workflow/timelines/aggregate',
    method: 'GET',
    useQuery: true,
};

/**
 * @description Adds a new entry to a timeline.
 */
export const AddTimelineEntryAPI: ApiDescriptor<Partial<TimelineEntry>, ApiResponse<TimelineEntry>> = {
    service: 'CORE',
    path: '/workflow/timeline-entries',
    method: 'POST',
};

// [NEW] Start Phase
export const StartPhaseAPI: ApiDescriptor<{ projectId: string; name: string; endDate?: string }, ApiResponse<any>> = {
    service: 'CORE',
    path: '/workflow/phases', // Backend route needs to match this or update backend
    method: 'POST',
};

// [NEW] Create Sprint
export const CreateSprintAPI: ApiDescriptor<{ phaseId: string; name: string; startDate: string; endDate: string }, ApiResponse<any>> = {
    service: 'CORE',
    path: '/workflow/sprints',
    method: 'POST',
};