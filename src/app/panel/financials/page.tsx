/**
 * @file Financial Management Page.
 * @description An interactive dashboard for submitting, viewing, and managing expenses.
 * @version 2.0.0
 */
"use client";

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import Icon from '@/components/atoms/Icon';
import LoadingComponent from '@/components/organisms/LoadingComponent';
import SectionCard from '@/components/organisms/SectionCard';
import CreateExpenseModal from '@/components/organisms/CreateExpenseModal';
import UserAvatar from '@/components/atoms/UserAvatar';
import './financials.css';

interface Expense {
    id: string;
    description: string;
    amount: number;
    status: 'PENDING' | 'APPROVED' | 'REJECTED';
    submittedBy: { fullName: { fa: string } };
    createdAt: string;
}

const StatCard = ({ title, value, icon, variant }: { title: string, value: string, icon: React.ComponentProps<typeof Icon>['name'], variant: string }) => (
    <div className="stat-card">
        <div className="stat-card-header">
            <span>{title}</span>
            <Icon name={icon} className={variant} />
        </div>
        <p className="stat-card-value">{value}</p>
    </div>
);


const FinancialsPage = () => {
    const { t } = useAppContext();
    const [expenses, setExpenses] = useState<Expense[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    useEffect(() => {
        // Mock data
        setExpenses([
            {id: '1', description: 'خرید سرور تست', amount: 2500000, status: 'APPROVED', submittedBy: { fullName: { fa: 'علی محمدی' } }, createdAt: new Date().toISOString()},
            {id: '2', description: 'لایسنس نرم‌افزار طراحی', amount: 1200000, status: 'PENDING', submittedBy: { fullName: { fa: 'سارا رضایی' } }, createdAt: new Date().toISOString()},
            {id: '3', description: 'هزینه رفت و آمد', amount: 150000, status: 'REJECTED', submittedBy: { fullName: { fa: 'شما' } }, createdAt: new Date().toISOString()},
        ]);
        setIsLoading(false);
    }, []);

    const handleExpenseAction = (id: string, newStatus: Expense['status']) => {
        setExpenses(expenses.map(exp => exp.id === id ? { ...exp, status: newStatus } : exp));
    };

    const handleCreateExpense = (newExpense: Expense) => {
        setExpenses(prev => [newExpense, ...prev]);
    };

    const getStatusBadge = (status: Expense['status']) => {
        const styles = { PENDING: 'role-tag-warning', APPROVED: 'role-tag-success', REJECTED: 'role-tag-destructive' };
        return <div className={`role-tag ${styles[status]}`}>{status}</div>;
    };

    if (isLoading) return <LoadingComponent />;

    return (
        <>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-black">{t('sidebar.financials')}</h1>
                <button onClick={() => setIsCreateModalOpen(true)} className="btn-special flex items-center gap-2">
                    <Icon name="Plus" className="w-5 h-5" />
                    ثبت هزینه جدید
                </button>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <StatCard title="بودجه کل" value="۲۰,۰۰۰,۰۰۰" icon="Landmark" variant="text-primary" />
                <StatCard title="هزینه‌کرد" value="۳,۸۵۰,۰۰۰" icon="TrendingDown" variant="text-warning" />
                <StatCard title="باقیمانده" value="۱۶,۱۵۰,۰۰۰" icon="Wallet" variant="text-success" />
            </div>

            <SectionCard>
                <h2 className="text-2xl font-bold mb-4">لیست تراکنش‌ها</h2>
                <div className="space-y-2">
                    {expenses.map(exp => (
                        <div key={exp.id} className="expense-list-row">
                            <div className="col-span-1"><UserAvatar user={exp.submittedBy as any} size="sm" /></div>
                            <div className="col-span-5 font-bold text-foreground">{exp.description}</div>
                            <div className="col-span-2 font-mono text-end">{exp.amount.toLocaleString('fa-IR')}</div>
                            <div className="col-span-2 flex justify-center">{getStatusBadge(exp.status)}</div>
                            <div className="col-span-2 flex gap-2 justify-end">
                                {exp.status === 'PENDING' && (
                                    <>
                                        <button onClick={() => handleExpenseAction(exp.id, 'APPROVED')} className="btn-secondary !p-2 !bg-success/10 !text-success hover:!bg-success/20">
                                            <Icon name="Check" className="w-5 h-5" />
                                        </button>
                                        <button onClick={() => handleExpenseAction(exp.id, 'REJECTED')} className="btn-secondary !p-2 !bg-destructive/10 !text-destructive hover:!bg-destructive/20">
                                            <Icon name="X" className="w-5 h-5" />
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </SectionCard>

            <CreateExpenseModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onCreate={handleCreateExpense} />
        </>
    );
};

export default FinancialsPage;