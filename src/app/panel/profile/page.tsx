/**
 * @file User Profile & Settings Page
 * @description The main hub for all user-related settings, featuring a clean tabbed interface.
 * @version 3.0.0
 */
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

    const tabs = [
        { id: 'profile', label: t('settingsPage.tabs.profile') },
        { id: 'account', label: t('settingsPage.tabs.account') },
        { id: 'danger', label: t('settingsPage.tabs.dangerZone') }
    ];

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
            <header className="mb-6">
                <h1 className="text-4xl font-black">{t('sidebar.profile')}</h1>
                <p className="text-lg text-muted-foreground mt-1">{t('profilePage.description')}</p>
            </header>

            <div className="border-b border-border mb-8">
                <nav className="flex space-x-6 rtl:space-x-reverse" aria-label="Tabs">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as ProfileTab)}
                            className={`profile-tab-button ${activeTab === tab.id ? 'active' : ''} ${tab.id === 'danger' ? 'text-destructive' : ''}`}
                        >
                            {tab.label}
                            {activeTab === tab.id && (
                                <motion.div className="active-tab-indicator" layoutId="activeProfileTab" />
                            )}
                        </button>
                    ))}
                </nav>
            </div>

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