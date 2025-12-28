// --- Financial Subsystem ---

import {ApiDescriptor, ApiResponse} from "@/lib/apiClient";
import {Budget, BudgetCreationRequest, BudgetResponseDTO, Expense} from "@/types/financials";

/**
 * @description Submits a new expense for approval.
 */
export const CreateExpenseAPI: ApiDescriptor<Partial<Expense>, ApiResponse<Expense>> = {
    service: 'CORE',
    path: '/financials/expenses',
    method: 'POST',
};

/**
 * @description Approves an expense.
 */
export const ApproveExpenseAPI: ApiDescriptor<{ id: string }, ApiResponse<void>> = {
    service: 'CORE',
    path: '/financials/expenses/:id/approve',
    method: 'PATCH',
};

/**
 * @description Fetches a list of expenses.
 */
export const ListExpensesAPI: ApiDescriptor<{ status?: 'PENDING' | 'APPROVED' | 'REJECTED' }, ApiResponse<Expense[]>> = {
    service: 'CORE',
    path: '/financials/expenses',
    method: 'GET',
    useQuery: true,
};


export const GetBudgetsAPI: ApiDescriptor<{ contextId: string }, ApiResponse<Budget[]>> = {
    service: 'CORE',
    path: '/financials/budgets',
    method: 'GET',
    useQuery: true,
};


// Assuming a new endpoint for rejecting expenses
export const RejectExpenseAPI: ApiDescriptor<{ id: string }, ApiResponse<void>> = {
    service: 'CORE',
    path: '/financials/expenses/:id/reject',
    method: 'PATCH',
};


// [NEW] Create Budget
export const CreateBudgetAPI: ApiDescriptor<BudgetCreationRequest, ApiResponse<BudgetResponseDTO>> = {
    service: 'CORE',
    path: '/financials/budgets',
    method: 'POST',
};

// [NEW] Get Budget Status
export const GetBudgetStatusAPI: ApiDescriptor<{ budgetId: string }, ApiResponse<BudgetResponseDTO>> = {
    service: 'CORE',
    path: '/financials/budgets/:budgetId',
    method: 'GET',
};