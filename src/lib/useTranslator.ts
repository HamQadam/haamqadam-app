import {translations} from "@/lib/translations";

/**
 * @description Translation function. Retrieves a string from the translation
 * library based on the current language and interpolates parameters.
 */
type translator = (key: string, params?: Record<string, string | number>) => any
export const useTranslator = (language: string): translator => {
    return (key: string, params: Record<string, string | number | boolean> = {}): string => {
        const lang = language;
        const keys = key.split('.');
        let result: any = translations[lang];

        for (const k of keys) {
            if (result && typeof result === 'object' && result.hasOwnProperty(k)) {
                result = result[k];
            } else {
                return key; // Return the key if translation is not found
            }
        }

        // If the result is a string, perform parameter replacement
        if (typeof result === 'string') {
            return Object.entries(params).reduce(
                (acc, [paramKey, paramValue]) => acc.replace(new RegExp(`{${paramKey}}`, "g"), String(paramValue)),
                result
            );
        }

        // If the result is an object or array, return it directly
        // This replaces the need for { returnObjects: true }
        return result;
    };
}