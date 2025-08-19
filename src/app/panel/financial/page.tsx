/**
 * @file Financial Management Page.
 * Allows users to submit and view expenses, and managers to approve them.
 * @version 1.0.0
 */

"use client";

import { useEffect, useState } from 'react';
import { useAppContext } from "@/context/AppContext";
import Icon from '@/components/atoms/Icon';
import LoadingComponent from '@/components/organisms/LoadingComponent';
import SectionCard from '@/components/organisms/SectionCard';

// Placeholder type for Expense
interface Expense {
    id: string;
    description: string;
    amount: number;
    status: 'PENDING' | 'APPROVED' | 'REJECTED';
    submittedBy: { fullName: { fa: string } };
    createdAt: string;
}

const FinancialsPage = () => {
    const { t, apiClient, state } = useAppContext();
    const [expenses, setExpenses] = useState<Expense[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchExpenses = async () => {
            if (!state.activeContext.id) {
                setIsLoading(false);
                return;
            }
            try {
                setIsLoading(true);
                // const fetchedExpenses = await apiClient.listExpenses({
                //     contextType: state.activeContext.type,
                //     contextId: state.activeContext.id,
                // }) as Expense[];
                // setExpenses(fetchedExpenses);

                // Using mock data for now
                setExpenses([
                    {id: '1', description: 'خرید سرور تست', amount: 2500000, status: 'APPROVED', submittedBy: { fullName: { fa: 'علی محمدی' } }, createdAt: new Date().toISOString()},
                    {id: '2', description: 'لایسنس نرم‌افزار طراحی', amount: 1200000, status: 'PENDING', submittedBy: { fullName: { fa: 'سارا رضایی' } }, createdAt: new Date().toISOString()},
                ]);

            } catch (error) {
                console.error("Failed to fetch expenses:", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchExpenses();
    }, [state.activeContext, apiClient]);

    if (isLoading) {
        return <LoadingComponent />;
    }

    const getStatusBadge = (status: Expense['status']) => {
        const styles = {
            PENDING: 'bg-yellow-500/10 text-yellow-400',
            APPROVED: 'bg-green-500/10 text-green-400',
            REJECTED: 'bg-red-500/10 text-red-400',
        };
        return <span className={`px-3 py-1 text-xs font-semibold rounded-full ${styles[status]}`}>{status}</span>;
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-black">{t('sidebar.financials')}</h1>
                <button className="special-button flex items-center gap-2">
                    <Icon name="Plus" className="w-5 h-5" />
                    ثبت هزینه جدید
                </button>
            </div>

            <SectionCard>
                <h2 className="text-2xl font-bold mb-6">داشبورد هزینه‌ها</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="border-b border-border-color text-sm text-text-secondary">
                        <tr>
                            <th className="p-4">شرح هزینه</th>
                            <th className="p-4">ثبت کننده</th>
                            <th className="p-4 text-center">مبلغ (تومان)</th>
                            <th className="p-4 text-center">وضعیت</th>
                            <th className="p-4 text-right">اقدامات</th>
                        </tr>
                        </thead>
                        <tbody>
                        {expenses.map(exp => (
                            <tr key={exp.id} className="border-b border-border-color hover:bg-bg-tertiary/50 transition-colors">
                                <td className="p-4 font-bold">{exp.description}</td>
                                <td className="p-4 text-text-secondary">{exp.submittedBy.fullName.fa}</td>
                                <td className="p-4 text-center font-mono">{exp.amount.toLocaleString('fa-IR')}</td>
                                <td className="p-4 text-center">{getStatusBadge(exp.status)}</td>
                                <td className="p-4 text-right">
                                    {exp.status === 'PENDING' && (
                                        <div className="flex gap-2 justify-end">
                                            <button className="p-2 rounded-md bg-green-500/20 text-green-400 hover:bg-green-500/30">
                                                <Icon name="Check" className="w-5 h-5" />
                                            </button>
                                            <button className="p-2 rounded-md bg-red-500/20 text-red-400 hover:bg-red-500/30">
                                                <Icon name="X" className="w-5 h-5" />
                                            </button>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </SectionCard>
        </div>
    );
};

export default FinancialsPage;