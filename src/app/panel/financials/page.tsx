/**
 * @file Financial Management Page.
 * @description An interactive dashboard for submitting, viewing, and managing expenses.
 * @version 3.0.0
 */
"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import Icon from '@/components/atoms/Icon';
import SectionCard from '@/components/organisms/SectionCard';
import CreateExpenseModal from '@/components/organisms/CreateExpenseModal';
import UserAvatar from '@/components/atoms/UserAvatar';
import Button from '@/components/atoms/Button/Button';

interface Expense {
    id: string;
    description: string;
    amount: number;
    status: 'PENDING' | 'APPROVED' | 'REJECTED';
    submittedBy: { fullName: { fa: string } };
    createdAt: string;
}

const StatCard = ({ title, value, icon, variant }: { title: string, value: string, icon: React.ComponentProps<typeof Icon>['name'], variant: string }) => (
    <SectionCard className="!p-6">
        <div className="flex items-center justify-between text-muted-foreground font-semibold">
            <span>{title}</span>
            <Icon name={icon} className={variant} />
        </div>
        <p className="text-4xl font-bold text-foreground mt-2">{value}</p>
    </SectionCard>
);

const FinancialsPage = () => {
    const { t } = useAppContext();
    const [expenses, setExpenses] = useState<Expense[]>([
        {id: '1', description: 'خرید سرور تست', amount: 2500000, status: 'APPROVED', submittedBy: { fullName: { fa: 'علی محمدی' } }, createdAt: new Date().toISOString()},
        {id: '2', description: 'لایسنس نرم‌افزار طراحی', amount: 1200000, status: 'PENDING', submittedBy: { fullName: { fa: 'سارا رضایی' } }, createdAt: new Date().toISOString()},
    ]);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    const getStatusBadge = (status: Expense['status']) => {
        const styles = { PENDING: 'role-tag-warning', APPROVED: 'role-tag-success', REJECTED: 'role-tag-destructive' };
        return <div className={`role-tag ${styles[status]}`}>{t(`financials.status.${status.toLowerCase()}`)}</div>;
    };

    const handleExpenseAction = (id: string, newStatus: Expense['status']) => {
        setExpenses(expenses.map(exp => exp.id === id ? { ...exp, status: newStatus } : exp));
    };

    const handleCreateExpense = (newExpense: Expense) => {
        setExpenses(prev => [newExpense, ...prev]);
    };


    return (
        <>
            <header className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-black">{t('sidebar.financials')}</h1>
                <Button variant="special" iconName="Plus" onClick={() => setIsCreateModalOpen(true)}>
                    {t('financials.newExpense')}
                </Button>
            </header>

            <motion.div
                className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { staggerChildren: 0.1 } }}
            >
                <motion.div variants={{hidden: {opacity: 0, y:20}, visible: {opacity:1, y:0}}}>
                    <StatCard title={t('financials.totalBudget')} value="۲۰,۰۰۰,۰۰۰" icon="Landmark" variant="text-primary" />
                </motion.div>
                <motion.div variants={{hidden: {opacity: 0, y:20}, visible: {opacity:1, y:0}}}>
                    <StatCard title={t('financials.totalSpent')} value="۳,۸۵۰,۰۰۰" icon="TrendingDown" variant="text-warning" />
                </motion.div>
                <motion.div variants={{hidden: {opacity: 0, y:20}, visible: {opacity:1, y:0}}}>
                    <StatCard title={t('financials.remaining')} value="۱۶,۱۵۰,۰۰۰" icon="Wallet" variant="text-success" />
                </motion.div>
            </motion.div>

            <SectionCard className="!p-2">
                <div className="list-header list-row">
                    <div className="col-span-6">{t('financials.table.description')}</div>
                    <div className="col-span-2 text-center">{t('financials.table.amount')}</div>
                    <div className="col-span-2 text-center">{t('financials.table.status')}</div>
                    <div className="col-span-2 text-end">{t('financials.table.actions')}</div>
                </div>
                <motion.div layout className="mt-2">
                    <AnimatePresence>
                        {expenses.map(exp => (
                            <motion.div key={exp.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, x: -20 }} className="list-row hover:bg-muted">
                                <div className="col-span-6 flex items-center gap-3">
                                    <UserAvatar user={exp.submittedBy as any} size="sm" />
                                    <span className="font-bold text-foreground">{exp.description}</span>
                                </div>
                                <div className="col-span-2 font-mono text-center">{exp.amount.toLocaleString('fa-IR')}</div>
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
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </SectionCard>

            <CreateExpenseModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onCreate={() => {}} />
        </>
    );
};

export default FinancialsPage;