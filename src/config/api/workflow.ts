// --- Workflow Subsystem ---

import {ApiDescriptor, ApiResponse} from "@/lib/apiClient";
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
export const UpdateTaskAPI: ApiDescriptor<{ id: string; data: Partial<Task> }, ApiResponse<Task>> = {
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