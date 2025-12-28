import { ApiDescriptor, ApiResponse } from "@/lib/apiClient";
import { Template } from "@/types/templates"; // Define types later

export const GetTemplatesAPI: ApiDescriptor<{ type: 'PROJECT' | 'JOURNEY' }, ApiResponse<Template[]>> = {
    service: 'CORE',
    path: '/templates',
    method: 'GET',
    useQuery: true,
};

export const InstantiateTemplateAPI: ApiDescriptor<{ templateId: string; data: { name: string } }, ApiResponse<string>> = {
    service: 'CORE',
    path: '/templates/:templateId/instantiate',
    method: 'POST',
};