import apiClient from "@/lib/apiClient";
import { GetTemplatesAPI, InstantiateTemplateAPI } from "@/config/api/templates";

const fetcher = (descriptor: any, params?: any) => apiClient.call(descriptor, params).then(res => res.data);

export const useTemplates = (type: 'PROJECT' | 'JOURNEY') => {
    const { data: templates, error, isLoading } = useSWR(
        [`templates`, type],
        () => fetcher(GetTemplatesAPI, { queryParams: { type } })
    );

    const instantiateTemplate = async (templateId: string, name: string) => {
        return await apiClient.call(InstantiateTemplateAPI, { pathParams: { templateId }, data: { name } });
    };

    return { templates, isLoading, isError: error, actions: { instantiateTemplate } };
};