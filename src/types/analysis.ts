// src/types/analysis.ts

import { IconName } from "@/components/atoms/Icon";
import { StatCardVariant } from "../components/organisms/cards/StatCard";

/**
 * @interface Stat
 * @description Defines the structure for a single statistic card.
 */
export interface Stat {
    key: string;
    title: string;
    value: string;
    icon: IconName;
    variant: StatCardVariant;
}

/**
 * @interface PerformanceDataPoint
 * @description Defines a single data point for the team performance bar chart.
 */
export interface PerformanceDataPoint {
    name: string;
    completed: number;
}

/**
 * @interface TasksByStatusDataPoint
 * @description Defines a single data point for the tasks by status pie chart.
 */
export interface TasksByStatusDataPoint {
    name: string;
    value: number;
}

/**
 * @interface AnalysisPageProps
 * @description Defines the props for the AnalysisPage component. This component
 * is purely presentational and receives all its data and state from a higher-level hook.
 */
export interface AnalysisPageProps {
    stats: Stat[];
    performanceData: PerformanceDataPoint[];
    tasksByStatusData: TasksByStatusDataPoint[];
    isLoading: boolean;
    error: string | null;
}



export interface ProjectAnalyticsDTO {
    projectId: string;
    totalTasks: number;
    completedTasks: number;
    progressPercentage: number;
    totalBudgetSpent: number;
    activeMembersCount: number;
}

export interface TeamPerformanceDTO {
    teamId: string;
    velocity: number;
    averageMoodScore: number;
    tasksCompletedThisMonth: number;
}