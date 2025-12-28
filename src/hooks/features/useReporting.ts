import useSWR from 'swr';
import {ApiResponse, Call} from "@/lib/apiClient";
import {
    GetDashboardDataAPI,
    GetProjectAnalyticsAPI,
    GetTeamPerformanceAPI,
    GetTaskHistoryAPI
} from "@/config/api/reporting";

const fetcher = (descriptor: any, params?: any) => Call(descriptor, params).then((res: ApiResponse<any>) => res.data);

/**
 * Hook for fetching main dashboard data
 */
export const useDashboardData = (contextId: string, contextType: string) => {
    const { data: dashboard, error, isLoading, mutate } = useSWR(
        contextId && contextType ? [`dashboard`, contextId, contextType] : null,
        () => fetcher(GetDashboardDataAPI, { queryParams: { contextId, contextType } })
    );

    return { dashboard, isLoading, isError: error, mutate };
};

/**
 * Hook for fetching task history chart data
 */
export const useTaskHistory = () => {
    const { data: taskHistory, error, isLoading, mutate } = useSWR(
        'task-history',
        () => fetcher(GetTaskHistoryAPI)
    );

    return { taskHistory, isLoading, isError: error, mutate };
};

/**
 * Hook for fetching analytics of a specific project
 */
export const useProjectAnalytics = (projectId: string) => {
    const { data: analytics, error, isLoading, mutate } = useSWR(
        projectId ? [`project-analytics`, projectId] : null,
        () => fetcher(GetProjectAnalyticsAPI, { pathParams: { projectId } })
    );

    return { analytics, isLoading, isError: error, mutate };
};

/**
 * Hook for fetching performance metrics of a team
 */
export const useTeamPerformance = (teamId: string) => {
    const { data: performance, error, isLoading, mutate } = useSWR(
        teamId ? [`team-performance`, teamId] : null,
        () => fetcher(GetTeamPerformanceAPI, { pathParams: { teamId } })
    );

    return { performance, isLoading, isError: error, mutate };
};