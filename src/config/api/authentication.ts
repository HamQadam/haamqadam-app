// --- Authentication Subsystem ---

import {ApiDescriptor, ApiResponse} from "@/lib/apiClient";
import {I18nString, User} from "@/types";

/**
 * @description Logs a user in.
 */
export const LoginAPI: ApiDescriptor<{ email: string; password: string }, { accessToken: string, user: User }> = {
    service: 'CORE',
    path: '/auth/login',
    method: 'POST',
};

/**
 * @description Registers a new user.
 */
export const RegisterAPI: ApiDescriptor<Partial<{ fullName: I18nString, email: string, password: string }>, ApiResponse<User>> = {
    service: 'CORE',
    path: '/auth/register',
    method: 'POST',
};

/**
 * @description Verifies a user's email address.
 */
export const VerifyEmailAPI: ApiDescriptor<{ token: string }, ApiResponse<void>> = {
    service: 'CORE',
    path: '/auth/verify-email',
    method: 'GET',
    useQuery: true,
};

/**
 * @description Sends a password reset email.
 */
export const ForgotPasswordAPI: ApiDescriptor<{ email: string }, ApiResponse<void>> = {
    service: 'CORE',
    path: '/auth/password/forgot',
    method: 'POST',
};

/**
 * @description Resets a user's password.
 */
export const ResetPasswordAPI: ApiDescriptor<{ token: string; password: string }, ApiResponse<void>> = {
    service: 'CORE',
    path: '/auth/password/reset',
    method: 'POST',
};

/**
 * @description Starts the Telegram connection process from the bot.
 */
export const StartTelegramConnectionAPI: ApiDescriptor<void, ApiResponse<{ connectUrl: string }>> = {
    service: 'CORE',
    path: '/auth/telegram/connect/start',
    method: 'POST',
};

/**
 * @description Completes the Telegram connection process from the frontend.
 */
export const CompleteTelegramConnectionAPI: ApiDescriptor<{ tempToken: string }, ApiResponse<void>> = {
    service: 'CORE',
    path: '/auth/telegram/connect/complete',
    method: 'POST',
};