/**
 * @file User Settings Page.
 * A hub for various user settings, such as account, notifications, and appearance.
 * @version 1.0.0
 */

"use client";

import { useState } from 'react';
import { useAppContext } from "@/context/AppContext";
import SectionCard from '@/components/organisms/SectionCard';

type SettingsTab = 'account' | 'notifications' | 'appearance';

const SettingsPage = () => {
    const { t } = useAppContext();
    const [activeTab, setActiveTab] = useState<SettingsTab>('account');

    const renderContent = () => {
        switch (activeTab) {
            case 'account':
                return (
                    <div>
                        <h3 className="text-xl font-bold mb-4">تنظیمات حساب کاربری</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block font-bold text-text-secondary">تغییر رمز عبور</label>
                                <input type="password" placeholder="رمز عبور فعلی" className="form-input mt-2"/>
                                <input type="password" placeholder="رمز عبور جدید" className="form-input mt-2"/>
                            </div>
                            <button className="btn-primary">ذخیره تغییرات</button>
                        </div>
                    </div>
                );
            case 'notifications':
                return <p className="text-text-secondary">تنظیمات اعلانات در این بخش قرار خواهد گرفت.</p>;
            case 'appearance':
                return <p className="text-text-secondary">تنظیمات ظاهری در این بخش قرار خواهد گرفت.</p>;
            default:
                return null;
        }
    };

    return (
        <div>
            <h1 className="text-4xl font-black mb-8">{t('settings')}</h1>

            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar for settings tabs */}
                <aside className="md:w-1/4">
                    <nav className="space-y-2">
                        {(['account', 'notifications', 'appearance'] as SettingsTab[]).map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`w-full text-start px-4 py-2 rounded-lg font-semibold transition-colors ${
                                    activeTab === tab
                                        ? 'bg-primary/10 text-primary'
                                        : 'hover:bg-bg-tertiary'
                                }`}
                            >
                                {t(`settingsPage.tabs.${tab}`, { ns: 'fa' }) || tab.charAt(0).toUpperCase() + tab.slice(1)}
                            </button>
                        ))}
                    </nav>
                </aside>

                {/* Main content area */}
                <main className="flex-1">
                    <SectionCard>
                        {renderContent()}
                    </SectionCard>
                </main>
            </div>
        </div>
    );
};

export default SettingsPage;