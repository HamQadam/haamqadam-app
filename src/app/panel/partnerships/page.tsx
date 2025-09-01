/**
 * @file app/panel/partnerships/page.tsx
 * @version 1.0.0
 * @description Page for managing formal partnerships and ventures.
 * It fetches and displays a list of partnerships, allowing users to view
 * details and act on pending proposals, fully integrated with i18n and themes.
 * Aligns with the Partnership Subsystem defined in the project blueprint [cite: 555-565].
 */

"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '@/context/AppContext';
import { Partnership, PartnershipStatus } from '@/types';
import Icon from '@/components/atoms/Icon';
import SectionCard from '@/components/organisms/SectionCard';
import UserAvatar from '@/components/atoms/UserAvatar';
import LoadingComponent from '@/components/organisms/LoadingComponent';
import CreatePartnershipModal from "@/components/organisms/CreatePartnershipModal";

// Mock data to simulate API response, replace with actual API call
const getMockPartnerships = (): Partnership[] => [
    {
        id: 'p1', ventureName: { fa: 'پروژه فینیکس', en: 'Project Phoenix', ar: 'مشروع فينيكس' },
        status: 'PENDING',
        partners: [{ id: 'u2', entityType: 'USER', name: { fa: 'آریا ستوده', en: 'Arya SOTOODEH', ar: 'آريا ستوده' }, avatarUrl: '/path/to/avatar2.png' }],
        equitySplit: [{ partnerId: 'u1', share: 0.6 }, { partnerId: 'u2', share: 0.4 }],
        createdAt: new Date().toISOString(),
        isInitiator: false, // The other party sent this proposal
    },
    {
        id: 'p2', ventureName: { fa: 'پلتفرم آلفا', en: 'Alpha Platform', ar: 'منصة ألفا' },
        status: 'ACTIVE',
        partners: [{ id: 't1', entityType: 'TEAM', name: { fa: 'تیم نوآوران', en: 'Innovators Team', ar: 'فريق المبتكرين' }, avatarUrl: null }],
        equitySplit: [{ partnerId: 'u1', share: 0.5 }, { partnerId: 't1', share: 0.5 }],
        createdAt: new Date().toISOString(),
        isInitiator: true,
    },
];


const PartnershipCard = ({ partnership }: { partnership: Partnership }) => {
    const { t, state } = useAppContext();
    const currentLang = state.language;

    const getStatusChipClass = (status: PartnershipStatus) => {
        switch (status) {
            case 'ACTIVE': return 'bg-success/20 text-success';
            case 'PENDING': return 'bg-warning/20 text-warning animate-pulse';
            case 'COMPLETED': return 'bg-blue-500/20 text-blue-500';
            case 'REJECTED': return 'bg-destructive/20 text-destructive';
            default: return 'bg-muted text-muted-foreground';
        }
    };

    const partner = partnership.partners?.[0]; // Assuming one partner for simplicity in this card view

    return (
        <SectionCard>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                // className="bg-card border border-border rounded-xl p-4 flex flex-col gap-4"
            >
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="font-bold text-lg text-foreground">{partnership.ventureName?.[currentLang]}</h3>
                        <p className="text-sm text-muted-foreground">{new Date(partnership.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className={`px-3 py-1 text-xs font-bold rounded-full ${getStatusChipClass(partnership.status)}`}>
                        {t(`partnerships.statusValues.${partnership.status}`)}
                    </div>
                </div>

                <div className="border-t border-border pt-4">
                    <div className="text-sm font-semibold text-muted-foreground mb-2">{t('partnerships.partner')}</div>
                    <div className="flex items-center gap-3">
                        <UserAvatar user={{fullName: (partner?.name[currentLang] ?? ''), profilePictureUrl: partner?.avatarUrl} as any} size="md" />
                        <span className="font-medium text-card-foreground">{partner?.name[currentLang]}</span>
                    </div>
                </div>

                <div className="flex items-center justify-between text-sm mt-2">
                    {partnership.status === 'PENDING' && !partnership.isInitiator ? (
                        <div className="flex gap-2 w-full">
                            <button className="btn-secondary gap-2 justify-center items-center bg-success flex-1"><Icon name="Check" className="" />{t('partnerships.accept')}</button>
                            <button className="btn-secondary gap-2 justify-center items-center bg-destructive flex-1"><Icon name="X" className="" />{t('partnerships.reject')}</button>
                        </div>
                    ) : (
                        <button className="btn-secondary w-full gap-2 justify-center items-center flex"><Icon name="Eye" className="" />{t('partnerships.viewDetails')}</button>
                    )}
                </div>
            </motion.div>
        </SectionCard>
    );
};

const PartnershipsPage = () => {
    const { t, apiClient } = useAppContext();
    const [partnerships, setPartnerships] = useState<Partnership[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    useEffect(() => {
        const fetchPartnerships = async () => {
            setIsLoading(true);
            try {
                // In a real scenario, you would call your API:
                // const data = await apiClient.getPartnerships();
                // setPartnerships(data);

                // Using mock data for now
                setPartnerships(getMockPartnerships());

            } catch (error) {
                console.error("Failed to fetch partnerships:", error);
                // Here you would use your notifier to show an error
            } finally {
                setIsLoading(false);
            }
        };

        fetchPartnerships();
    }, [apiClient]);

    const handleCreatePartnership = (newPartnership: Partnership) => {
        setPartnerships(prev => [newPartnership, ...prev]);
    };

    return (
        <div className="space-y-6">
            <header className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-foreground">{t('partnerships.title')}</h1>
                    <p className="text-muted-foreground mt-1">{t('partnerships.description')}</p>
                </div>
                <button onClick={() => setIsCreateModalOpen(true)} className="btn-special gap-2">
                    <Icon name="Handshake" className="w-4 h-4 mr-2" />
                    {t('partnerships.createButton')}
                </button>
            </header>

            {isLoading ? (
                <LoadingComponent />
            ) : partnerships.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {partnerships.map(p => (
                        <PartnershipCard key={p.id} partnership={p} />
                    ))}
                </div>
            ) : (
                <SectionCard>
                    <div className="text-center py-12">
                        <Icon name="FileX2" className="mx-auto h-12 w-12 text-muted-foreground" />
                        <h3 className="mt-4 text-lg font-semibold text-foreground">{t('partnerships.noPartnerships')}</h3>
                    </div>
                </SectionCard>
            )}

            <CreatePartnershipModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                onCreate={handleCreatePartnership}
            />
        </div>
    );
};

export default PartnershipsPage;