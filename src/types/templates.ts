import { I18nString } from "./index";

export type TemplateType = 'PROJECT' | 'JOURNEY';

export interface Template {
    id: string;
    title: I18nString;
    description?: string;
    type: TemplateType;
    // Structure is hidden/internal usually, but can be exposed if needed
}