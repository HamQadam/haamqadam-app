// src/lib/apiClient.ts
/**
 * API Client (v1)
 *
 * - TypeScript-first, zero UI / notifier assumptions.
 * - Works with path params, query params, body (JSON/FormData).
 * - Default token comes from localStorage but can be overridden per-call.
 * - Per-service base URLs configurable.
 * - Two usage styles:
 *      1) descriptor-based: define API descriptors and call via client.call(descriptor, opts)
 *      2) shortcut functions: client.GET('/users', opts)
 * - Throws ApiError on non-2xx responses (includes status + parsed body if available).
 *
 * Usage examples are at the bottom of the file.
 */

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'HEAD' | 'OPTIONS';

export interface ApiClientConfig {
    /**
     * Map of service keys to base URLs.
     * Example: { CORE: '/core/api/v1', AUTH: '/auth' }
     */
    baseUrls?: Record<string, string>;

    /**
     * Default storage key for retrieving auth token from localStorage.
     * If set to null/undefined, no token will be automatically attached.
     */
    tokenStorageKey?: string | null;

    /**
     * Default storage key for current language from localStorage.
     * If set to null/undefined, no language will be automatically attached.
     */
    languageStorageKey?: string | null;

    /**
     * Default headers applied to every request (will be merged with per-request headers).
     */
    defaultHeaders?: Record<string, string>;

    /**
     * Optional function that transforms the final URL before fetch.
     * Useful for proxying, debugging, or switching hosts at runtime.
     */
    urlTransform?: (url: string) => string | Promise<string>;

    /**
     * Optional global fetch implementation (useful for SSR testing).
     */
    fetchImpl?: typeof fetch;
}

/**
 * API descriptor pattern used to declare endpoints in a clean, reusable way.
 * TReq: request body type (for POST/PUT/PATCH) or ignored for GET.
 * TRes: expected response body type.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export interface ApiDescriptor<TReq = unknown, TRes = unknown> {
    service?: SERVICES; // optional key into baseUrls; if omitted, baseUrl must be provided in call opts
    path: string; // e.g. '/users/:id/posts'
    method: HttpMethod;
    /**
     * If true, send payload as query params (useful for some endpoints).
     */
    useQuery?: boolean;
    /**
     * Whether this endpoint expects multipart/form-data when body is FormData.
     * If true, content-type won't be forced to application/json for FormData.
     */
    isFormData?: boolean;
    /**
     * Optional default headers for this endpoint.
     */
    headers?: Record<string, string>;
}

/**
 * Options passed when calling an ApiDescriptor or shortcut method.
 */
export interface CallOptions<TReq = unknown> {
    /**
     * Path params replaced into descriptor.path (:id etc).
     * Example: { id: 123, slug: 'abc' }
     */
    pathParams?: Record<string | number, string | number>;

    /**
     * Query params object to be serialized into URL.
     */
    query?: Record<string, any>;

    /**
     * Request body. If FormData is provided, it will be used as-is.
     */
    body?: TReq | FormData | null;

    /**
     * Additional headers for this request (merged with defaults and descriptor.headers).
     */
    headers?: Record<string, string>;

    /**
     * Per-call token override. If provided, used instead of tokenStorageKey.
     * - null explicitly means "do not send any Authorization header".
     */
    token?: string | null;

    /**
     * Per-call language override. If provided, used instead of languageStorageKey.
     * - null explicitly means "do not send any Accept-Language header".
     */
    language?: string | null;

    /**
     * Override service base URL key (uses descriptor.service by default).
     */
    service?: string;

    /**
     * Override base URL entirely (absolute url or path). If provided, will be used as the base.
     */
    baseUrl?: string;

    /**
     * If true, will not attempt to parse JSON response and will return raw Response.
     */
    rawResponse?: boolean;

    /**
     * Additional fetch options (mode, credentials, signal, redirect, etc).
     */
    fetchOptions?: Omit<RequestInit, 'method' | 'body' | 'headers'>;
}

/**
 * Error thrown when API responds with a non-2xx status.
 */
export class ApiError<T = any> extends Error {
    public status: number;
    public body?: T | null;
    public response?: Response;

    constructor(message: string, status: number, body?: T | null, response?: Response) {
        super(message);
        this.name = 'ApiError';
        this.status = status;
        this.body = body;
        this.response = response;
    }
}





