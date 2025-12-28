// --- Reporting Subsystem ---

import {ApiDescriptor, ApiResponse} from "@/lib/apiClient";
import {DashboardData} from "@/types";
import {ProjectAnalyticsDTO, TeamPerformanceDTO} from "@/types/analysis";

/**
 * @description Fetches all the data needed for the main dashboard.
 */
export const GetDashboardDataAPI: ApiDescriptor<{ contextId: string; contextType: string }, ApiResponse<DashboardData>> = {
    service: 'CORE',
    path: '/reporting/dashboard',
    method: 'GET',
    useQuery: true,
};

// [NEW] Project Analytics
export const GetProjectAnalyticsAPI: ApiDescriptor<{ projectId: string }, ApiResponse<ProjectAnalyticsDTO>> = {
    service: 'CORE',
    path: '/analytics/projects/:projectId',
    method: 'GET',
};

// [NEW] Team Performance
export const GetTeamPerformanceAPI: ApiDescriptor<{ teamId: string }, ApiResponse<TeamPerformanceDTO>> = {
    service: 'CORE',
    path: '/analytics/teams/:teamId',
    method: 'GET',
};

// [NEW] Task History Chart
export const GetTaskHistoryAPI: ApiDescriptor<void, ApiResponse<Record<string, number>>> = {
    service: 'CORE',
    path: '/analytics/history/tasks',
    method: 'GET',
};