/**
 * @file Project Documentation Page.
 * @description Acts as a wiki or knowledge base for the project.
 * @version 2.0.0
 */
"use client";

import { useState } from 'react';
import { useAppContext } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import SectionCard from "@/components/organisms/SectionCard";
import { Post } from "@/types";
import Button from '@/components/atoms/Button/Button';
import { motion } from 'framer-motion';

const DocsPage = () => {
    const { t, state } = useAppContext();
    const [docsSections, setDocsSections] = useState<Post[]>([
        { id: 'doc1', title: { fa: 'معماری کلی سیستم' }, contentBody: '<p>این سند معماری کلی پلتفرم را تشریح می‌کند...</p>' } as Post,
        { id: 'doc2', title: { fa: 'راهنمای استایل‌دهی (Style Guide)' }, contentBody: '<p>قوانین و استانداردهای کدنویسی CSS و کامپوننت‌ها در این بخش قرار دارد.</p>' } as Post,
    ]);

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-black">{t('sidebar.docs')}</h1>
                {state.user?.role === 'admin' && (
                    <Button variant="primary" iconName="Plus">{t('docsPage.addNewSection')}</Button>
                )}
            </div>
            <motion.div className="space-y-8" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { staggerChildren: 0.1 } }}>
                {docsSections.map(section => (
                    <motion.div key={section.id} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} initial="hidden" animate="visible">
                        <SectionCard section={{ id: section.id, title: section.title.fa || '', content: section.contentBody }} />
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
};

export default DocsPage;