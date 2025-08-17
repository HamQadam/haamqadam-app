'use client';

interface Notifier {
    show: (message: string, type: 'error' | 'success' | 'info' | 'warning') => void;
}

export type Translator = (key: string, params?: Record<string, string | number>) => string;

interface EndpointConfig {
    service: keyof typeof BASE_URLS;
    path: string;
    method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
    contentType?: string;
    isFormData?: boolean;
    useQuery?: boolean;
}

const BASE_URLS = {
    CORE: "/core"
};

export const createApiClient = (notifier: Notifier, t: Translator) => {
    const _buildQueryString = (params: Record<string, unknown>): string => {
        const usp = new URLSearchParams();
        for (const key in params) {
            const value = params[key];
            if (value !== undefined && value !== null) {
                if (Array.isArray(value)) {
                    value.forEach((v) => usp.append(key, String(v)));
                } else {
                    usp.append(key, String(value));
                }
            }
        }
        const queryString = usp.toString();
        return queryString ? `?${queryString}` : '';
    };

    const _call = async (url: string, options: RequestInit = {}): Promise<unknown> => {
        const headers: HeadersInit = { ...options.headers };

        if (!(options.body instanceof FormData) && !(headers as {'Content-Type': string})['Content-Type']) {
            (headers as {'Content-Type': string})['Content-Type'] = 'application/json';
        }

        if (typeof window !== 'undefined') {
            const currentToken = localStorage.getItem('authToken');
            if (currentToken) {
                (headers as {Authorization: string})['Authorization'] = `Bearer ${currentToken}`;
            }
        }

        try {
            const response = await fetch(url, { ...options, headers });

            if (response.status === 401) {
                notifier.show('sessionExpired', 'error');
                throw new Error('Unauthorized');
            }

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({ detail: response.statusText }));
                const errorMessage = t(errorData.detail as string) || `HTTP error ${response.status}`;
                notifier.show(errorMessage, 'error');
                throw new Error(errorMessage);
            }

            return response.status === 204 ? null : response.json();
        } catch (error) {
            console.error('API Call Error:', error);
            if ((error as Error).message !== 'Unauthorized') {
                notifier.show('networkError', 'error');
            }
            throw error;
        }
    };

    const endpoints: Record<string, EndpointConfig> = {
        // --- AUTH ---
        login: {
            service: 'CORE',
            path: '/api/v1/auth/login',
            method: 'POST',
        },
        signup: {
            service: 'CORE',
            path: '/api/v1/auth/register', // Corrected path based on backend AuthController
            method: 'POST'
        },
        verifyTelegramLogin: {
            service: 'CORE',
            path: '/api/v1/auth/telegram/login/verify',
            method: 'GET',
            useQuery: true
        },
        completeTelegramRegister: {
            service: 'CORE',
            path: '/api/v1/auth/telegram/register/complete',
            method: 'POST'
        },
        // --- USER ---
        getProfile: {
            service: 'CORE',
            path: '/api/v1/users/me', // Corrected path based on backend UserController
            method: 'GET'
        },
        updateProfile: {
            service: 'CORE',
            path: '/api/v1/identity/me',
            method: 'PUT'
        },
        listUsers: {
            service: 'CORE',
            path: '/api/v1/identity/users',
            method: 'GET'
        }
    };

    const client: Record<string, (...args: unknown[]) => Promise<unknown>> = {};

    for (const [name, config] of Object.entries(endpoints)) {
        client[name] = (...args: unknown[]): Promise<unknown> => {
            let path = config.path;
            const body = args[args.length - 1];
            const options: RequestInit = { method: config.method };
            let urlArgsIndex = 0;

            path = path.replace(/:(\w+)/g, () => String(args[urlArgsIndex++]));

            const serviceUrl = BASE_URLS[config.service];
            if (!serviceUrl) {
                const errorMsg = `Service URL for '${config.service}' is not defined.`;
                console.error(errorMsg);
                notifier.show(errorMsg, 'error');
                return Promise.reject(new Error(errorMsg));
            }

            const url = `${serviceUrl}${path}`;
            const queryParamsObject = (['GET', 'DELETE'].includes(config.method) || config.useQuery)
                ? (body as Record<string, unknown> || args[0] as Record<string, unknown>)
                : {};

            if (
                ['GET', 'DELETE'].includes(config.method) ||
                (config.useQuery && ['POST', 'PUT', 'PATCH'].includes(config.method))
            ) {
                return _call(`${url}${_buildQueryString(queryParamsObject)}`, options);
            } else {
                if (config.contentType === 'application/x-www-form-urlencoded') {
                    const formData = new URLSearchParams();
                    formData.append('username', String(args[0]));
                    formData.append('password', String(args[1]));
                    options.body = formData;
                    options.headers = { 'Content-Type': 'application/x-www-form-urlencoded' };
                } else if (config.isFormData) {
                    options.body = args[urlArgsIndex] as FormData;
                } else {
                    options.body = JSON.stringify(args[urlArgsIndex]);
                }
                return _call(url, options);
            }
        };
    }

    return client;
};
