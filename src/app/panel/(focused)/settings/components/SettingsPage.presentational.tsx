// src/app/panel/settings/SettingsPage.presentational.tsx
"use client";
import { motion } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import SectionCard from '../../../../../components/organisms/cards/SectionCard';
import ThemeSwitcher from '@/components/organisms/theme/ThemeSwitcher';
import LanguageSwitcher from '@/components/layout/LanguageSwitcher';
import ToggleSwitch from '@/components/atoms/ToggleSwitch';
import Button from '@/components/atoms/Button';
import './settings.css';
import {useTranslator} from "@/lib/useTranslator";

interface SettingsPageProps {
    notificationSettings: {
        email: boolean;
        inApp: boolean;
    };
    onNotificationChange: (type: 'email' | 'inApp', value: boolean) => void;
    onCustomizeTheme: () => void;
    onGoToProfile: () => void;
}

const SettingsPage = ({ notificationSettings, onNotificationChange, onCustomizeTheme, onGoToProfile }: SettingsPageProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language);
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 },
        },
    };
    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1 }
    };

    return (
        <div>
            <header className="mb-8">
                <h1 className="text-4xl font-black">{t('sidebar.settings')}</h1>
                <p className="mt-2 text-lg text-muted-foreground">{t('settingsPage.description')}</p>
            </header>
            <motion.div className="space-y-8" variants={containerVariants} initial="hidden" animate="visible">
                {/* Appearance Settings */}
                <motion.div variants={itemVariants}>
                    <SectionCard>
                        <h2 className="text-2xl font-bold mb-4">{t('settingsPage.appearance.sectionTitle')}</h2>
                        <div className="setting-row">
                            <div className="setting-label">
                                <h4>{t('settingsPage.theme.title')}</h4>
                                <p>{t('settingsPage.theme.description')}</p>
                            </div>
                            <ThemeSwitcher />
                        </div>
                        <div className="setting-row">
                            <div className="setting-label">
                                <h4>{t('settingsPage.theme.customizeTitle')}</h4>
                                <p>{t('settingsPage.theme.customizeDescription')}</p>
                            </div>
                            <Button onClick={onCustomizeTheme} variant="secondary" iconName="Palette">{t('settingsPage.theme.customizeButton')}</Button>
                        </div>
                    </SectionCard>
                </motion.div>

                {/* Language Settings */}
                <motion.div variants={itemVariants}>
                    <SectionCard>
                        <h2 className="text-2xl font-bold mb-4">{t('settingsPage.language.sectionTitle')}</h2>
                        <div className="setting-row">
                            <div className="setting-label">
                                <h4>{t('settingsPage.language.title')}</h4>
                                <p>{t('settingsPage.language.description')}</p>
                            </div>
                            <LanguageSwitcher />
                        </div>
                    </SectionCard>
                </motion.div>

                {/* Notification Settings */}
                <motion.div variants={itemVariants}>
                    <SectionCard>
                        <h2 className="text-2xl font-bold mb-4">{t('settingsPage.notifications.sectionTitle')}</h2>
                        <div className="setting-row">
                            <div className="setting-label">
                                <h4>{t('settingsPage.notifications.emailTitle')}</h4>
                                <p>{t('settingsPage.notifications.emailDescription')}</p>
                            </div>
                            <ToggleSwitch enabled={notificationSettings.email} setEnabled={(val) => onNotificationChange('email', val)} />
                        </div>
                        <div className="setting-row">
                            <div className="setting-label">
                                <h4>{t('settingsPage.notifications.inAppTitle')}</h4>
                                <p>{t('settingsPage.notifications.inAppDescription')}</p>
                            </div>
                            <ToggleSwitch enabled={notificationSettings.inApp} setEnabled={(val) => onNotificationChange('inApp', val)} />
                        </div>
                    </SectionCard>
                </motion.div>

                {/* Account Settings */}
                <motion.div variants={itemVariants}>
                    <SectionCard>
                        <h2 className="text-2xl font-bold mb-4">{t('settingsPage.account.sectionTitle')}</h2>
                        <div className="setting-row">
                            <div className="setting-label">
                                <h4>{t('settingsPage.tabs.profile')}</h4>
                                <p>{t('settingsPage.account.profileDescription')}</p>
                            </div>
                            <Button onClick={onGoToProfile} variant="primary">{t('settingsPage.account.manageProfileButton')}</Button>
                        </div>
                    </SectionCard>
                </motion.div>
            </motion.div>
        </div>
    );
};
export default SettingsPage;