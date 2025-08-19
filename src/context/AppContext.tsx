/**
 * @file This file defines the global AppContext for the Ham-Qadam application.
 * It uses React's Context API and useReducer hook for robust state management.
 * It provides state and functions for authentication, theming, internationalization,
 * and context switching to all components wrapped within the AppProvider.
 * @version 2.2.0 (Revised for robust translation, API calls, and state hydration)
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
} from "react";
import { useRouter } from "next/navigation";
import { createApiClient } from "@/lib/apiClient";
import { translations } from "@/lib/translations";
import { User, AppContextT, AppState } from '@/types';
import {MotionValue} from "motion-dom";

// --- Action Types ---

/**
 * Defines the possible actions that can be dispatched to the appReducer.
 */

type Action =
    | { type: "UPDATE_STATE"; payload: Partial<AppState> }
    | { type: "SET_STATE"; payload: { key: keyof AppState; value: any } }
    | { type: "TOGGLE_SIDEBAR_COLLAPSE" }
    | { type: "SET_USER_MENU"; payload: boolean }
    | { type: "SET_MOBILE_MENU"; payload: boolean }
    | { type: "SET_MOBILE_VIEW"; payload: boolean }
    | { type: "LOGOUT" }
    | { type: "SET_SWIPE_DRAG_X"; payload: MotionValue<number> | null }



// --- Notifier & API Client Type Definitions ---

/**
 * Defines the shape of the notifier object for showing user feedback.
 */
type Notifier = {
    show: (
        message: string,
        type?: "success" | "error" | "info" | "warning",
        duration?: number
    ) => void;
};

// --- Context Type Definition ---
/**
 * The main type for the AppContext, defining all state and functions it provides.
 */
type AppContextType = {
    state: AppState;
    dispatch: React.Dispatch<Action>;
    apiClient: ReturnType<typeof createApiClient>;
    t: (key: string, params?: Record<string, string | number>) => string;
    logout: () => void;
    changeLanguage: (newLang: 'fa' | 'en' | 'ar') => void;
    toggleTheme: () => void;
    setActiveContext: (context: AppContextT) => void;
    notifier: Notifier;
};


// --- Context & Reducer ---

const AppContext = createContext<AppContextType | null>(null);


/**
 * The reducer function to manage state transitions for the AppContext.
 * @param {AppState} state - The current state.
 * @param {Action} action - The dispatched action.
 * @returns {AppState} The new state.
 */
const appReducer = (state: AppState, action: Action): AppState => {
    switch (action.type) {
        case "UPDATE_STATE":
            return { ...state, ...action.payload };
        case "SET_STATE":
            return { ...state, [action.payload.key]: action.payload.value };
        case "TOGGLE_SIDEBAR_COLLAPSE":
            const isCollapsed = !state.isSidebarCollapsed;
            if (typeof window !== "undefined") {
                localStorage.setItem('sidebarCollapsed', String(isCollapsed));
            }
            return { ...state, isSidebarCollapsed: isCollapsed };
        case "SET_USER_MENU":
            return { ...state, isUserMenuOpen: action.payload };
        case "SET_MOBILE_MENU":
            return { ...state, isMobileMenuOpen: action.payload };
        case "SET_MOBILE_VIEW":
            return { ...state, isMobileView: action.payload };
        case "SET_SWIPE_DRAG_X":
            return { ...state, swipeDragX: action.payload };
        case "LOGOUT":
            return {
                ...state,
                isAuthenticated: false,
                authToken: null,
                user: null,
                userRoles: [],
                userPermissions: [],
                isUserMenuOpen: false,
            }
        default:
            return state;
    }
};

// --- Initial State Definition ---

const initialState: AppState = {
    theme: "dark",
    language: "fa",
    isAuthenticated: false,
    authToken: null,
    user: null,
    isLoading: true,
    isSidebarOpen: true,
    isSidebarCollapsed: false,
    isUserMenuOpen: false,
    isMobileMenuOpen: false,
    isMobileView: false,
    swipeDragX: null,
    activeContext: { type: 'MY_WORKSPACE', id: null, name: { en: 'My Workspace', fa: 'فضای کار من', ar: 'مساحة العمل الخاصة بي' } },
    userRoles: [],
    userPermissions: [],
};

// --- AppProvider Component ---

/**
 * The provider component that wraps the application and makes the context available.
 * @param {{ children: ReactNode }} props - The child components.
 */
