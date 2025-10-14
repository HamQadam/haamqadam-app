// src/app/panel/partnerships/page.tsx
"use client";
import { useState } from 'react';
import { Partnership } from '@/types';
import CreatePartnershipModal from "../../../../components/organisms/modals/CreatePartnershipModal";
import PartnershipsPage from './components/PartnershipsPage.presentational';

const MOCK_PARTNERSHIPS: Partnership[] = [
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

const PartnershipsContainer = () => {
    const [partnerships] = useState<Partnership[]>(MOCK_PARTNERSHIPS);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    return (
        <>
            <PartnershipsPage partnerships={partnerships} onNewPartnership={() => setIsCreateModalOpen(true)} />
            <CreatePartnershipModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onCreate={() => {}}/>
        </>
    );
};
export default PartnershipsContainer;