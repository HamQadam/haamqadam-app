import useSWR from 'swr';
import apiClient from "@/lib/apiClient";
import { GetMyNotesAPI, CreateNoteAPI } from "@/config/api/focushub";
import { NoteRequest } from "@/types/focushub";

const fetcher = (descriptor: any, params?: any) => apiClient.call(descriptor, params).then(res => res.data);

export const useFocusHub = () => {
    const { data: notes, error, isLoading, mutate } = useSWR('notes', () => fetcher(GetMyNotesAPI));

    const createNote = async (data: NoteRequest) => {
        const res = await apiClient.call(CreateNoteAPI, data);
        await mutate();
        return res;
    };

    return { notes, isLoading, isError: error, mutate, actions: { createNote } };
};