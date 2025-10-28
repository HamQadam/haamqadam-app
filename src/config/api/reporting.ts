// --- Reporting Subsystem ---

import {ApiDescriptor, ApiResponse} from "@/lib/apiClient";
import {DashboardData} from "@/types";

/**
 * @description Fetches all the data needed for the main dashboard.
 */
export const GetDashboardDataAPI: ApiDescriptor<{ contextId: string; contextType: string }, ApiResponse<DashboardData>> = {
    service: 'CORE',
    path: '/reporting/dashboard',
    method: 'GET',
    useQuery: true,
};