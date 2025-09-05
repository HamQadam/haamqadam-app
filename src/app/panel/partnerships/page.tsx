/**
 * @file Partnerships Management Page
 * @description View, create, and manage formal partnerships and ventures.
 * @version 2.0.0
 */
"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '@/context/AppContext';
import { Partnership, PartnershipStatus } from '@/types';
import Icon from '@/components/atoms/Icon';
import SectionCard from '@/components/organisms/SectionCard';
import UserAvatar from '@/components/atoms/UserAvatar';
import CreatePartnershipModal from "@/components/organisms/CreatePartnershipModal";
import Button from '@/components/atoms/Button/Button';

// Mock data
const mockPartnerships: Partnership[] = [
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
] as any;


const PartnershipCard = ({ partnership }: { partnership: Partnership }) => {
    const { t, state } = useAppContext();
    const getStatusChipClass = (status: PartnershipStatus) => {
        const map = { ACTIVE: 'role-tag-success', PENDING: 'role-tag-warning', REJECTED: 'role-tag-destructive' };
        return map[status] || 'role-tag-info';
    };

    return (
        <motion.div layout variants={{ hidden: { opacity: 0, scale: 0.9 }, visible: { opacity: 1, scale: 1 } }} exit={{ opacity: 0, scale: 0.9 }} className="h-full">
            <SectionCard className="h-full flex flex-col">
                <div className="flex justify-between items-start">
                    <h3 className="font-bold text-lg text-foreground">{partnership.ventureName?.[state.language]}</h3>
                    <div className={`role-tag ${getStatusChipClass(partnership.status)}`}>{t(`partnerships.statusValues.${partnership.status}`)}</div>
                </div>
                <div className="flex-grow my-4 border-y border-border py-4">
                    <div className="text-sm font-semibold text-muted-foreground mb-2">{t('partnerships.partner')}</div>
                    {/* Simplified for demo */}
                    <div className="flex items-center gap-3"><UserAvatar user={null} /><span className="font-medium text-card-foreground">تیم نوآوران</span></div>
                </div>
                <div className="flex items-center justify-end">
                    <Button variant="secondary">{t('partnerships.viewDetails')}</Button>
                </div>
            </SectionCard>
        </motion.div>
    );
};

const PartnershipsPage = () => {
    const { t } = useAppContext();
    const [partnerships, setPartnerships] = useState<Partnership[]>(mockPartnerships);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    return (
        <>
            <header className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-foreground">{t('partnerships.title')}</h1>
                <Button onClick={() => setIsCreateModalOpen(true)} variant="special" iconName="Handshake">{t('partnerships.createButton')}</Button>
            </header>
            <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" variants={{ visible: { transition: { staggerChildren: 0.05 } } }} initial="hidden" animate="visible">
                <AnimatePresence>
                    {partnerships.map(p => <PartnershipCard key={p.id} partnership={p} />)}
                </AnimatePresence>
            </motion.div>
            <CreatePartnershipModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onCreate={() => {}}/>
        </>
    );
};

export default PartnershipsPage;