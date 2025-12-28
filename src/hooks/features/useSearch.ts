import apiClient from "@/lib/apiClient";
import { GlobalSearchAPI } from "@/config/api/search";
import useSWR from "swr";

const fetcher = (descriptor: any, params?: any) => apiClient.call(descriptor, params).then(res => res.data);

export const useSearch = (query: string) => {
    const { data: results, error, isLoading } = useSWR(
        query.length > 2 ? [`search`, query] : null,
        () => fetcher(GlobalSearchAPI, { queryParams: { q: query } })
    );

    return { results, isLoading, isError: error };
};