// src/app/panel/reports/page.tsx
"use client";
import { useState } from 'react';
import ReportsPage from './ReportsPage.presentational';

const MOCK_STATS = [
    { title: "تسک‌های انجام شده", value: "۱۲۴", icon: "CheckCircle", variant: 'success' },
    { title: "تسک‌های در حال انجام", value: "۱۸", icon: "Clock", variant: 'info' },
    { title: "بودجه مصرف شده", value: "٪۷۲", icon: "Banknote", variant: 'warning' },
    { title: "رضایت تیم", value: "٪۹۴", icon: "Smile", variant: 'special' },
];
const MOCK_CHARTS = [
    { id: 'c1', title: 'عملکرد تیم در بازه زمانی', description: 'نمودار تسک‌های تکمیل شده بر اساس عضو تیم' },
    { id: 'c2', title: 'وضعیت کلی تسک‌ها', description: 'نمودار دایره‌ای وضعیت تسک‌ها' },
];

const ReportsContainer = () => {
    const [stats, setStats] = useState(MOCK_STATS);
    const [charts, setCharts] = useState(MOCK_CHARTS);
    return <ReportsPage stats={stats as any} charts={charts} />;
};
export default ReportsContainer;