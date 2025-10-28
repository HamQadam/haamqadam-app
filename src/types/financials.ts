// src/types/financials.ts (New File)

import { UserSummary } from "@/types";

/**
 * @file Type definitions for the Financial Management feature.
 * @description These types should align with the backend DTOs.
 * @version 1.0.0
 */

/**
 * @enum ExpenseStatus
 * [cite_start]@description Represents the possible statuses of an expense, aligning with the backend model. [cite: 201]
 */
export type ExpenseStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

/**
 * @interface Expense
 * [cite_start]@description Defines the structure of a single expense record. [cite: 201]
 */
export interface Expense {
    id: string;
    description: string;
    amount: number;
    status: ExpenseStatus;
    submittedBy: UserSummary;
    createdAt: string; // ISO Date String
}

/**
 * @interface FinancialStats
 * @description Defines the shape for the summary statistics on the financials page.
 */
export interface FinancialStats {
    totalBudget: string;
    totalSpent: string;
    remaining: string;
}

export interface CreateExpensePayload {
    description: string;
    amount: number;
    contextId: string;
    contextType: string;
}

// A simple assumed type for budget responses
export interface Budget {
    id: string;
    amount: number;
    contextId: string;
}