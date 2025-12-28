import apiClient from "@/lib/apiClient";
import {
    LoginAPI,
    RegisterAPI,
    VerifyEmailAPI,
    ForgotPasswordAPI,
    ResetPasswordAPI,
    StartTelegramConnectionAPI,
    CompleteTelegramConnectionAPI
} from "@/config/api/authentication";
import { I18nString } from "@/types";

export const useAuth = () => {
    // --- Actions ---

    const login = async (payload: { email: string; password: string }) => {
        return await apiClient.call(LoginAPI, payload);
    };

    const register = async (payload: Partial<{ fullName: I18nString, email: string, password: string }>) => {
        return await apiClient.call(RegisterAPI, payload);
    };

    const verifyEmail = async (token: string) => {
        return await apiClient.call(VerifyEmailAPI, { token });
    };

    const forgotPassword = async (email: string) => {
        return await apiClient.call(ForgotPasswordAPI, { email });
    };

    const resetPassword = async (payload: { token: string; password: string }) => {
        return await apiClient.call(ResetPasswordAPI, payload);
    };

    const startTelegramConnection = async () => {
        return await apiClient.call(StartTelegramConnectionAPI);
    };

    const completeTelegramConnection = async (tempToken: string) => {
        return await apiClient.call(CompleteTelegramConnectionAPI, { tempToken });
    };

    return {
        actions: {
            login,
            register,
            verifyEmail,
            forgotPassword,
            resetPassword,
            startTelegramConnection,
            completeTelegramConnection
        }
    };
};