// apiTypes.ts

/**
 * Standardized API response wrapper.
 * Ensures all responses have a predictable shape.
 */
export interface ApiResponse<T> {
    isSuccess: boolean
    data?: T
    error?: ApiErrorBody
}

/**
 * Error details returned in a failed API response.
 */
export interface ApiErrorBody {
    status: number
    message: string
    validationErrors?: Record<string, string>
}

/**
 * Represents paginated responses, aligned with Spring Data Page<T>.
 */
export interface PageResponse<T> {
    content: T[]
    pageable: Pageable
    totalElements: number
    totalPages: number
    last: boolean
    size: number
    number: number
    sort: Sort
    numberOfElements: number
    first: boolean
    empty: boolean
}

/**
 * Pagination metadata.
 */
export interface Pageable {
    sort: Sort
    offset: number
    pageNumber: number
    pageSize: number
    paged: boolean
    unpaged: boolean
}

/**
 * Sorting metadata.
 */
export interface Sort {
    empty: boolean
    sorted: boolean
    unsorted: boolean
}

/**
 * Shorthand type for paginated API responses.
 * Example: ApiResponse<PageResponse<User>>
 */
export type PagedApiResponse<T> = ApiResponse<PageResponse<T>>




/**
 * Utility: build query string from object (supports arrays, nested plain objects via JSON)
 */
function buildQueryString(params?: Record<string, any>): string {
    if (!params) return '';
    const usp = new URLSearchParams();
    for (const key of Object.keys(params)) {
        const val = params[key];
        if (val === undefined || val === null) continue;
        if (Array.isArray(val)) {
            for (const v of val) usp.append(key, String(v));
        } else if (typeof val === 'object' && !(val instanceof Date) && !(val instanceof File)) {
            // nested object -> JSON string
            usp.append(key, JSON.stringify(val));
        } else {
            usp.append(key, String(val));
        }
    }
    const s = usp.toString();
    return s ? `?${s}` : '';
}

/**
 * Utility: replace :param placeholders with values from pathParams.
 * If a placeholder is missing, it will be replaced with empty string.
 */
function buildPath(path: string, pathParams?: Record<string | number, string | number>): string {
    if (!pathParams) return path;
    return path.replace(/:([a-zA-Z0-9_]+)/g, (_, name) => {
        const val = (pathParams as any)[name];
        return val === undefined || val === null ? '' : encodeURIComponent(String(val));
    });
}

/**
 * Main API client factory.
 * Create a single instance for the app and reuse.
 */
