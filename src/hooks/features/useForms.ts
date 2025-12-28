import apiClient from "@/lib/apiClient";
import { SubmitFormAPI } from "@/config/api/information";

export const useForms = () => {
    const submitForm = async (formKey: string, formData: any) => {
        return await apiClient.call(SubmitFormAPI, { formKey, formData });
    };

    return { actions: { submitForm } };
};