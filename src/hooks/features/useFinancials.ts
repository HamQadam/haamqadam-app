/**
 * @file useFinancials Hook
 * @description Encapsulates all business logic for the Financials page, including
 * fetching expenses and stats, creating new expenses, and approving/rejecting them.
 * @version 2.0.0
 */

import { useState, useEffect, useCallback } from 'react';
import { useAppContext } from '@/context/AppContext';
import {CreateExpensePayload, Expense, FinancialStats} from '@/types/financials';
import { Call } from '@/lib/apiClient';
import {
    ApproveExpenseAPI,
    CreateExpenseAPI,
    GetBudgetsAPI,
    ListExpensesAPI,
    RejectExpenseAPI
} from "@/config/api/financial";
import {useNotifier} from "@/context/NotifierContext";
import {useTranslator} from "@/lib/useTranslator";


/**
 * A custom hook for managing financial data like expenses and budgets.
 */
export const useFinancials = () => {
    const { state: { activeContext, language } } = useAppContext();
    const t = useTranslator(language);
    const notifier = useNotifier();

    // --- STATE MANAGEMENT ---
    const [expenses, setExpenses] = useState<Expense[]>([]);
    const [stats, setStats] = useState<FinancialStats | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    // --- DATA FETCHING ---
    const fetchFinancials = useCallback(async () => {
        if (!activeContext.id) {
            setIsLoading(false);
            return;
        }
        setIsLoading(true);
        setError(null);
        try {
            const queryParams = { contextId: activeContext.id };

            // Fetch expenses and budgets in parallel
            const [expensesResponse, budgetsResponse] = await Promise.all([
                Call(ListExpensesAPI, { query: queryParams }),
                Call(GetBudgetsAPI, { query: queryParams })
            ]);

            const fetchedExpenses = expensesResponse.data || [];
            setExpenses(fetchedExpenses);

            // Calculate stats based on fetched data
            const totalSpent = fetchedExpenses.reduce((sum, exp) => exp.status === 'APPROVED' ? sum + exp.amount : sum, 0);
            const totalBudget = budgetsResponse.data?.[0]?.amount || 0; // Default to 0 if no budget is found

            setStats({
                totalBudget: totalBudget.toLocaleString('fa-IR'),
                totalSpent: totalSpent.toLocaleString('fa-IR'),
                remaining: (totalBudget - totalSpent).toLocaleString('fa-IR'),
            });

        } catch (err) {
            const errorMessage = (err as Error).message || t('errors.fetchFinancialsFailed');
            setError(errorMessage);
            notifier.show({message: errorMessage, type: 'error'});
        } finally {
            setIsLoading(false);
        }
    }, [activeContext.id, t, notifier]);

    useEffect(() => {
        fetchFinancials();
    }, [fetchFinancials]);

    // --- ACTIONS ---

    /**
     * Updates an expense's status and handles optimistic UI updates.
     * @param id - The ID of the expense to update.
     * @param status - The new status ('APPROVED' or 'REJECTED').
     */
    const updateExpenseStatus = async (id: string, status: 'APPROVED' | 'REJECTED') => {
        const originalExpenses = [...expenses];
        setExpenses(prev => prev.map(exp => exp.id === id ? { ...exp, status } : exp));

        try {
            const descriptor = status === 'APPROVED' ? ApproveExpenseAPI : RejectExpenseAPI;
            await Call(descriptor, { pathParams: { id } });
            notifier.show({message: t('financials.updateSuccess'), type: 'success'});
            // Re-fetch to get updated stats
            await fetchFinancials();
        } catch (err) {
            setExpenses(originalExpenses); // Revert on failure
            notifier.show({message: (err as Error).message || t('errors.updateFinancialsFailed'), type: 'error'});
        }
    };

    /**
     * Creates a new expense record.
     * @param data - The core details of the expense.
     * @returns True on success, false on failure.
     */
    const createExpense = async (data: Omit<Expense, 'id' | 'createdAt' | 'submittedBy' | 'status'>): Promise<boolean> => {
        if (!activeContext.id || !activeContext.type) {
            notifier.show({message: t('errors.invalidContext'), type: 'error'});
            return false;
        }
        try {
            const payload: CreateExpensePayload = {
                description: data.description,
                amount: data.amount,
                contextId: activeContext.id,
                contextType: activeContext.type,
            };
            await Call(CreateExpenseAPI, { body: payload });
            notifier.show({message: t('financials.createSuccess'), type: 'success'});
            await fetchFinancials(); // Refresh data after creation
            return true;
        } catch (err) {
            notifier.show({message: (err as Error).message || t('errors.createFinancialsFailed'), type: 'error'});
            return false;
        }
    };

    return {
        expenses,
        stats,
        isLoading,
        error,
        approveExpense: (id: string) => updateExpenseStatus(id, 'APPROVED'),
        rejectExpense: (id: string) => updateExpenseStatus(id, 'REJECTED'),
        createExpense,
        refresh: fetchFinancials,
    };
};