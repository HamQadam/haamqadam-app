// src/app/panel/settings/page.tsx
"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import ThemeCustomizerModal from '@/components/organisms/theme/ThemeCustomizerModal';
import SettingsPage from './components/SettingsPage.presentational';

const SettingsContainer = () => {
    const router = useRouter();
    const [isThemeModalOpen, setIsThemeModalOpen] = useState(false);
    const [notifications, setNotifications] = useState({ email: true, inApp: true });

    const handleNotificationChange = (type: 'email' | 'inApp', value: boolean) => {
        setNotifications(prev => ({ ...prev, [type]: value }));
        // In a real app: API.saveUserSettings({ notifications: { ... } });
    };

    return (
        <>
            <SettingsPage
                notificationSettings={notifications}
                onNotificationChange={handleNotificationChange}
                onCustomizeTheme={() => setIsThemeModalOpen(true)}
                onGoToProfile={() => router.push('/panel/profile')}
            />
            <ThemeCustomizerModal isOpen={isThemeModalOpen} onClose={() => setIsThemeModalOpen(false)} />
        </>
    );
};
export default SettingsContainer;