import { ApiDescriptor, ApiResponse } from "@/lib/apiClient";
// Note: You need to define Note types in src/types/focushub.ts later
import { NoteRequest, NoteResponse } from "@/types/focushub";

export const GetMyNotesAPI: ApiDescriptor<void, ApiResponse<NoteResponse[]>> = {
    service: 'CORE',
    path: '/focus/notes',
    method: 'GET',
};

export const CreateNoteAPI: ApiDescriptor<NoteRequest, ApiResponse<NoteResponse>> = {
    service: 'CORE',
    path: '/focus/notes',
    method: 'POST',
};