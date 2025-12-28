import { ApiDescriptor, ApiResponse } from "@/lib/apiClient";
import { SearchResultDTO } from "@/types/search"; // Define types later

export const GlobalSearchAPI: ApiDescriptor<{ q: string }, ApiResponse<SearchResultDTO[]>> = {
    service: 'CORE',
    path: '/search',
    method: 'GET',
    useQuery: true,
};