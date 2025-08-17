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
import {createApiClient, Translator} from "@/lib/apiClient";
import { translations } from "@/lib/translations";

export type User = {
    id: string;
    role: string;
    confirmed?: boolean;
    first_name?: string;
    last_name?: string;
    name: string;
    avatar: string | null;
    full_name?: {default: string};
    fullName?: {[key: string]: string};
    skills?: string[];
    bio?: {default: string};
    email?: string;
};

type NavItem = {
    id: string;
    textKey: string;
};

type Subscription = {
    id: string;
    name: string;
};

export type AppState = {
    theme: string;
    language: string;
    isAuthenticated: boolean;
    authToken: string | null;
    user: User | null;
    isLoading: boolean;
    navMenu: NavItem[];
    isSidebarOpen: boolean;
    isSidebarCollapsed: boolean;
    isProfileMenuOpen: boolean;
    activeSubscription?: Subscription | null;
};

type Action =
    | { type: "UPDATE_STATE"; payload: Partial<AppState> }
    | { type: "SET_STATE"; payload: { key: keyof AppState; value: unknown } };

type Notifier = {
    show: (
        message: string,
        type?: "success" | "error" | "info" | "warning",
        duration?: number
    ) => void;
};

type AppContextType = {
    state: AppState;
    dispatch: React.Dispatch<Action>;
    apiClient: ReturnType<typeof createApiClient>;
    t: (key: string, params?: Record<string, string | number>) => string;
    notifier: Notifier;
    logout: () => Promise<void>;
    changeLanguage: (event: React.ChangeEvent<HTMLSelectElement>) => void;
    toggleTheme: () => void;
};

const AppContext = createContext<AppContextType | null>(null);

const appReducer = (state: AppState, action: Action): AppState => {
    switch (action.type) {
        case "UPDATE_STATE":
            return { ...state, ...action.payload };
        case "SET_STATE":
            return { ...state, [action.payload.key]: action.payload.value };
        default:
            return state;
    }
};

export const AppProvider = ({ children }: { children: ReactNode }) => {
    const router = useRouter();

    const initialState: AppState = {
        theme: "dark",
        language: "fa",
        isAuthenticated: true,
        authToken: "",
        user: null,
        isLoading: true,
        navMenu: [
            { id: "dashboard", textKey: "dashboard" },
            { id: "reporting", textKey: "reporting" },
            { id: "billing", textKey: "billing" },
        ],
        isSidebarOpen: true,
        isSidebarCollapsed: false,
        isProfileMenuOpen: false,
        activeSubscription: undefined,
    };

    const [state, dispatch] = useReducer(appReducer, initialState);

    const t: Translator = useCallback(
        (key: string, params: Record<string, string | number> = {}) => {
            const lang = state.language || "fa";
            let text = translations[lang]?.[key] || key;
            Object.entries(params).forEach(([k, v]) => {
                text = text.replace(new RegExp(`{${k}}`, "g"), String(v));
            });
            return text;
        },
        [state.language]
    );

    const notifier: Notifier = useMemo(
        () => ({
            show: (message, type = "success", duration = 4000) => {
                const container = document.getElementById("notifier-container");
                if (!container) return;

                const toast = document.createElement("div");
                const bgColor =
                    type === "success"
                        ? "bg-green-500"
                        : type === "error"
                            ? "bg-red-500"
                            : "bg-yellow-500";
                toast.className = `toast-notification animate-fade-in ${type} ${bgColor} text-white p-3 rounded-lg shadow-lg`;
                toast.textContent = t(message);
                container.appendChild(toast);
                setTimeout(() => {
                    toast.style.animation = "fadeOut 0.5s forwards";
                    setTimeout(() => toast.remove(), 500);
                }, duration);
            },
        }),
        [t]
    );

    const apiClient = useMemo(() => createApiClient(notifier, t), [notifier, t]);

    const logout = useCallback(async () => {
        localStorage.removeItem("authToken");
        dispatch({
            type: "UPDATE_STATE",
            payload: {
                isAuthenticated: false,
                authToken: null,
                user: null,
                isLoading: false,
                isProfileMenuOpen: false,
            },
        });
        router.replace("/login");
    }, [router]);

    const changeLanguage = useCallback(
        (event: React.ChangeEvent<HTMLSelectElement>) => {
            const newLang = event.target.value;
            localStorage.setItem("language", newLang);
            dispatch({ type: "SET_STATE", payload: { key: "language", value: newLang } });
        },
        []
    );

    const toggleTheme = useCallback(() => {
        const newTheme = state.theme === "dark" ? "light" : "dark";
        localStorage.setItem("theme", newTheme);
        dispatch({ type: "SET_STATE", payload: { key: "theme", value: newTheme } });
    }, [state.theme]);

    useEffect(() => {
        dispatch({
            type: "UPDATE_STATE",
            payload: {
                theme: localStorage.getItem("theme") || "light",
                language: localStorage.getItem("language") || "fa",
                authToken: localStorage.getItem("authToken"),
                isSidebarOpen: window.innerWidth >= 768,
            },
        });
    }, []);

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", state.theme);
        const currentLang = state.language || "fa";
        document.documentElement.dir = translations[currentLang]?.dir;
        document.documentElement.lang = currentLang;
    }, [state.theme, state.language]);

    useEffect(() => {
        const tokenFromStorage = localStorage.getItem("authToken");
        dispatch({
            type: "SET_STATE",
            payload: { key: "authToken", value: tokenFromStorage },
        });
    }, []);

    useEffect(() => {
        const token = state.authToken;
        if (token === undefined) return;
        if (token === null) {
            dispatch({ type: "SET_STATE", payload: { key: "isLoading", value: false } });
            return;
        }

        const fetchInitialData = async () => {
            try {
                // const userProfile = await apiClient.getProfile() as User;
                // const userProfile = {
                //     first_name:"iman",
                //     last_name:"khan"
                // }
                dispatch({
                    type: "UPDATE_STATE",
                    payload: {
                        isAuthenticated: true,
                        // user: {
                        //     ...userProfile,
                        //     name: `${userProfile.first_name || ""} ${userProfile.last_name || ""}`.trim(),
                        //     avatar_url: `https://placehold.co/100x100/6366f1/ffffff?text=${(userProfile.first_name || "U")[0].toUpperCase()}`,
                        // },
                        isLoading: false,
                    },
                });
            } catch (e) {
                console.error("Authentication failed. Logging out.", e);
                logout();
            }
        };

        fetchInitialData();
    }, [state.authToken, apiClient, logout]);

    const value: AppContextType = {
        state,
        dispatch,
        apiClient,
        t,
        notifier,
        logout,
        changeLanguage,
        toggleTheme,
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = (): AppContextType => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error("useAppContext must be used within an AppProvider");
    }
    return context;
};
