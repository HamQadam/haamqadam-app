/**
 * @file This file contains the API client for the Ham-Qadam application.
 * It is responsible for all communication with the backend server.
 * It dynamically creates methods for all endpoints defined in the blueprint.
 * @version 2.0.0
 */

'use client';

// --- Type Imports ---
// import { I18nString, User } from '@/types'; // Assuming types are in src/types/index.ts

// --- Interfaces ---

/**
 * Defines the contract for the notifier service used to show user-facing messages.
 * @interface Notifier
 */
interface Notifier {
    show: (message: string, type?: 'error' | 'success' | 'info' | 'warning', duration?: number) => void;
}

/**
 * Defines the contract for the translation function.
 * @type Translator
 */
export type Translator = (key: string, params?: Record<string, string | number>) => string;

/**
 * Defines the structure for an API endpoint's configuration.
 * @interface EndpointConfig
 */
interface EndpointConfig {
    service: keyof typeof BASE_URLS;
    path: string;
    method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
    useQuery?: boolean; // If true, sends payload as query params even for POST/PUT
}

// --- Constants ---

/**
 * Base URLs for different microservices.
 */
const BASE_URLS = {
    CORE: "/core/api/v1" // Assuming a proxy is set up to point /api to the backend
};

// --- API Client Factory ---

/**
 * Creates a fully-featured API client.
 * @param {Notifier} notifier - An instance of a notifier to show messages.
 * @param {Translator} t - The translation function.
 * @returns {Record<string, (...args: any[]) => Promise<any>>} The API client object.
 */
