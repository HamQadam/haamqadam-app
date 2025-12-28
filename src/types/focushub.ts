export interface NoteResponse {
    id: string;
    title: string;
    content?: string;
    color?: string;
    cluster: string;
    orderIndex: number;
}

export interface NoteRequest {
    title: string;
    content?: string;
    color?: string;
    cluster: string;
}