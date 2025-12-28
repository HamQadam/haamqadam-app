import useSWR from 'swr';
import apiClient from "@/lib/apiClient";
import { GetAtlasRootsAPI, GetAtlasChildrenAPI, CreateAtlasNodeAPI } from "@/config/api/atlas";

const fetcher = (descriptor: any, params?: any) => apiClient.call(descriptor, params).then(res => res.data);

export const useAtlas = () => {
    const { data: rootNodes, error, isLoading, mutate } = useSWR('atlas-roots', () => fetcher(GetAtlasRootsAPI));

    const createNode = async (title: string, type: 'SPACE' | 'FOLDER' | 'PAGE', parentId?: string) => {
        const res = await apiClient.call(CreateAtlasNodeAPI, { title, type, parentId });
        await mutate(); // Refresh roots if no parent, typically you'd invalidate children of parentId
        return res;
    };

    return { rootNodes, isLoading, isError: error, mutate, actions: { createNode } };
};

export const useAtlasNode = (nodeId: string) => {
    const { data: children, error, isLoading, mutate } = useSWR(
        nodeId ? [`atlas-children`, nodeId] : null,
        () => fetcher(GetAtlasChildrenAPI, { pathParams: { nodeId } })
    );

    return { children, isLoading, isError: error, mutate };
};