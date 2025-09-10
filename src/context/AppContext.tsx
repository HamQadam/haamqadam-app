/**
 * @file AppContext.tsx
 * @version 3.1.0
 * @description This file establishes the global application context.
 * It now includes state management for the new Universal Interaction System,
 * allowing any component to open a context menu for any entity.
 */

"use client";

import {
    createContext,
    useContext,
    useReducer,
    useEffect,
    useMemo,
    useCallback,
    ReactNode,
    Dispatch,
} from "react";
import { useRouter } from "next/navigation";
import { createApiClient } from "@/lib/apiClient";
import { translations } from "@/lib/translations";
import {User, AppContextT, AppState, ContextMenuState} from '@/types';
import {ThemeId, themes} from "@/lib/themes";

// ============================================================================
// SECTION: Type Definitions
// ============================================================================

/**
 * @description Defines the shape of the notifier utility for user feedback.
 */
type Notifier = {
    show: (
        message: string,
        type?: "success" | "error" | "info" | "warning",
        duration?: number
    ) => void;
};

/**
 * @description A union of all possible action types for the app reducer.
 * This ensures type safety when dispatching actions.
 */
type AppAction =
    | { type: "HYDRATE_STATE"; payload: Partial<AppState> }
    | { type: "SET_STATE"; payload: { key: keyof AppState; value: AppState[keyof AppState] } }
    | { type: "TOGGLE_SIDEBAR_COLLAPSE" }
    | { type: "SET_USER_MENU"; payload: boolean }
    | { type: "SET_MOBILE_MENU"; payload: boolean }
    | { type: "SET_THEME"; payload: ThemeId }
    | { type: "LOGIN_SUCCESS"; payload: { user: User; token: string } }
    | { type: "LOGOUT" }
    // --- NEW: Actions for the interaction system ---
    | { type: "OPEN_CONTEXT_MENU"; payload: Omit<ContextMenuState, 'isOpen'> }
    | { type: "CLOSE_CONTEXT_MENU" };

/**
 * @description Defines the complete shape of the value provided by the AppContext.
 * This includes the application state and all actions that can be performed on it.
 */
type AppContextValue = {
    state: AppState;
    dispatch: Dispatch<AppAction>;
    apiClient: ReturnType<typeof createApiClient>;
    notifier: Notifier;
    t: (key: string, params?: Record<string, string | number>) => any;
    logout: () => void;
    changeLanguage: (newLang: 'fa' | 'en' | 'ar') => void;
    toggleTheme: () => void;
    setTheme: (theme: ThemeId) => void;
    setActiveContext: (context: AppContextT) => void;
    toggleSidebar: () => void;
};

// ============================================================================
// SECTION: Initial State and Reducer
// ============================================================================

/**
 * @description The initial state of the application.
 */
const initialState: AppState = {
    // UI State
    theme: "ham-qadam-dark",
    language: "fa",
    isLoading: true, // App is loading/hydrating initial data
    isSidebarCollapsed: false,
    isUserMenuOpen: false,
    isMobileMenuOpen: false,
    isMobileView: false,
    isSidebarOpen: false,

    // Authentication & User State
    isAuthenticated: false,
    authToken: null,
    user: null,
    userRoles: [],
    userPermissions: [],

    // Context & Other State
    activeContext: { type: 'MY_WORKSPACE', id: null, name: { en: 'My Workspace', fa: 'فضای کار من', ar: 'مساحة العمل الخاصة بي' } },
    swipeDragX: null, // For mobile swipe gestures

    // --- NEW: Initial state for the context menu ---
    contextMenu: {
        isOpen: false,
        position: { x: 0, y: 0 },
        entity: null,
    },
};

/**
 * @description A pure function that handles state transitions based on dispatched actions.
 * @param {AppState} state - The current state.
 * @param {AppAction} action - The action to process.
 * @returns {AppState} The new state.
 */
const appReducer = (state: AppState, action: AppAction): AppState => {
    switch (action.type) {
        case "HYDRATE_STATE":
            return { ...state, ...action.payload };

        case "SET_STATE":
            return { ...state, [action.payload.key]: action.payload.value };

        case "SET_THEME":
            return { ...state, theme: action.payload };

        case "TOGGLE_SIDEBAR_COLLAPSE":
            return { ...state, isSidebarCollapsed: !state.isSidebarCollapsed };

        case "SET_USER_MENU":
            return { ...state, isUserMenuOpen: action.payload };

        case "SET_MOBILE_MENU":
            return { ...state, isMobileMenuOpen: action.payload };

        case "LOGIN_SUCCESS":
            return {
                ...state,
                isAuthenticated: true,
                user: action.payload.user,
                authToken: action.payload.token,
            };
        // --- NEW: Reducer cases for the interaction system ---
        case "OPEN_CONTEXT_MENU":
            return {
                ...state,
                contextMenu: {
                    isOpen: true,
                    position: action.payload.position,
                    entity: action.payload.entity,
                },
            };
        case "CLOSE_CONTEXT_MENU":
            return {
                ...state,
                contextMenu: {
                    ...state.contextMenu,
                    isOpen: false,
                },
            };
        case "LOGOUT":
            return {
                ...state,
                isAuthenticated: false,
                authToken: null,
                user: null,
                userRoles: [],
                userPermissions: [],
                isUserMenuOpen: false, // Close menu on logout
                contextMenu: initialState.contextMenu, // Reset on logout
            };

        default:
            // This is a type-safe way to ensure all cases are handled.
            // If a new action is added without a case, TypeScript will error.
            // const exhaustiveCheck: never = action;
            return state;
    }
};

