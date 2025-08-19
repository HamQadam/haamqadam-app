/**
 * @file Project Documentation Page.
 * Acts as a wiki or knowledge base for the project. Admins can add/edit/delete content sections.
 * @version 1.0.0
 */

"use client";

import { useState, useEffect } from 'react';
import { useAppContext } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import LoadingComponent from "@/components/organisms/LoadingComponent";
import SectionCard from "@/components/organisms/SectionCard";
import {Post} from "@/types";

const DocsPage = () => {
    const { t, state, apiClient } = useAppContext();
    const [docsSections, setDocsSections] = useState<Post[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // const fetchDocsData = async () => {
        //     if (!state.activeContext.id) {
        //         setIsLoading(false);
        //         return;
        //     }
        //     try {
        //         setIsLoading(true);
        //         const sections = await apiClient.getPosts({
        //             parentEntityType: 'PROJECT',
        //             parentEntityId: state.activeContext.id,
        //             postType: 'DOCUMENTATION' // A hypothetical post type for docs
        //         }) as Post[];
        //         setDocsSections(sections);
        //
        //     } catch (error) {
        //         console.error("Failed to fetch documentation:", error);
        //     } finally {
        //         setIsLoading(false);
        //     }
        // };

        // Mock data for now
        setDocsSections([
            { id: 'doc1', title: { fa: 'معماری کلی سیستم', en: '', ar: '' }, contentBody: '<p>این سند معماری کلی پلتفرم را تشریح می‌کند...</p>' } as Post,
            { id: 'doc2', title: { fa: 'راهنمای استایل‌دهی (Style Guide)', en: '', ar: '' }, contentBody: '<p>قوانین و استانداردهای کدنویسی CSS و کامپوننت‌ها در این بخش قرار دارد.</p>' } as Post,
        ]);
        setIsLoading(false);

    }, [apiClient, state.activeContext]);

    if (isLoading) {
        return <LoadingComponent />;
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-black">{t('sidebar.docs')}</h1>
                {state.user?.role === 'admin' && (
                    <button className="primary-button flex items-center gap-2">
                        <Icon name="Plus" className="w-5 h-5"/> {t('docsPage.addNewSection', { ns: 'fa' })}
                    </button>
                )}
            </div>

            <div className="space-y-8">
                {docsSections.length > 0 ? (
                    docsSections.map(section => (
                        <SectionCard key={section.id} section={{id: section.id, title: section.title.fa || '', content: section.contentBody}} />
                    ))
                ) : (
                    <SectionCard>
                        <p className="text-center text-text-secondary">هیچ سندی برای این پروژه یافت نشد.</p>
                    </SectionCard>
                )}
            </div>
        </div>
    );
};

export default DocsPage;