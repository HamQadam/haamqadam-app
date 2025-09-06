// src/app/panel/financials/page.tsx (The Final Container)

/**
 * @file Financial Management Page - Container
 * @description Manages state and logic for the financials page.
 * @version 4.0.0
 */
"use client";

import { useState } from 'react';
import FinancialsPage from './FinancialsPage.presentational';
import CreateExpenseModal from '@/components/organisms/CreateExpenseModal';
import { Expense, FinancialStats } from '@/types/financials'; // Assuming types are defined

// MOCK DATA
const MOCK_EXPENSES: Expense[] = [
    {id: '1', description: 'خرید سرور تست', amount: 2500000, status: 'APPROVED', submittedBy: {
            fullName: {fa: 'علی محمدی'},
            id: '',
            profilePictureUrl: ''
        }, createdAt: new Date().toISOString()},
    {id: '2', description: 'لایسنس نرم‌افزار طراحی', amount: 1200000, status: 'PENDING', submittedBy: {
            fullName: {fa: 'سارا رضایی'},
            id: '',
            profilePictureUrl: ''
        }, createdAt: new Date().toISOString()},
    {id: '3', description: 'هزینه تبلیغات گوگل', amount: 150000, status: 'PENDING', submittedBy: {
            fullName: {fa: 'علی محمدی'},
            id: '',
            profilePictureUrl: ''
        }, createdAt: new Date().toISOString()},
];

const MOCK_STATS: FinancialStats = {
    totalBudget: "۲۰,۰۰۰,۰۰۰",
    totalSpent: "۳,۸۵۰,۰۰۰",
    remaining: "۱۶,۱۵۰,۰۰۰",
};

const FinancialsPageContainer = () => {
    // --- STATE MANAGEMENT ---
    const [expenses, setExpenses] = useState<Expense[]>(MOCK_EXPENSES);
    const [stats, setStats] = useState<FinancialStats>(MOCK_STATS);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    // --- EVENT HANDLERS ---
    const handleApproveExpense = (id: string) => {
        setExpenses(prev => prev.map(exp => exp.id === id ? { ...exp, status: 'APPROVED' } : exp));
    };

    const handleRejectExpense = (id: string) => {
        setExpenses(prev => prev.map(exp => exp.id === id ? { ...exp, status: 'REJECTED' } : exp));
    };

    const handleCreateExpense = (newExpenseData: Omit<Expense, 'id' | 'createdAt' | 'submittedBy'>) => {
        const newExpense: Expense = {
            id: `exp-${Date.now()}`,
            ...newExpenseData,
            createdAt: new Date().toISOString(),
            submittedBy: {
                fullName: {fa: "شما"},
                id: '',
                profilePictureUrl: ''
            } // Should come from user context
        };
        setExpenses(prev => [newExpense, ...prev]);
        setIsCreateModalOpen(false);
    };

    return (
        <>
            <FinancialsPage
                stats={stats}
                expenses={expenses}
                onNewExpense={() => setIsCreateModalOpen(true)}
                onApproveExpense={handleApproveExpense}
                onRejectExpense={handleRejectExpense}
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