// ============================================================================
// SECTION: Context Definition
// ============================================================================

/**
 * @description The React Context object for the application.
 * Initialized to null and checked for existence in the `useAppContext` hook.
 */
const AppContext = createContext<AppContextValue | null>(null);

// ============================================================================
// SECTION: Provider Component
// ============================================================================

/**
 * @description The main provider component that wraps the application.
 * It initializes the state, defines action handlers, and provides the
 * context value to all children.
 * @param {{ children: ReactNode }} props - The props object.
 * @param {ReactNode} props.children - The child components to be rendered.
 */
export const AppProvider = ({ children }: { children: ReactNode }) => {
    const router = useRouter();
    const [state, dispatch] = useReducer(appReducer, initialState);

    // --- Memoized Callbacks for Actions & Translations ---

    /**
     * @description Translation function. Retrieves a string from the translation
     * library based on the current language and interpolates parameters.
     */
    const t = useCallback((key: string, params: Record<string, string | number | boolean> = {}): string => {
        const lang = state.language;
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
    }, [state.language]);

    /**
     * @description Logs the user out, clears session data, and redirects to the login page.
     */
    const logout = useCallback(() => {
        localStorage.removeItem("authToken");
        dispatch({ type: "LOGOUT" });
        router.replace("/login");
    }, [router]);

    /**
     * @description Changes the application language and persists it.
     */
    const changeLanguage = useCallback((newLang: 'fa' | 'en' | 'ar') => {
        localStorage.setItem("language", newLang);
        dispatch({ type: "SET_STATE", payload: { key: "language", value: newLang } });
    }, []);

    /**
     * @description Sets the application theme and persists it.
     */
    const setTheme = useCallback((theme: ThemeId) => {

        // Ensure the theme is one of the valid themes
        if (!themes.some(t => t.id === theme)) {
            console.warn(`[ThemeManager] Attempted to set an invalid theme: "${theme}"`);
            return;
        }

        localStorage.setItem("theme", theme);
        document.documentElement.setAttribute('data-theme', theme);


        // 2. Update the meta theme-color correctly
        // A small delay ensures the new CSS variables are applied before we read them.
        setTimeout(() => {
            const meta = document.querySelector("meta[name='theme-color']");
            if (meta) {
                // Read the raw HSL values (e.g., "236 56% 6%")
                const backgroundColorHsl = getComputedStyle(document.documentElement)
                    .getPropertyValue('--background')
                    .trim();

                // Construct a valid CSS color string: "hsl(236 56% 6%)"
                const validCssColor = `hsl(${backgroundColorHsl})`;

                // Set the valid color to the meta tag
                meta.setAttribute('content', validCssColor);
            }
        }, 0);


        dispatch({ type: 'SET_THEME', payload: theme });
    }, []);

    // Effect to initialize theme on app load
    useEffect(() => {
        const storedTheme = localStorage.getItem('theme') as ThemeId | null;
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

        // Prioritize stored theme, then system preference, then default
        const initialTheme = storedTheme || (systemPrefersDark ? 'ham-qadam-dark' : 'ham-qadam-light');

        // Ensure the loaded theme is valid before setting it
        if (themes.some(t => t.id === initialTheme)) {
            setTheme(initialTheme);
        } else {
            setTheme(initialState.theme); // Fallback to default if stored theme is invalid
        }
    }, [setTheme]);

    /**
     * @description Toggles the application theme between light and dark.
     */
    const toggleTheme = useCallback(() => {
        const newTheme = state.theme === "ham-qadam-dark" ? "ham-qadam-light" : "ham-qadam-dark";
        setTheme(newTheme);
    }, [state.theme, setTheme]);

    /**
     * @description Toggles the sidebar collapsed state and persists it.
     */
    const toggleSidebar = useCallback(() => {
        const newCollapsedState = !state.isSidebarCollapsed;
        localStorage.setItem('sidebarCollapsed', String(newCollapsedState));
        dispatch({ type: 'TOGGLE_SIDEBAR_COLLAPSE' });
    }, [state.isSidebarCollapsed]);

    /**
     * @description Sets the active context (e.g., workspace, project).
     */
    const setActiveContext = useCallback((context: AppContextT) => {
        dispatch({ type: 'SET_STATE', payload: { key: 'activeContext', value: context } });
    }, []);

    // --- Memoized Values for Performance ---

    /**
     * @description Notifier utility to show toast messages.
     * Memoized to prevent re-creation on every render.
     */
    const notifier: Notifier = useMemo(() => ({
        show: (message, type = "success", duration = 4000) => {
            const container = document.getElementById("notifier-container");
            if (!container) return;

            const toast = document.createElement("div");
            const typeClasses = {
                success: 'bg-green-500',
                error: 'bg-red-500',
                info: 'bg-blue-500',
                warning: 'bg-yellow-500',
            };

            toast.className = `p-4 rounded-lg shadow-lg text-white ${typeClasses[type]}`;
            toast.textContent = t(message) || message; // Translate the message
            container.appendChild(toast);

            setTimeout(() => {
                toast.remove();
            }, duration);
        },
    }), [t]);

    /**
     * @description API client instance.
     * Memoized and recreated only when dependencies change.
     */
    const apiClient = useMemo(() => createApiClient(notifier, t), [notifier, t, logout]);

    // --- Side Effects ---

    /**
     * @description Effect for one-time initialization.
     * Hydrates state from localStorage and validates the user's session token.
     */
    useEffect(() => {
        // const storedTheme = (localStorage.getItem("theme") as 'ham-qadam-light' | 'ham-qadam-dark') || "ham-qadam-dark";
        const storedLanguage = (localStorage.getItem("language") as 'fa' | 'en' | 'ar') || "fa";
        const storedSidebarCollapse = localStorage.getItem('sidebarCollapsed') === 'true';

        dispatch({
            type: "HYDRATE_STATE",
            payload: {
                // theme: storedTheme,
                language: storedLanguage,
                isSidebarCollapsed: storedSidebarCollapse,
            },
        });

        const token = localStorage.getItem("authToken");
        if (token) {
            const validateSession = async () => {
                try {
                    const userProfile = await apiClient.getMe();
                    dispatch({
                        type: "LOGIN_SUCCESS",
                        payload: { user: userProfile.data, token },
                    });
                } catch (error) {
                    console.error("Session validation failed:", error);
                    logout();
                } finally {
                    dispatch({ type: 'SET_STATE', payload: { key: 'isLoading', value: false } });
                }
            };
            validateSession();
        } else {
            dispatch({ type: 'SET_STATE', payload: { key: 'isLoading', value: false } });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []); // This effect should only run once on mount.

    /**
     * @description Effect to apply global attributes to the document
     * whenever theme or language changes.
     */
    useEffect(() => {
        document.documentElement.setAttribute("data-theme", state.theme);
        // 2. Update the meta theme-color correctly
        // A small delay ensures the new CSS variables are applied before we read them.
        setTimeout(() => {
            const meta = document.querySelector("meta[name='theme-color']");
            if (meta) {
                // Read the raw HSL values (e.g., "236 56% 6%")
                const backgroundColorHsl = getComputedStyle(document.documentElement)
                    .getPropertyValue('--background')
                    .trim();

                // Construct a valid CSS color string: "hsl(236 56% 6%)"
                const validCssColor = `hsl(${backgroundColorHsl})`;

                // Set the valid color to the meta tag
                meta.setAttribute('content', validCssColor);
            }
        }, 0);

        document.documentElement.lang = state.language;
        document.documentElement.dir = t('dir') ?? 'rtl';
    }, [state.theme, state.language, t]);

    /**
     * @description Effect to handle responsive view changes.
     * Sets a flag for mobile view and closes menus on resize.
     */
    useEffect(() => {
        const handleResize = () => {
            const isNowMobile = window.innerWidth < 640; // Example: sm breakpoint in Tailwind
            if (isNowMobile) {
                dispatch({ type: 'SET_STATE', payload: { key: 'isSidebarOpen', value: true } });
            }
            if (state.isMobileView !== isNowMobile) {
                dispatch({ type: 'SET_STATE', payload: { key: 'isMobileView', value: isNowMobile } });
            }
            if (!isNowMobile && state.isMobileMenuOpen) {
                dispatch({ type: 'SET_MOBILE_MENU', payload: false });
            }
        };

        handleResize(); // Run on initial mount
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [state.isMobileView, state.isMobileMenuOpen]);

    /**
     * @description The context value is memoized to prevent unnecessary re-renders
     * of consumer components that depend on the context.
     */
    const contextValue = useMemo(() => ({
        state,
        dispatch,
        apiClient,
        t,
        notifier,
        logout,
        changeLanguage,
        toggleTheme,
        setTheme,
        setActiveContext,
        toggleSidebar,
    }), [state, apiClient, t, notifier, logout, changeLanguage, toggleTheme, setTheme, setActiveContext, toggleSidebar]);

    return (
        <AppContext.Provider value={contextValue}>
            {children}
            {/* Portals for modals and notifiers */}
            <div id="modal-container"></div>
            <div id="notifier-container" className="fixed top-6 right-6 z-[1000] flex flex-col gap-3"></div>
        </AppContext.Provider>
    );
};

// ============================================================================
// SECTION: Custom Hook
// ============================================================================

/**
 * @description A custom hook for easily accessing the AppContext value.
 * Provides a cleaner API and throws an error if used outside of an AppProvider.
 * @returns {AppContextValue} The context value.
 * @throws {Error} If the hook is used outside of an `AppProvider`.
 */
export const useAppContext = (): AppContextValue => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error("useAppContext must be used within an AppProvider");
    }
    return context;
};