export const createApiClient = (notifier: Notifier, t: Translator) => {

    /**
     * A private helper function to build a query string from a parameters object.
     * @param {Record<string, unknown>} params - The parameters to serialize.
     * @returns {string} The generated query string (e.g., "?key=value").
     */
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

    /**
     * A private helper function to perform the actual fetch call.
     * It handles headers, authentication, error handling, and response parsing.
     * @param {string} url - The full URL to fetch.
     * @param {RequestInit} options - The options for the fetch call.
     * @returns {Promise<any>} The parsed JSON response.
     */
    const _call = async (url: string, options: RequestInit = {}): Promise<any> => {
        const headers: HeadersInit = { ...options.headers };

        // Set Content-Type if not a FormData request
        if (!(options.body instanceof FormData) && !(headers as Record<string, string>)['Content-Type']) {
            (headers as Record<string, string>)['Content-Type'] = 'application/json';
        }

        // Attach auth token if available
        if (typeof window !== 'undefined') {
            const currentToken = localStorage.getItem('authToken');
            if (currentToken) {
                (headers as Record<string, string>)['Authorization'] = `Bearer ${currentToken}`;
            }
            const currentLocale = localStorage.getItem('language') || 'fa';
            if (currentLocale) {
                (headers as Record<string, string>)['Accept-Language'] = currentLocale;
            }
        }

        try {
            const response = await fetch(url, { ...options, headers });

            // Handle session expiry
            if (response.status === 401) {
                notifier.show(t('auth.sessionExpired'), 'error');
                // In a real app, you would trigger a logout action here
                window.location.href = '/login';
                throw new Error('Unauthorized');
            }

            // Handle other non-successful responses
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({ detail: response.statusText }));
                const errorMessage = t(errorData.detail || errorData.error?.message || `HTTP error ${response.status}`)
                notifier.show(errorMessage, 'error');
                throw new Error(`Error from server: ${errorMessage}`);
            }

            // Handle empty responses
            return response.status === 204 ? null : response.json();
        } catch (error) {
            console.error('API Call Error:', error);
            if (error.message.startsWith('Error from server: ')) {
                throw new Error(error.message.replace('Error from server: ', ''));
            }
            if ((error as Error).message !== 'Unauthorized') {
                notifier.show(t('auth.networkError'), 'error');
            }
            throw error;
        }
    };

    /**
     * A comprehensive mapping of all API endpoints as defined in the blueprint.
     */
    const endpoints: Record<string, EndpointConfig> = {
        // --- Authentication Subsystem ---
        login: { service: 'CORE', path: '/auth/login', method: 'POST' },
        register: { service: 'CORE', path: '/auth/register', method: 'POST' },
        verifyEmail: { service: 'CORE', path: '/auth/verify-email', method: 'GET', useQuery: true },
        forgotPassword: { service: 'CORE', path: '/auth/password/forgot', method: 'POST' },
        resetPassword: { service: 'CORE', path: '/auth/password/reset', method: 'POST' },
        reserveJourneys: { service: 'CORE', path: '/journeys/reserve', method: 'POST' },
        domainExists: { service: 'CORE', path: '/infrastructures/domains/check/:domainName', method: 'GET' },

        // [ADDED] New, simplified Telegram connection endpoints
        /**
         * Called by the bot to get a temp token and a connection URL for the user.
         */
        startTelegramConnection: { service: 'CORE', path: '/auth/telegram/connect/start', method: 'POST' },
        /**
         * Called by the frontend AFTER a successful user login to link the accounts.
         */
        completeTelegramConnection: { service: 'CORE', path: '/auth/telegram/connect/complete', method: 'POST'},

        // --- Identity Subsystem ---
        getMe: { service: 'CORE', path: '/identity/me', method: 'GET' },
        updateMe: { service: 'CORE', path: '/identity/me', method: 'PUT' },
        getProfile: { service: 'CORE', path: '/identity/profiles/:entityType/:handleOrId', method: 'GET' },
        createTeam: { service: 'CORE', path: '/identity/teams', method: 'POST' },
        getTeam: { service: 'CORE', path: '/identity/teams/:id', method: 'GET' },
        updateTeam: { service: 'CORE', path: '/identity/teams/:id', method: 'PUT' },
        inviteTeamMember: { service: 'CORE', path: '/identity/teams/:id/members', method: 'POST' },
        updateTeamMember: { service: 'CORE', path: '/identity/teams/:id/members/:userId', method: 'PUT' },
        removeTeamMember: { service: 'CORE', path: '/identity/teams/:id/members/:userId', method: 'DELETE' },
        createOrganization: { service: 'CORE', path: '/identity/organizations', method: 'POST' },
        getOrganization: { service: 'CORE', path: '/identity/organizations/:id', method: 'GET' },
        listUsers: { service: 'CORE', path: '/admin/users', method: 'GET' }, // From Admin Subsystem

        // --- RBAC Subsystem ---
        listRoles: { service: 'CORE', path: '/rbac/roles', method: 'GET' },
        assignRole: { service: 'CORE', path: '/rbac/assignments', method: 'POST' },
        revokeRole: { service: 'CORE', path: '/rbac/assignments/:id', method: 'DELETE' },
        createMembershipRequest: { service: 'CORE', path: '/rbac/requests', method: 'POST' },
        listMembershipRequests: { service: 'CORE', path: '/rbac/requests', method: 'GET', useQuery: true },
        acceptMembershipRequest: { service: 'CORE', path: '/rbac/requests/:id/accept', method: 'POST' },
        rejectMembershipRequest: { service: 'CORE', path: '/rbac/requests/:id/reject', method: 'POST' },

        // --- Content Management Subsystem ---
        createPost: { service: 'CORE', path: '/content/posts', method: 'POST' },
        getPosts: { service: 'CORE', path: '/content/posts', method: 'GET', useQuery: true },
        getPost: { service: 'CORE', path: '/content/posts/:id', method: 'GET' },
        updatePost: { service: 'CORE', path: '/content/posts/:id', method: 'PUT' },
        deletePost: { service: 'CORE', path: '/content/posts/:id', method: 'DELETE' },
        addComment: { service: 'CORE', path: '/content/comments', method: 'POST' },
        getComments: { service: 'CORE', path: '/content/comments', method: 'GET', useQuery: true },
        addReaction: { service: 'CORE', path: '/content/reactions', method: 'POST' },
        uploadFile: { service: 'CORE', path: '/files/upload', method: 'POST' }, // isFormData will be handled in the call
        downloadFile: { service: 'CORE', path: '/files/download/:id', method: 'GET' },
        createTheme: { service: 'CORE', path: '/content/themes', method: 'POST' },
        getTheme: { service: 'CORE', path: '/content/themes', method: 'GET', useQuery: true },

        // --- LMS Subsystem (Courses) ---
        listCourses: { service: 'CORE', path: '/courses', method: 'GET', useQuery: true },
        getCourseDetails: { service: 'CORE', path: '/courses/:id', method: 'GET' },
        submitCourse: { service: 'CORE', path: '/courses/submit', method: 'POST' },
        registerForCourse: { service: 'CORE', path: '/courses/register', method: 'POST' },
        deregisterCourse: { service: 'CORE', path: '/courses/:course_id/register', method: 'DELETE' },


        // --- Workflow Subsystem ---
        createProject: { service: 'CORE', path: '/workflow/projects', method: 'POST' },
        getProject: { service: 'CORE', path: '/workflow/projects/:id', method: 'GET' },
        getTasksForContext: { service: 'CORE', path: '/workflow/tasks', method: 'GET', useQuery: true },
        createTask: { service: 'CORE', path: '/workflow/tasks', method: 'POST' },
        updateTask: { service: 'CORE', path: '/workflow/tasks/:id', method: 'PUT' },
        createTimeline: { service: 'CORE', path: '/workflow/timelines', method: 'POST' },
        getTimelines: { service: 'CORE', path: '/workflow/timelines', method: 'GET', useQuery: true },
        getAggregateTimeline: { service: 'CORE', path: '/workflow/timelines/aggregate', method: 'GET', useQuery: true },
        addTimelineEntry: { service: 'CORE', path: '/workflow/timeline-entries', method: 'POST' },

        // --- Communication Subsystem ---
        getConversation: { service: 'CORE', path: '/communication/conversations', method: 'GET', useQuery: true },
        getMessages: { service: 'CORE', path: '/communication/conversations/:id/messages', method: 'GET' },
        postMessage: { service: 'CORE', path: '/communication/conversations/:id/messages', method: 'POST' },
        createPoll: { service: 'CORE', path: '/communication/polls', method: 'POST' },
        createQuestion: { service: 'CORE', path: '/communication/questions', method: 'POST' },
        createEvent: { service: 'CORE', path: '/communication/events', method: 'POST' },
        getEvents: { service: 'CORE', path: '/communication/events', method: 'GET', useQuery: true },

        // --- Gamification Subsystem ---
        giveKudos: { service: 'CORE', path: '/gamification/kudos', method: 'POST' },
        getLeaderboard: { service: 'CORE', path: '/gamification/leaderboard', method: 'GET', useQuery: true },
        getStory: { service: 'CORE', path: '/gamification/stories', method: 'GET', useQuery: true },

        // --- Financial Subsystem ---
        createExpense: { service: 'CORE', path: '/financials/expenses', method: 'POST' },
        approveExpense: { service: 'CORE', path: '/financials/expenses/:id/approve', method: 'PATCH' },
        listExpenses: { service: 'CORE', path: '/financials/expenses', method: 'GET', useQuery: true },
        createBudget: { service: 'CORE', path: '/financials/budgets', method: 'POST' },
        getBudgets: { service: 'CORE', path: '/financials/budgets', method: 'GET', useQuery: true },

        // --- Reporting Subsystem ---
        submitWorklog: { service: 'CORE', path: '/reporting/worklogs', method: 'POST' },
        submitTeamPulse: { service: 'CORE', path: '/reporting/team-pulses', method: 'POST' },
        getDashboardData: { service: 'CORE', path: '/reporting/dashboard', method: 'GET', useQuery: true },

        // --- Partnership Subsystem ---
        createPartnership: { service: 'CORE', path: '/partnerships', method: 'POST' },
        listPartnerships: { service: 'CORE', path: '/partnerships', method: 'GET' },
        getPartnership: { service: 'CORE', path: '/partnerships/:id', method: 'GET' },
        acceptPartnership: { service: 'CORE', path: '/partnerships/:id/accept', method: 'POST' },

        // --- Admin Subsystem ---
        sendTelegramMessage: { service: 'CORE', path: '/admin/notify/telegram', method: 'POST' },
        getSettings: { service: 'CORE', path: '/admin/settings', method: 'GET' },
        updateSettings: { service: 'CORE', path: '/admin/settings', method: 'PUT' },

        // --- Information ---
        submitForm: { service: 'CORE', path: '/forms/submit', method: 'POST' },
        getFormSubmissions: { service: 'CORE', path: '/forms/:formKey/submissions', method: 'GET' },

    };

    // Dynamically build the client object
    const client: Record<string, (...args: any[]) => Promise<any>> = {};

    for (const [name, config] of Object.entries(endpoints)) {
        client[name] = (...args: any[]): Promise<any> => {
            let path = config.path;
            const options: RequestInit = { method: config.method };
            let urlArgs: any[] = [];
            let body: any = null;
            let queryParams: Record<string, unknown> = {};

            // Differentiate between path params, query params, and body
            if (args.length > 0) {
                const pathParamCount = (path.match(/:/g) || []).length;
                urlArgs = args.slice(0, pathParamCount);
                const remainingArgs = args.slice(pathParamCount);

                if (config.method === 'GET' || config.method === 'DELETE' || config.useQuery) {
                    queryParams = remainingArgs[0] || {};
                } else {
                    body = remainingArgs[0];
                }
            }


            // Replace path parameters
            let urlArgIndex = 0;
            path = path.replace(/:(\w+)/g, () => String(urlArgs[urlArgIndex++]));

            const serviceUrl = BASE_URLS[config.service];
            if (!serviceUrl) {
                const errorMsg = `Service URL for '${config.service}' is not defined.`;
                console.error(errorMsg);
                notifier.show(errorMsg, 'error');
                return Promise.reject(new Error(errorMsg));
            }

            const fullUrl = `${serviceUrl}${path}${_buildQueryString(queryParams)}`;

            // Set body for non-GET requests
            if (body) {
                if (body instanceof FormData) {
                    options.body = body;
                } else {
                    options.body = JSON.stringify(body);
                }
            }
            return _call(fullUrl, options);
        };
    }

    return client;
};