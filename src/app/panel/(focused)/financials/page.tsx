// src/app/panel/financials/page.tsx (Final Version with Real Hook)

/**
 * @file Financial Management Page - Container
 * @description Manages state and logic for the financials page using the useFinancials hook.
 * @version 5.0.0
 */
"use client";

import { useState } from 'react';
import FinancialsPage from './components/FinancialsPage.presentational';
import CreateExpenseModal from '../../../../components/organisms/modals/CreateExpenseModal';
import { useFinancials } from '@/hooks/features/useFinancials'; // <-- Import the hook
import { Expense } from '@/types/financials';
import LoadingComponent from '../../../../components/organisms/share/LoadingComponent';

const FinancialsPageContainer = () => {
    // --- All core logic is now in the hook! ---
    const {
        expenses,
        stats,
        isLoading,
        error,
        approveExpense,
        rejectExpense,
        createExpense,
        refresh
    } = useFinancials();

    // UI-specific state for the modal
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    const handleCreateExpense = async (newExpenseData: Omit<Expense, 'id' | 'createdAt' | 'submittedBy' | 'status'>) => {
        const success = await createExpense(newExpenseData);
        if (success) {
            setIsCreateModalOpen(false);
        }
    };

    if (error) {
        return <div>{error} <button onClick={refresh}>Try Again</button></div>;
    }

    if (isLoading || !stats) {
        return <LoadingComponent />;
    }

    return (
        <>
            <FinancialsPage
                stats={stats}
                expenses={expenses}
                onNewExpense={() => setIsCreateModalOpen(true)}
                onApproveExpense={approveExpense}
                onRejectExpense={rejectExpense}
            />
            <CreateExpenseModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                onCreate={handleCreateExpense}
            />
        </>
    );
};

export default FinancialsPageContainer;