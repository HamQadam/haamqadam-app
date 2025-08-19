/**
 * @file Admin Dashboard Page.
 * Displays high-level statistics and system health information for administrators.
 * @version 1.0.0
 */

"use client";

import { useAppContext } from "@/context/AppContext";
import SectionCard from "@/components/organisms/SectionCard";
import { StatCard } from "../../panel/analysis/page"; // Re-using the StatCard component

const AdminDashboardPage = () => {
    const { t } = useAppContext();

    return (
        <div>
            <h1 className="text-4xl font-black mb-8">داشبورد ادمین</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <StatCard title="تعداد کل کاربران" value="۱,۲۴۵" icon="Users" iconColor="bg-blue-500" />
                <StatCard title="پروژه‌های فعال" value="۷۸" icon="Briefcase" iconColor="bg-green-500" />
                <StatCard title="خطاهای ۲۴ ساعت گذشته" value="۳" icon="ShieldAlert" iconColor="bg-red-500" />
            </div>
            <SectionCard>
                <h2 className="text-2xl font-bold mb-4">فعالیت‌های اخیر سیستم</h2>
                {/* A log or feed of recent admin-level activities would go here */}
                <p className="text-text-secondary">لاگ فعالیت‌های مهم سیستم در این بخش نمایش داده می‌شود.</p>
            </SectionCard>
        </div>
    );
};

export default AdminDashboardPage;