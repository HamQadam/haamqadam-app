/**
 * @file System Settings Page (Admin).
 * Allows administrators to manage global platform settings (feature flags, etc.).
 * @version 1.0.0
 */
"use client";

// import { useAppContext } from "@/context/AppContext";
import SectionCard from "../../../components/organisms/cards/SectionCard";

const AdminSettingsPage = () => {
    // const { t } = useAppContext();

    return (
        <div>
            <h1 className="text-4xl font-black mb-8">تنظیمات سیستمی</h1>
            <SectionCard>
                <h2 className="text-2xl font-bold mb-6">تنظیمات اصلی</h2>
                <div className="space-y-6">
                    <div className="flex items-center justify-between p-4 bg-bg-tertiary rounded-lg">
                        <div>
                            <p className="font-bold">فعال‌سازی ثبت‌نام عمومی</p>
                            <p className="text-sm text-text-secondary">به کاربران جدید اجازه می‌دهد مستقیماً ثبت‌نام کنند.</p>
                        </div>
                        <label className="switch-field">
                            <input type="checkbox" className="toggle-switch" defaultChecked />
                            <span className="slider"></span>
                        </label>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-bg-tertiary rounded-lg">
                        <div>
                            <p className="font-bold">فعال‌سازی بخش مشارکت‌ها</p>
                            <p className="text-sm text-text-secondary">ماژول مدیریت مشارکت‌ها را در دسترس قرار می‌دهد.</p>
                        </div>
                        <label className="switch-field">
                            <input type="checkbox" className="toggle-switch" />
                            <span className="slider"></span>
                        </label>
                    </div>
                </div>
            </SectionCard>
        </div>
    );
};

export default AdminSettingsPage;