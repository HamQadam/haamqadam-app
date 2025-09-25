// --- Admin Subsystem ---

import {ApiDescriptor, ApiResponse} from "@/lib/apiClient";

/**
 * @description Sends a message to a user via Telegram bot.
 */
export const SendTelegramMessageAPI: ApiDescriptor<{ userId: string; message: string }, ApiResponse<void>> = {
    service: 'CORE',
    path: '/admin/notify/telegram',
    method: 'POST',
};

/**
 * @description Retrieves application settings.
 */
export const GetSettingsAPI: ApiDescriptor<void, ApiResponse<Record<string, any>>> = {
    service: 'CORE',
    path: '/admin/settings',
    method: 'GET',
};

/**
 * @description Updates application settings.
 */
export const UpdateSettingsAPI: ApiDescriptor<Record<string, any>, ApiResponse<void>> = {
    service: 'CORE',
    path: '/admin/settings',
    method: 'PUT',
};