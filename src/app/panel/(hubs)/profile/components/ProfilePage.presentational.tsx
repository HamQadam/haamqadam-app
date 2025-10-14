// src/app/panel/profile/ProfilePage.presentational.tsx
"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import AccountSettings from './AccountSettings.presentational';
import DangerZone from './DangerZone.presentational';
import { ProfilePageProps, ProfileTab } from '@/types/profile';
import {useTranslator} from "@/lib/useTranslator";
import PublicProfileContainer from "@/app/panel/(hubs)/profile/components/PublicProfile.container";

const ProfilePage = ({
                         activeTab,
                         onTabChange,
                         dangerZoneProps,
                     }: ProfilePageProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language);

    const tabs = [
        { id: 'profile', label: t('settingsPage.tabs.profile') },
        { id: 'account', label: t('settingsPage.tabs.account') },
        { id: 'danger', label: t('settingsPage.tabs.dangerZone') }
    ];

    const renderActiveTab = () => {
        switch (activeTab) {
            case 'profile': return <PublicProfileContainer />
            case 'account': return <AccountSettings />
            case 'danger': return <DangerZone {...dangerZoneProps} />;
            default: return <PublicProfileContainer />
        }
    };

    return (
        <div className="max-w-5xl mx-auto">
            <header className="mb-6">
                <h1 className="text-4xl font-black">{t('sidebar.profile')}</h1>
                <p className="text-lg text-muted-foreground mt-1">{t('profilePage.description')}</p>
            </header>
            <div className="border-b border-border mb-8">
                <nav className="flex space-x-6 rtl:space-x-reverse" aria-label="Tabs">
                    {tabs.map(tab => (
                        <button key={tab.id} onClick={() => onTabChange(tab.id as ProfileTab)} className={`profile-tab-button ${activeTab === tab.id ? 'active' : ''} ${tab.id === 'danger' ? 'text-destructive' : ''}`}>
                            {tab.label}
                            {activeTab === tab.id && <motion.div className="active-tab-indicator" layoutId="activeProfileTab" />}
                        </button>
                    ))}
                </nav>
            </div>
            <AnimatePresence mode="wait">
                <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
                    {renderActiveTab()}
                </motion.div>
            </AnimatePresence>
        </div>
    );
};

export default ProfilePage;