export function createApiClient(config: ApiClientConfig = {}) {
    const baseUrls = { ...(config.baseUrls || {}) };
    const tokenStorageKey = config.tokenStorageKey ?? 'authToken';
    const languageStorageKey = config.languageStorageKey ?? 'language';
    const defaultHeaders = { ...(config.defaultHeaders || {}) };
    const fetchImpl = config.fetchImpl ?? (typeof fetch !== 'undefined' ? fetch.bind(globalThis) : undefined);

    if (!fetchImpl) {
        throw new Error('No fetch implementation available. Provide fetchImpl in createApiClient for SSR or testing.');
    }

    async function resolveBaseUrl(service?: string, overrideBase?: string): Promise<string> {
        if (overrideBase) return overrideBase;
        if (service && baseUrls[service]) return baseUrls[service];
        // fallback: empty string (caller must pass absolute path)
        return '';
    }

    function getStoredToken(): string | null {
        try {
            if (!tokenStorageKey) return null;
            if (typeof localStorage === 'undefined') return null;
            return localStorage.getItem(tokenStorageKey);
        } catch (e) {
            console.log(e)
            return null;
        }
    }

    function getStoredLanguage(): string | null {
        try {
            if (!languageStorageKey) return null;
            if (typeof localStorage === 'undefined') return null;
            return localStorage.getItem(languageStorageKey);
        } catch (e) {
            console.log(e)
            return null;
        }
    }

    async function _fetch<TRes = unknown, TReq = unknown>(
        url: string,
        method: HttpMethod,
        opts: CallOptions<TReq> = {},
        descriptorHeaders?: Record<string, string>
    ): Promise<TRes> {
        const headers: Record<string, string> = {
            ...defaultHeaders,
            ...(descriptorHeaders || {}),
            ...(opts.headers || {}),
        };

        // Don't set Content-Type if body is FormData
        let body: BodyInit | null = null;
        if (opts.body !== undefined && opts.body !== null) {
            if (opts.body instanceof FormData) {
                // browser will set boundary content-type automatically
                body = opts.body as unknown as BodyInit;
            } else if (typeof opts.body === 'object') {
                body = JSON.stringify(opts.body);
                headers['Content-Type'] = headers['Content-Type'] ?? 'application/json';
            } else {
                // primitive (string/number/boolean)
                body = String(opts.body) as unknown as BodyInit;
                headers['Content-Type'] = headers['Content-Type'] ?? 'text/plain';
            }
        }

        // Attach Authorization header
        if (opts.token !== undefined) {
            // token explicitly provided (including null)
            if (opts.token) {
                headers['Authorization'] = `Bearer ${opts.token}`;
            } else {
                // opts.token === null -> explicitly no token
                delete headers['Authorization'];
            }
        } else {
            const stored = getStoredToken();
            if (stored) headers['Authorization'] = `Bearer ${stored}`;
        }

        // Attach Language header
        if (opts.language !== undefined) {
            // token explicitly provided (including null)
            if (opts.language) {
                headers['Accept-Language'] = opts.token;
            } else {
                // opts.token === null -> explicitly no token
                delete headers['Accept-Language'];
            }
        } else {
            const stored = getStoredLanguage();
            if (stored) headers['Accept-Language'] = stored;
        }

        const finalOptions: RequestInit = {
            method,
            headers,
            body,
            ...(opts.fetchOptions || {}),
        };

        // If GET/HEAD, ensure body not present
        if (method === 'GET' || method === 'HEAD') {
            delete finalOptions.body;
        }

        let finalUrl = url;
        if (config.urlTransform) {
            finalUrl = await config.urlTransform(finalUrl);
        }

        const response = await fetchImpl(finalUrl, finalOptions);

        // If caller asked raw response, return it (cast)
        if (opts.rawResponse) {
            return (response as unknown) as TRes;
        }

        // Try parse JSON; if fails, return text
        const contentType = response.headers.get('content-type') || '';
        let parsedBody: any = null;
        const isJson = contentType.includes('application/json') || contentType.includes('+json');

        if (response.status === 204) parsedBody = null;
        else {
            try {
                if (isJson) parsedBody = await response.json();
                else parsedBody = await response.text();
            } catch (e) {
                console.log(e)
                parsedBody = null;
            }
        }

        if (!response.ok) {
            const message = (parsedBody && (parsedBody.message || parsedBody.detail || JSON.stringify(parsedBody))) || response.statusText;
            throw new ApiError(message, response.status, parsedBody, response);
        }

        return parsedBody as TRes;
    }

    /**
     * Call an ApiDescriptor with options.
     * Example:
     *   await client.call<{name:string}, User>('createUser', { pathParams: { id: 1 }, body: {...} })
     */
    async function Call<TReq = unknown, TRes = unknown>(
        descriptor: ApiDescriptor<TReq, TRes>,
        opts: CallOptions<TReq> = {}
    ): Promise<TRes> {
        const serviceKey = opts.service ?? descriptor.service;
        const baseUrl = await resolveBaseUrl(serviceKey, opts.baseUrl);
        const path = buildPath(descriptor.path, opts.pathParams);
        const qs = buildQueryString(opts.query);

        // if descriptor.useQuery is true and body provided, serialize body into query (for POST/PUT requests that expect query)
        let finalUrl = `${baseUrl}${path}${qs}`;

        // If method supports body but useQuery requested, append body fields as query
        if (descriptor.useQuery && opts.body && !(opts.body instanceof FormData)) {
            const asObj = opts.body as Record<string, any>;
            const extraQs = buildQueryString(asObj);
            finalUrl = `${baseUrl}${path}${qs}${extraQs}`;
        }

        // For GET requests with body passed via opts.body and not useQuery, treat body as query
        if ((descriptor.method === 'GET' || descriptor.method === 'DELETE') && opts.body && !(opts.body instanceof FormData)) {
            const extraQs = buildQueryString(opts.body as Record<string, any>);
            // remove duplicate '?' handling
            finalUrl = `${baseUrl}${path}${qs}${extraQs}`;
        }

        return _fetch<TRes, TReq>(finalUrl, descriptor.method, opts, descriptor.headers);
    }

    // Shortcut helpers for convenience
    async function request<TRes = unknown, TReq = unknown>(
        method: HttpMethod,
        pathOrUrl: string,
        opts: CallOptions<TReq> = {}
    ): Promise<TRes> {
        // If pathOrUrl looks absolute (starts with http or //) use directly, else try resolve using service/baseUrl
        let finalBase = '';
        if (opts.baseUrl) finalBase = opts.baseUrl;
        else if (opts.service) finalBase = await resolveBaseUrl(opts.service);
        const builtPath = buildPath(pathOrUrl, opts.pathParams);
        const qs = buildQueryString(opts.query);

        const url = finalBase ? `${finalBase}${builtPath}${qs}` : `${builtPath}${qs}`;
        return _fetch<TRes, TReq>(url, method, opts);
    }

    const GET = <TRes = unknown, TReq = unknown>(path: string, opts: CallOptions<TReq> = {}) => request<TRes, TReq>('GET', path, opts);
    const POST = <TRes = unknown, TReq = unknown>(path: string, opts: CallOptions<TReq> = {}) => request<TRes, TReq>('POST', path, opts);
    const PUT = <TRes = unknown, TReq = unknown>(path: string, opts: CallOptions<TReq> = {}) => request<TRes, TReq>('PUT', path, opts);
    const PATCH = <TRes = unknown, TReq = unknown>(path: string, opts: CallOptions<TReq> = {}) => request<TRes, TReq>('PATCH', path, opts);
    const DELETE = <TRes = unknown, TReq = unknown>(path: string, opts: CallOptions<TReq> = {}) => request<TRes, TReq>('DELETE', path, opts);

    // Exposed API
    return {
        // runtime config
        config: {
            get baseUrls() {
                return { ...baseUrls };
            },
            setBaseUrl(key: string, url: string) {
                baseUrls[key] = url;
            },
            get tokenStorageKey() {
                return tokenStorageKey;
            },
        },

        // core functions
        Call,
        request,

        // shortcuts
        GET,
        POST,
        PUT,
        PATCH,
        DELETE,

        // helpers & types
        buildQueryString,
        buildPath,
        ApiError,
    };
}

