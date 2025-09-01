/**
 * @file Settings Page
 * @description A comprehensive, beautiful, and functional hub for all user preferences.
 * @version 2.0.0
 */
"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useAppContext } from "@/context/AppContext";
import Icon from '@/components/atoms/Icon';
import SectionCard from '@/components/organisms/SectionCard';
import ThemeSwitcher from '@/components/theme/ThemeSwitcher';
import ThemeCustomizerModal from '@/components/theme/ThemeCustomizerModal';
import LanguageSwitcher from '@/components/layout/LanguageSwitcher';
import './settings.css';

// A simple, reusable toggle switch component for this page
const ToggleSwitch = ({ enabled, setEnabled }: { enabled: boolean, setEnabled: (e: boolean) => void }) => (
    <button
        onClick={() => setEnabled(!enabled)}
        className={`toggle-switch ${enabled ? 'on' : 'off'}`}
    >
        <span className={`toggle-switch-handle ${enabled ? 'on' : 'off'}`} />
    </button>
);

const SettingsPage = () => {
    const { t } = useAppContext();
    const router = useRouter();
    const [isThemeModalOpen, setIsThemeModalOpen] = useState(false);

    // Mock state for notification settings
    const [emailNotifications, setEmailNotifications] = useState(true);
    const [inAppNotifications, setInAppNotifications] = useState(true);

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
        <>
            <div>
                <header className="mb-8">
                    <h1 className="text-4xl font-black">{t('sidebar.settings')}</h1>
                    <p className="mt-2 text-lg text-muted-foreground">تجربه کاربری خود در همقدم را شخصی‌سازی کنید.</p>
                </header>

                <motion.div
                    className="space-y-8"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {/* Appearance Settings */}
                    <motion.div variants={itemVariants}>
                        <SectionCard>
                            <h2 className="text-2xl font-bold mb-4">ظاهر</h2>
                            <div className="setting-row">
                                <div className="setting-label">
                                    <h4>{t('settings.theme.title')}</h4>
                                    <p>{t('settings.theme.description')}</p>
                                </div>
                                <ThemeSwitcher />
                            </div>
                            <div className="setting-row">
                                <div className="setting-label">
                                    <h4>شخصی‌سازی تم</h4>
                                    <p>رنگ‌های تم فعلی را به دلخواه خود تغییر دهید.</p>
                                </div>
                                <button onClick={() => setIsThemeModalOpen(true)} className="btn-secondary flex items-center gap-2">
                                    <Icon name="Palette" className="w-4 h-4" />
                                    شخصی‌سازی
                                </button>
                            </div>
                        </SectionCard>
                    </motion.div>

                    {/* Language Settings */}
                    <motion.div variants={itemVariants}>
                        <SectionCard>
                            <h2 className="text-2xl font-bold mb-4">زبان و منطقه</h2>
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
                            <h2 className="text-2xl font-bold mb-4">اعلان‌ها</h2>
                            <div className="setting-row">
                                <div className="setting-label">
                                    <h4>اعلان‌های ایمیلی</h4>
                                    <p>خلاصه‌های هفتگی و اعلان‌های مهم را از طریق ایمیل دریافت کنید.</p>
                                </div>
                                <ToggleSwitch enabled={emailNotifications} setEnabled={setEmailNotifications} />
                            </div>
                            <div className="setting-row">
                                <div className="setting-label">
                                    <h4>اعلان‌های داخل برنامه</h4>
                                    <p>نمایش اعلان‌ها برای فعالیت‌های جدید در پلتفرم.</p>
                                </div>
                                <ToggleSwitch enabled={inAppNotifications} setEnabled={setInAppNotifications} />
                            </div>
                        </SectionCard>
                    </motion.div>

                    {/* Account Settings */}
                    <motion.div variants={itemVariants}>
                        <SectionCard>
                            <h2 className="text-2xl font-bold mb-4">حساب کاربری</h2>
                            <div className="setting-row">
                                <div className="setting-label">
                                    <h4>{t('settingsPage.tabs.profile')}</h4>
                                    <p>اطلاعات عمومی، مهارت‌ها و لینک‌های اجتماعی خود را ویرایش کنید.</p>
                                </div>
                                <button onClick={() => router.push('/panel/profile')} className="btn-primary">
                                    مدیریت پروفایل
                                </button>
                            </div>
                        </SectionCard>
                    </motion.div>
                </motion.div>
            </div>

            <ThemeCustomizerModal
                isOpen={isThemeModalOpen}
                onClose={() => setIsThemeModalOpen(false)}
            />
        </>
    );
};

export default SettingsPage;