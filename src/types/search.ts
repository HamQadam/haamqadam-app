export type SearchResultType = 'USER' | 'TEAM' | 'PROJECT' | 'TASK';

export interface SearchResultDTO {
    id: string;
    type: SearchResultType;
    title: string;
    subtitle?: string;
    imageUrl?: string;
    link: string;
}