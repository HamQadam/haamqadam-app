// src/hooks/features/useFinancials.ts (New File)

/**
 * @file useFinancials Hook
 * @description Encapsulates all business logic for the Financials page, including
 * fetching expenses and stats, creating new expenses, and approving/rejecting them.
 * @version 1.0.0
 */

import { useState, useEffect, useCallback } from 'react';
import { useAppContext } from '@/context/AppContext';
import { Expense, FinancialStats } from '@/types/financials';

// This interface should align with the CreateExpenseRequest DTO in FinancialDtos.kt
interface CreateExpensePayload {
    description: string;
    amount: number;
    // contextId and contextType might be needed depending on the backend logic
}

export const useFinancials = () => {
    const { t, apiClient, state: {activeContext}, notifier } = useAppContext();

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
            // Fetch expenses and stats in parallel for better performance
            const [expensesResponse, budgetsResponse] = await Promise.all([
                apiClient.listExpenses({ contextId: activeContext.id }),
                apiClient.getBudgets({ contextId: activeContext.id }) // Assuming this endpoint gives us budget info
            ]);

            const fetchedExpenses = expensesResponse.data as Expense[];
            setExpenses(fetchedExpenses);

            // Calculate stats based on fetched data (or use data from a dedicated stats endpoint)
            // This is a simplified calculation logic
            const totalSpent = fetchedExpenses.reduce((sum, exp) => exp.status === 'APPROVED' ? sum + exp.amount : sum, 0);
            const totalBudget = budgetsResponse.data?.[0]?.amount || 20000000; // Mock budget
            setStats({
                totalBudget: totalBudget.toLocaleString('fa-IR'),
                totalSpent: totalSpent.toLocaleString('fa-IR'),
                remaining: (totalBudget - totalSpent).toLocaleString('fa-IR'),
            });

        } catch (err) {
            setError(t('errors.fetchFinancialsFailed'));
            notifier.show(t('errors.fetchFinancialsFailed'), 'error');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, [apiClient, activeContext.id, t, notifier]);

    useEffect(() => {
        fetchFinancials();
    }, [fetchFinancials]);

    // --- ACTIONS ---
    const updateExpenseStatus = async (id: string, status: 'APPROVED' | 'REJECTED') => {
        // Optimistic update
        const originalExpenses = expenses;
        setExpenses(prev => prev.map(exp => exp.id === id ? { ...exp, status } : exp));

        try {
            if (status === 'APPROVED') {
                await apiClient.approveExpense(id);
            } else {
                // Assuming an `rejectExpense` method exists in apiClient
                await apiClient.rejectExpense(id);
            }
            notifier.show(t('financials.updateSuccess'), 'success');
        } catch (err) {
            console.log(err)
            setExpenses(originalExpenses); // Revert on failure
            notifier.show(t('errors.updateFinancialsFailed'), 'error');
        }
    };

    const createExpense = async (data: Omit<Expense, 'id' | 'createdAt' | 'submittedBy' | 'status'>) => {
        try {
            const payload: CreateExpensePayload = { description: data.description, amount: data.amount };
            await apiClient.createExpense(payload);
            notifier.show(t('financials.createSuccess'), 'success');
            fetchFinancials(); // Refresh data after creation
            return true; // Indicate success
        } catch (err) {
            console.log(err)
            notifier.show(t('errors.createFinancialsFailed'), 'error');
            return false; // Indicate failure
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