export const AppProvider = ({ children }: { children: ReactNode }) => {
    const router = useRouter();
    const [state, dispatch] = useReducer(appReducer, initialState);

    // --- Memoized & Callback Functions for Performance ---

    const t = useCallback((key: string, params: Record<string, string | number> = {}): string => {
        const lang = state.language || "fa";
        const keys = key.split('.');
        let text: any = translations[lang];

        for (const k of keys) {
            if (text && typeof text === 'object' && text.hasOwnProperty(k)) {
                text = text[k];
            } else {
                return key;
            }
        }

        if (typeof text !== 'string') return key;

        return Object.entries(params).reduce(
            (acc, [k, v]) => acc.replace(new RegExp(`{${k}}`, "g"), String(v)),
            text
        );
    }, [state.language]);

    const notifier: Notifier = useMemo(() => ({
        show: (message, type = "success", duration = 4000) => {
            const container = document.getElementById("notifier-container");
            if (!container) return;

            const toast = document.createElement("div");
            // Add classes for styling, assuming TailwindCSS is used
            toast.className = `p-4 rounded-lg shadow-lg text-white ${
                type === 'success' ? 'bg-green-500' :
                    type === 'error' ? 'bg-red-500' :
                        type === 'info' ? 'bg-blue-500' : 'bg-yellow-500'
            }`;
            toast.textContent = t(message) || message;
            container.appendChild(toast);
            setTimeout(() => {
                toast.remove();
            }, duration);
        },
    }), [t]);

    const apiClient = useMemo(() => createApiClient(notifier, t), [notifier, t]);

    const logout = useCallback(() => {
        localStorage.removeItem("authToken");
        dispatch({ type: "LOGOUT" });
        router.replace("/login");
    }, [router]);

    const changeLanguage = useCallback((newLang: 'fa' | 'en' | 'ar') => {
        localStorage.setItem("language", newLang);
        dispatch({ type: "SET_STATE", payload: { key: "language", value: newLang } });
    }, []);

    const toggleTheme = useCallback(() => {
        const newTheme = state.theme === "dark" ? "light" : "dark";
        localStorage.setItem("theme", newTheme);
        dispatch({ type: "SET_STATE", payload: { key: "theme", value: newTheme } });
    }, [state.theme]);

    const setActiveContext = useCallback((context: AppContextT) => {
        dispatch({ type: 'SET_STATE', payload: { key: 'activeContext', value: context } });
    }, []);


    // --- useEffect Hooks for Side Effects ---

    // Effect for initializing state from localStorage and validating session
    useEffect(() => {
        // Initialize state from localStorage on first load
        const storedTheme = (localStorage.getItem("theme") as 'light' | 'dark') || "dark";
        const storedLanguage = (localStorage.getItem("language") as 'fa' | 'en' | 'ar') || "fa";
        const storedSidebarCollapse = localStorage.getItem('sidebarCollapsed') === 'true';

        dispatch({
            type: "UPDATE_STATE",
            payload: {
                theme: storedTheme,
                language: storedLanguage,
                isSidebarCollapsed: storedSidebarCollapse,
            },
        });

        const token = localStorage.getItem("authToken");
        if (token) {
            const fetchInitialData = async () => {
                try {
                    const userProfile = await apiClient.getMe() as User;
                    dispatch({
                        type: "UPDATE_STATE",
                        payload: { isAuthenticated: true, user: userProfile, authToken: token },
                    });
                } catch (e) {
                    console.error("Session validation failed.", e);
                    logout();
                } finally {
                    dispatch({ type: 'SET_STATE', payload: { key: 'isLoading', value: false } });
                }
            };
            fetchInitialData();
        } else {
            dispatch({ type: 'SET_STATE', payload: { key: 'isLoading', value: false } });
        }
    }, []); // Removed dependencies to run only once


    // Effect for applying theme and language direction to the document

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", state.theme);
        document.documentElement.lang = state.language;
        document.documentElement.dir = translations[state.language]?.dir as string || 'rtl';
    }, [state.theme, state.language]);

    // Effect to close mobile menu on window resize
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 640) { // sm breakpoint
                dispatch({ type: 'SET_MOBILE_MENU', payload: false });
                dispatch({ type: 'SET_MOBILE_VIEW', payload: false });
            } else {
                dispatch({ type: 'SET_MOBILE_VIEW', payload: true });
            }
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);


    const value: AppContextType = {
        state,
        dispatch,
        apiClient,
        t,
        notifier,
        logout,
        changeLanguage,
        toggleTheme,
        setActiveContext,
    };

    return (
        <AppContext.Provider value={value}>
            {children}
            <div id="modal-container"></div>
            <div id="notifier-container" className="fixed top-6 right-6 z-[1000] flex flex-col gap-3"></div>
        </AppContext.Provider>
    );
};

/**
 * A custom hook to easily access the AppContext.
 * @returns {AppContextType} The context value.
 */
export const useAppContext = (): AppContextType => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error("useAppContext must be used within an AppProvider");
    }
    return context;
};