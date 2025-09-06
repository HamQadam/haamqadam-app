// src/types/workLine.ts (New file or add to existing types)

/**
 * @file Type definitions for the Workflow Hub feature.
 */

/**
 * @interface WorkflowHubPageProps
 * @description Defines props for the pure WorkflowHubPage presentational component.
 */
export interface WorkLinePageProps {
    selectedDate: Date;
    onDateChange: (newDate: Date) => void;
}