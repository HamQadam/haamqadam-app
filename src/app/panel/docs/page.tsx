// src/app/panel/docs/page.tsx (New component path)

/**
 * @file Project Documentation Page - Container
 * @description Manages state and logic for the documentation page.
 * @version 3.0.0
 */
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppContext } from '@/context/AppContext';
import { Post } from '@/types';
import DocsPage from './DocsPage.presentational';

// --- MOCK DATA (will be replaced by a hook) ---
const MOCK_DOCS: Post[] = [
    { id: 'doc1', title: { fa: 'معماری کلی سیستم' }, contentBody: '<p>این سند معماری کلی پلتفرم همقدم را تشریح می‌کند. سیستم از سه بخش اصلی تشکیل شده است: هسته بک‌اند، وب اپلیکیشن و بات تلگرام...</p>', status: 'PUBLISHED' } as any,
    { id: 'doc2', title: { fa: 'راهنمای استایل‌دهی (Style Guide)' }, contentBody: '<h3>قوانین نام‌گذاری</h3><p>تمام کلاس‌های CSS باید از استاندارد BEM پیروی کنند...</p><h3>کامپوننت‌ها</h3><p>هر کامپوننت باید در فایل جداگانه خود قرار گیرد...</p>', status: 'PUBLISHED' } as any,
];


const DocsPageContainer = () => {
    const router = useRouter();
    const { state } = useAppContext();

    // --- STATE MANAGEMENT ---
    const [docsSections, setDocsSections] = useState<Post[]>(MOCK_DOCS);
    const [isLoading, setIsLoading] = useState(false);

    // --- EVENT HANDLERS ---
    const handleAddNewSection = () => {
        // Navigate to the editor to create a new post of type 'DOCUMENTATION'
        router.push('/panel/content/editor/new?type=DOCUMENTATION');
    };

    const handleEditSection = (sectionId: string) => {
        router.push(`/panel/content/editor/${sectionId}`);
    };

    const handleDeleteSection = (sectionId: string) => {
        if (window.confirm("آیا از حذف این سند مطمئن هستید؟")) {
            console.log(`Deleting doc section ${sectionId}`);
            setDocsSections(currentDocs => currentDocs.filter(d => d.id !== sectionId));
            // API call: await apiClient.delete(`/posts/${sectionId}`);
        }
    };

    return (
        <DocsPage
            docsSections={docsSections}
            isLoading={isLoading}
            isAdmin={state.user?.role === 'admin'}
            onAddNewSection={handleAddNewSection}
            onEditSection={handleEditSection}
            onDeleteSection={handleDeleteSection}
        />
    );
};

export default DocsPageContainer;