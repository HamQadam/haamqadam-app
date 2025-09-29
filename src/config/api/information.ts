// --- Authentication Subsystem ---

import {ApiDescriptor} from "@/lib/apiClient";

/**
 * @description Submit a Form.
 */
export const SubmitFormAPI: ApiDescriptor<{ formKey: string; formData: any }, any> = {
    service: 'CORE',
    path: '/forms/submit',
    method: 'POST',
};
