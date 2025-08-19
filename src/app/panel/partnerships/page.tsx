/**
 * @file Partnerships Management Page.
 * A dashboard for viewing and managing formal business partnerships and ventures.
 * @version 1.0.0
 */

"use client";

import { useAppContext } from "@/context/AppContext";
import Icon from '@/components/atoms/Icon';
import SectionCard from '@/components/organisms/SectionCard';

// Mock data
const mockPartnerships = [
    { id: 'p1', name: 'مشارکت استراتژیک با شرکت آلفا', status: 'ACTIVE', type: 'STRATEGIC_ALLIANCE' },
    { id: 'p2', name: 'سرمایه‌گذاری مشترک برای محصول جدید', status: 'PENDING', type: 'JOINT_VENTURE' },
];

const PartnershipsPage = () => {
    const { t } = useAppContext();

    const getStatusBadge = (status: string) => {
        const styles = {
            PENDING: 'bg-yellow-500/10 text-yellow-400',
            ACTIVE: 'bg-green-500/10 text-green-400',
            DISSOLVED: 'bg-gray-500/10 text-gray-400',
        };
        return <span className={`px-3 py-1 text-xs font-semibold rounded-full ${styles[status as keyof typeof styles]}`}>{status}</span>;
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-black">{t('sidebar.partnerships')}</h1>
                <button className="special-button flex items-center gap-2">
                    <Icon name="Plus" className="w-5 h-5" />
                    ایجاد مشارکت جدید
                </button>
            </div>

            <SectionCard>
                <h2 className="text-2xl font-bold mb-6">لیست مشارکت‌ها</h2>
                <div className="space-y-4">
                    {mockPartnerships.map(p => (
                        <div key={p.id} className="bg-bg-tertiary p-4 rounded-xl flex justify-between items-center">
                            <div>
                                <p className="font-bold">{p.name}</p>
                                <p className="text-sm text-text-secondary">{p.type}</p>
                            </div>
                            <div className="flex items-center gap-4">
                                {getStatusBadge(p.status)}
                                <button className="p-2 rounded-md hover:bg-bg-secondary">
                                    <Icon name="MessageSquareMore" className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </SectionCard>
        </div>
    );
};

export default PartnershipsPage;