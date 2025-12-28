import useSWR from 'swr';
import apiClient from "@/lib/apiClient";
import {
    CreateExpenseAPI,
    ApproveExpenseAPI,
    RejectExpenseAPI,
    ListExpensesAPI,
    GetBudgetsAPI,
    CreateBudgetAPI,
    GetBudgetStatusAPI
} from "@/config/api/financial";
import { BudgetCreationRequest, Expense } from "@/types/financials";

const fetcher = (descriptor: any, params?: any) => apiClient.call(descriptor, params).then(res => res.data);

export const useFinancials = () => {
    const createExpense = async (data: Partial<Expense>) => {
        return await apiClient.call(CreateExpenseAPI, data);
    };

    const approveExpense = async (id: string) => {
        return await apiClient.call(ApproveExpenseAPI, { pathParams: { id } });
    };

    const rejectExpense = async (id: string) => {
        return await apiClient.call(RejectExpenseAPI, { pathParams: { id } });
    };

    const createBudget = async (data: BudgetCreationRequest) => {
        return await apiClient.call(CreateBudgetAPI, data);
    };

    return { actions: { createExpense, approveExpense, rejectExpense, createBudget } };
};

export const useExpenses = (status?: 'PENDING' | 'APPROVED' | 'REJECTED') => {
    const { data: expenses, error, isLoading, mutate } = useSWR(
        [`expenses`, status],
        () => fetcher(ListExpensesAPI, { queryParams: { status } })
    );

    return { expenses, isLoading, isError: error, mutate };
};

export const useBudgets = (contextId: string) => {
    const { data: budgets, error, isLoading, mutate } = useSWR(
        contextId ? [`budgets`, contextId] : null,
        () => fetcher(GetBudgetsAPI, { queryParams: { contextId } })
    );

    return { budgets, isLoading, isError: error, mutate };
};

export const useBudgetStatus = (budgetId: string) => {
    const { data: budget, error, isLoading, mutate } = useSWR(
        budgetId ? [`budget`, budgetId] : null,
        () => fetcher(GetBudgetStatusAPI, { pathParams: { budgetId } })
    );

    return { budget, isLoading, isError: error, mutate };
};