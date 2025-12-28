import { ApiDescriptor, ApiResponse } from "@/lib/apiClient";
import { NodeDto } from "@/types/atlas"; // Define types later

export const GetAtlasRootsAPI: ApiDescriptor<void, ApiResponse<NodeDto[]>> = {
    service: 'CORE',
    path: '/atlas/roots',
    method: 'GET',
};

export const GetAtlasChildrenAPI: ApiDescriptor<{ nodeId: string }, ApiResponse<NodeDto[]>> = {
    service: 'CORE',
    path: '/atlas/:nodeId/children',
    method: 'GET',
};

export const CreateAtlasNodeAPI: ApiDescriptor<{ title: string; parentId?: string; type: 'SPACE' | 'FOLDER' | 'PAGE' }, ApiResponse<string>> = {
    service: 'CORE',
    path: '/atlas',
    method: 'POST',
};