/* ==========================
   Example usage
   ==========================
   // Create a singleton in your app bootstrap (e.g. src/lib/api.ts)
   import { createApiClient } from './lib/apiClient';

   export const api = createApiClient({
     baseUrls: { CORE: '/core/api/v1', AUTH: '/auth' },
     tokenStorageKey: 'authToken',
     defaultHeaders: { 'X-App-Name': 'Ham-Qadam' }
   });

   // 1) Descriptor style (recommended for reusability)
   const CreateUser: ApiDescriptor<{ name: string; email: string }, { id: string; name: string }> = {
     service: 'CORE',
     path: '/users',
     method: 'POST'
   };

   // call it:
   const newUser = await api.call(CreateUser, { body: { name: 'Ali', email: 'a@example.com' } });

   // 2) Shortcut style:
   const users = await api.GET<{ items: { id: string; name: string }[] }>('/users', { service: 'CORE', query: { page: 1 }});

   // 3) Path params:
   const post = await api.GET<{ id: string; title: string }>('/posts/:id', { pathParams: { id: '123' }, service: 'CORE' });

   // 4) Per-call token override (e.g. call with temporary token)
   const resp = await api.POST('/some/protected', { body: { x: 1 }, token: 'temp-token-abc' });

   // 5) Explicitly call without token:
   const publicResp = await api.GET('/public/info', { token: null });

   // 6) Raw response:
   const raw = await api.GET('/files/export', { rawResponse: true });

   // optional: attach to window for quick global access (not required)
   // (globalThis as any).api = api;
*/

export default createApiClient;

export type SERVICES =
    "CORE" |
    "AUTH";

export const api = createApiClient({
    baseUrls: { CORE: process.env.NEXT_PUBLIC_CORE_BASE_PATH + '/api/v1', AUTH: '/auth/api/v1' },
    tokenStorageKey: 'authToken',
    defaultHeaders: { 'X-App-Name': 'Ham-Qadam' }
});

export const GET = api.GET;
export const POST = api.POST;
export const PUT = api.PUT;
export const PATCH = api.PATCH;
export const DELETE = api.DELETE;
export const Call = api.Call;
