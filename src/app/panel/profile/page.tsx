// app/panel/settings/profile/page.tsx
"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import PublicProfile from './PublicProfile';
import AccountSettings from './AccountSettings';
import DangerZone from './DangerZone';

type ProfileTab = 'profile' | 'account' | 'danger';

const ProfilePage = () => {
    const { t } = useAppContext();
    const [activeTab, setActiveTab] = useState<ProfileTab>('profile');

    const renderActiveTab = () => {
        switch (activeTab) {
            case 'profile': return <PublicProfile />;
            case 'account': return <AccountSettings />;
            case 'danger': return <DangerZone />;
            default: return <PublicProfile />;
        }
    };

    return (
        <div className="max-w-5xl mx-auto">
            <h1 className="text-4xl font-black mb-6">{t('sidebar.settings')}</h1>
            {/* Tabs */}
            <div className="border-b border-border mb-8">
                <nav className="flex space-x-6 rtl:space-x-reverse" aria-label="Tabs">
                    <button onClick={() => setActiveTab('profile')} className={`tab-button ${activeTab === 'profile' ? 'active' : ''}`}>{t('settingsPage.tabs.profile')}</button>
                    <button onClick={() => setActiveTab('account')} className={`tab-button ${activeTab === 'account' ? 'active' : ''}`}>{t('settingsPage.tabs.account')}</button>
                    <button onClick={() => setActiveTab('danger')} className={`tab-button ${activeTab === 'danger' ? 'active' : ''} !text-destructive`}>{t('settingsPage.tabs.dangerZone')}</button>
                </nav>
            </div>

            {/* Content */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                >
                    {renderActiveTab()}
                </motion.div>
            </AnimatePresence>
        </div>
    );
};

export default ProfilePage;