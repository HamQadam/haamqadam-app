/**
 * @file useWorkflow Hook
 * @description A comprehensive hook to manage all aspects of workflow, including fetching,
 * creating, and managing items. It uses the declarative ApiDescriptor
 * pattern for making API calls.
 * @version 1.0.0
 */

import { useState } from 'react';
import { useAppContext } from '@/context/AppContext';
import {useNotifier} from "@/context/NotifierContext";
import {useTranslator} from "@/lib/useTranslator";
import {AppContextT} from "@/types";
import {TimelineItem} from "@/types/workflow";



/**
 * A custom hook for managing workflow data and actions.
 * @param {AppContextT} [context] - The Context of a specific workspace to operate on.
 */
export const useWorkflow = (context?: AppContextT) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language)
    const notifier = useNotifier();

    // --- STATE MANAGEMENT ---
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [timelines, setTimelines] = useState<TimelineItem[]>([]);
    // --- ACTIONS ---

    const test = () => {
        setIsLoading(false);
        setError(null);
        setTimelines([])
        notifier.show({message: t("some.things", {id: context.id})})
    }

    // Analyse
    // Design
    // Implementation
    // Operation
    // Promotion


    return {
        // State
        isLoading,
        error,
        // Actions
        test,
        timelines,
    };
};