// src/app/panel/docs/DocsPage.presentational.tsx (New component path)

/**
 * @file Project Documentation Page - Presentational
 * @description Renders the documentation sections. Purely for UI.
 * @version 3.0.0
 */
"use client";

import { useAppContext } from "@/context/AppContext";
import { motion } from 'framer-motion';
import Icon from "@/components/atoms/Icon";
import Button from '@/components/atoms/Button';
import SectionCard from "../../../../../components/organisms/cards/SectionCard";
import LoadingComponent from "../../../../../components/organisms/share/LoadingComponent";
import { DocsPageProps } from "@/types/docs";
import {useTranslator} from "@/lib/useTranslator";

const DocsPage = ({
                      docsSections,
                      isLoading,
                      isAdmin,
                      onAddNewSection,
                      onEditSection,
                      onDeleteSection
                  }: DocsPageProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language);

    if (isLoading) {
        return <LoadingComponent message={t('docsPage.loading')} />;
    }

    // This node will be passed to the SectionCard to show admin controls on hover.
    const createAdminControls = (sectionId: string) => (
        <>
            <Button variant="outline" size="icon" onClick={() => onEditSection(sectionId)}>
                <Icon name="Pen" />
            </Button>
            <Button variant="destructive" size="icon" onClick={() => onDeleteSection(sectionId)}>
                <Icon name="Trash2" />
            </Button>
        </>
    );

    return (
        <div>
            <header className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-black">{t('sidebar.docs')}</h1>
                {isAdmin && (
                    <Button variant="primary" iconName="Plus" onClick={onAddNewSection}>
                        {t('docsPage.addNewSection')}
                    </Button>
                )}
            </header>

            <motion.div
                className="space-y-8"
                initial="hidden"
                animate="visible"
                variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            >
                {docsSections.map(section => (
                    <motion.div
                        key={section.id}
                        variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                    >
                        <SectionCard adminControls={isAdmin ? createAdminControls(section.id) : undefined}>
                            <h2 className="text-3xl font-bold mb-4">{section.title.fa}</h2>
                            <div
                                className="prose prose-lg dark:prose-invert max-w-none"
                                dangerouslySetInnerHTML={{ __html: section.contentBody }}
                            />
                        </SectionCard>
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
};

export default DocsPage;