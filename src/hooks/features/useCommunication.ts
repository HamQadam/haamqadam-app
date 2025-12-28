import useSWR from 'swr';
import apiClient from "@/lib/apiClient";
import {
    GetConversationsAPI,
    GetMessagesAPI,
    PostMessageAPI,
    CreateEventAPI,
    GetEventsAPI
} from "@/config/api/communication";
import { Event } from "@/types";
import { NewMessagePayload } from "@/types/communication";

const fetcher = (descriptor: any, params?: any) => apiClient.call(descriptor, params).then(res => res.data);

export const useConversations = () => {
    const { data: conversations, error, isLoading, mutate } = useSWR('conversations', () => fetcher(GetConversationsAPI));
    return { conversations, isLoading, isError: error, mutate };
};

export const useMessages = (conversationId: string) => {
    const { data: messages, error, isLoading, mutate } = useSWR(
        conversationId ? [`messages`, conversationId] : null,
        () => fetcher(GetMessagesAPI, { pathParams: { id: conversationId } })
    );

    const sendMessage = async (payload: NewMessagePayload) => {
        const res = await apiClient.call(PostMessageAPI, { pathParams: { id: conversationId }, payload });
        await mutate();
        return res;
    };

    return { messages, isLoading, isError: error, mutate, actions: { sendMessage } };
};

export const useEvents = (startDate?: string, endDate?: string) => {
    const { data: events, error, isLoading, mutate } = useSWR(
        [`events`, startDate, endDate],
        () => fetcher(GetEventsAPI, { queryParams: { startDate, endDate } })
    );

    const createEvent = async (data: Partial<Event>) => {
        const res = await apiClient.call(CreateEventAPI, data);
        await mutate();
        return res;
    };

    return { events, isLoading, isError: error, mutate, actions: { createEvent } };
};