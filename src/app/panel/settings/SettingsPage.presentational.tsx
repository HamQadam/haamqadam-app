// src/app/panel/settings/SettingsPage.presentational.tsx
"use client";
import { motion } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import SectionCard from '@/components/organisms/SectionCard';
import ThemeSwitcher from '@/components/theme/ThemeSwitcher';
import LanguageSwitcher from '@/components/layout/LanguageSwitcher';
import ToggleSwitch from '@/components/atoms/ToggleSwitch';
import Button from '@/components/atoms/Button/Button';
import './settings.css';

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
    const { t } = useAppContext();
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
                <p className="mt-2 text-lg text-muted-foreground">{t('settings.description')}</p>
            </header>
            <motion.div className="space-y-8" variants={containerVariants} initial="hidden" animate="visible">
                {/* Appearance Settings */}
                <motion.div variants={itemVariants}>
                    <SectionCard>
                        <h2 className="text-2xl font-bold mb-4">{t('settings.appearance.sectionTitle')}</h2>
                        <div className="setting-row">
                            <div className="setting-label">
                                <h4>{t('settings.theme.title')}</h4>
                                <p>{t('settings.theme.description')}</p>
                            </div>
                            <ThemeSwitcher />
                        </div>
                        <div className="setting-row">
                            <div className="setting-label">
                                <h4>{t('settings.theme.customizeTitle')}</h4>
                                <p>{t('settings.theme.customizeDescription')}</p>
                            </div>
                            <Button onClick={onCustomizeTheme} variant="secondary" iconName="Palette">{t('settings.theme.customizeButton')}</Button>
                        </div>
                    </SectionCard>
                </motion.div>

                {/* Language Settings */}
                <motion.div variants={itemVariants}>
                    <SectionCard>
                        <h2 className="text-2xl font-bold mb-4">{t('settings.language.sectionTitle')}</h2>
                        <div className="setting-row">
                            <div className="setting-label">
                                <h4>{t('settings.language.title')}</h4>
                                <p>{t('settings.language.description')}</p>
                            </div>
                            <LanguageSwitcher />
                        </div>
                    </SectionCard>
                </motion.div>

                {/* Notification Settings */}
                <motion.div variants={itemVariants}>
                    <SectionCard>
                        <h2 className="text-2xl font-bold mb-4">{t('settings.notifications.sectionTitle')}</h2>
                        <div className="setting-row">
                            <div className="setting-label">
                                <h4>{t('settings.notifications.emailTitle')}</h4>
                                <p>{t('settings.notifications.emailDescription')}</p>
                            </div>
                            <ToggleSwitch enabled={notificationSettings.email} setEnabled={(val) => onNotificationChange('email', val)} />
                        </div>
                        <div className="setting-row">
                            <div className="setting-label">
                                <h4>{t('settings.notifications.inAppTitle')}</h4>
                                <p>{t('settings.notifications.inAppDescription')}</p>
                            </div>
                            <ToggleSwitch enabled={notificationSettings.inApp} setEnabled={(val) => onNotificationChange('inApp', val)} />
                        </div>
                    </SectionCard>
                </motion.div>

                {/* Account Settings */}
                <motion.div variants={itemVariants}>
                    <SectionCard>
                        <h2 className="text-2xl font-bold mb-4">{t('settings.account.sectionTitle')}</h2>
                        <div className="setting-row">
                            <div className="setting-label">
                                <h4>{t('settingsPage.tabs.profile')}</h4>
                                <p>{t('settings.account.profileDescription')}</p>
                            </div>
                            <Button onClick={onGoToProfile} variant="primary">{t('settings.account.manageProfileButton')}</Button>
                        </div>
                    </SectionCard>
                </motion.div>
            </motion.div>
        </div>
    );
};
export default SettingsPage;