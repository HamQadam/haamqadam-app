"use client";

import { useState, useEffect, useCallback } from "react";
import {useAppContext} from "@/context/AppContext";
import {AppState} from "@/types";
import {ApiDescriptor, Call} from "@/lib/apiClient";

export function useListPageData<T = Record<string, unknown>>(
    fetchAction: ApiDescriptor,
    resourceName: keyof AppState | null,
    fetchParams: Record<string, unknown> = {}
) {
    const { dispatch } = useAppContext();
    const [data, setData] = useState<T[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const loadData = useCallback(async () => {
        setIsLoading(true);
        try {
            const result = ((await Call(fetchAction, {query: fetchParams})) as any).data;
            const dataArray = result && typeof result === "object" && !Array.isArray(result)
                ? Object.values(result)
                : result;

            setData((dataArray || []) as T[]);

            if (resourceName) {
                dispatch({
                    type: "SET_STATE",
                    payload: {
                        key: resourceName,
                        value: dataArray || [],
                    },
                });
            }
        } catch (error) {
            console.error(`Failed to load ${resourceName}`, error);
        } finally {
            setIsLoading(false);
        }
    }, [fetchAction, fetchParams, resourceName, dispatch]);

    useEffect(() => {
        loadData();
    }, [loadData]);

    return { data, isLoading, reload: loadData };
}
