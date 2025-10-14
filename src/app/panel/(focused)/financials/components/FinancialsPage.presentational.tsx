// src/app/panel/financials/FinancialsPage.presentational.tsx (New Component)

/**
 * @file Financial Management Page - Presentational
 * @description Renders the UI for the financials dashboard.
 * @version 4.0.0
 */
"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import Icon from '@/components/atoms/Icon';
import SectionCard from '../../../../../components/organisms/cards/SectionCard';
import UserAvatar from '@/components/atoms/UserAvatar';
import Button from '@/components/atoms/Button';
import StatCard from '../../../../../components/organisms/cards/StatCard';
import StatusBadge from '@/components/molecules/StatusBadge';
import { Expense, FinancialStats } from '@/types/financials';
import {useTranslator} from "@/lib/useTranslator"; // Assuming types are defined

// --- Component Prop Types ---
interface FinancialsPageProps {
    stats: FinancialStats;
    expenses: Expense[];
    onNewExpense: () => void;
    onApproveExpense: (id: string) => void;
    onRejectExpense: (id: string) => void;
}

const FinancialsPage = ({ stats, expenses, onNewExpense, onApproveExpense, onRejectExpense }: FinancialsPageProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language);

    return (
        <>
            <header className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-black">{t('sidebar.financials')}</h1>
                <Button variant="special" iconName="Plus" onClick={onNewExpense}>
                    {t('financials.newExpense')}
                </Button>
            </header>

            <motion.div
                className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
                initial="hidden"
                animate="visible"
                variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            >
                <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                    <StatCard title={t('financials.totalBudget')} value={stats.totalBudget} icon="Landmark" variant="primary" />
                </motion.div>
                <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                    <StatCard title={t('financials.totalSpent')} value={stats.totalSpent} icon="TrendingDown" variant="warning" />
                </motion.div>
                <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                    <StatCard title={t('financials.remaining')} value={stats.remaining} icon="Wallet" variant="success" />
                </motion.div>
            </motion.div>

            <SectionCard className="!p-4">
                <div className="list-header list-row">
                    <div className="col-span-6">{t('financials.table.description')}</div>
                    <div className="col-span-2 text-center">{t('financials.table.amount')}</div>
                    <div className="col-span-2 text-center">{t('financials.table.status')}</div>
                    <div className="col-span-2 text-end">{t('financials.table.actions')}</div>
                </div>
                <div className="mt-2">
                    <AnimatePresence>
                        {expenses.map(exp => (
                            <motion.div key={exp.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, x: -20 }} className="list-row">
                                <div className="col-span-6 flex items-center gap-3">
                                    <UserAvatar user={exp.submittedBy as any} size="sm" />
                                    <span className="font-bold text-foreground">{exp.description}</span>
                                </div>
                                <div className="col-span-2 font-mono text-center">{exp.amount.toLocaleString('fa-IR')}</div>
                                <div className="col-span-2 flex justify-center">
                                    <StatusBadge status={exp.status} domain="financials" />
                                </div>
                                <div className="col-span-2 flex gap-2 justify-end">
                                    {exp.status === 'PENDING' && (
                                        <>
                                            <Button size="icon" variant="ghost" className="text-success hover:bg-success/10" onClick={() => onApproveExpense(exp.id)}>
                                                <Icon name="Check" />
                                            </Button>
                                            <Button size="icon" variant="ghost" className="text-destructive hover:bg-destructive/10" onClick={() => onRejectExpense(exp.id)}>
                                                <Icon name="X" />
                                            </Button>
                                        </>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </SectionCard>
        </>
    );
};

export default FinancialsPage;