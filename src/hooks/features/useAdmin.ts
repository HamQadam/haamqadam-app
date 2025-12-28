import useSWR from 'swr';
import {Call} from "@/lib/apiClient";
import { SendTelegramMessageAPI, GetSettingsAPI, UpdateSettingsAPI } from "@/config/api/admin";
import {ApiResponse} from "@/types";

const fetcher = (descriptor: any, params?: any) => Call(descriptor, params).then((res: ApiResponse) => res.data);

export const useAdmin = () => {
    const sendTelegramMessage = async (userId: string, message: string) => {
        return await Call(SendTelegramMessageAPI, {body: { userId, message }});
    };

    return { actions: { sendTelegramMessage } };
};

export const useSettings = () => {
    const { data: settings, error, isLoading, mutate } = useSWR('settings', () => fetcher(GetSettingsAPI));

    const updateSettings = async (data: Record<string, any>) => {
        const res = await Call(UpdateSettingsAPI, {body: data});
        await mutate();
        return res;
    };

    return { settings, isLoading, isError: error, mutate, actions: { updateSettings } };
};