import {ApiResponse, Call} from "@/lib/apiClient";
import {
    CreateProjectAPI,
    GetProjectAPI,
    GetTasksForContextAPI,
    CreateTaskAPI,
    UpdateTaskAPI,
    CreateTimelineAPI,
    GetTimelinesAPI,
    GetAggregateTimelineAPI,
    AddTimelineEntryAPI,
    StartPhaseAPI,
    CreateSprintAPI
} from "@/config/api/workflow";
import { Project, Timeline, TimelineEntry } from "@/types";
import { CreateTaskPayload, UpdateTaskPayload } from "@/types/tasks";
import useSWR from "swr";

const fetcher = (descriptor: any, params?: any) => Call(descriptor, params).then((res: ApiResponse<any>) => res.data);

export const useWorkflow = () => {
    const createProject = async (data: Partial<Project>) => {
        return await Call(CreateProjectAPI, {body: data});
    };

    const createTimeline = async (data: Partial<Timeline>) => {
        return await Call(CreateTimelineAPI, {body: data});
    };

    return { actions: { createProject, createTimeline } };
};

export const useProject = (projectId: string) => {
    const { data: project, error, isLoading, mutate } = useSWR(
        projectId ? [`project`, projectId] : null,
        () => fetcher(GetProjectAPI, { pathParams: { id: projectId } })
    );

    const startPhase = async (name: string, endDate?: string) => {
        return await Call(StartPhaseAPI, {body: { projectId, name, endDate }});
    };

    return {
        project,
        isLoading,
        isError: error,
        mutate,
        actions: { startPhase }
    };
};

export const useTasks = (contextId: string, contextType: string) => {
    const { data: tasks, error, isLoading, mutate } = useSWR(
        contextId ? [`tasks`, contextId, contextType] : null,
        () => fetcher(GetTasksForContextAPI, { queryParams: { contextId, contextType } })
    );

    const createTask = async (data: CreateTaskPayload) => {
        const res = await Call(CreateTaskAPI, {body: data});
        await mutate();
        return res;
    };

    const updateTask = async (taskId: string, data: UpdateTaskPayload) => {
        const res = await Call(UpdateTaskAPI, { pathParams: { id: taskId }, body: data });
        await mutate();
        return res;
    };

    return {
        tasks,
        isLoading,
        isError: error,
        mutate,
        actions: { createTask, updateTask }
    };
};

export const useTimelines = (ownerId: string, ownerType: string) => {
    const { data: timelines, error, isLoading, mutate } = useSWR(
        ownerId ? [`timelines`, ownerId, ownerType] : null,
        () => fetcher(GetTimelinesAPI, { queryParams: { ownerId, ownerType } })
    );

    const addEntry = async (data: Partial<TimelineEntry>) => {
        const res = await Call(AddTimelineEntryAPI, {body: data});
        await mutate();
        return res;
    };

    return {
        timelines,
        isLoading,
        isError: error,
        mutate,
        actions: { addEntry }
    };
};

export const useAggregateTimeline = (contextId: string) => {
    const { data: entries, error, isLoading } = useSWR(
        contextId ? [`timeline-aggregate`, contextId] : null,
        () => fetcher(GetAggregateTimelineAPI, { queryParams: { contextId } })
    );

    return { entries, isLoading, isError: error };
};

export const useSprints = () => {
    const createSprint = async (phaseId: string, name: string, startDate: string, endDate: string) => {
        return await Call(CreateSprintAPI, {body: { phaseId, name, startDate, endDate }});
    };
    return { actions: { createSprint } };
};