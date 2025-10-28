/**
 * @file app/(website)/terms-of-service/page.tsx
 * @version 1.0.0
 * @description Renders the Terms of Service page for the Ham-Qadam platform.
 * The content is fully internationalized and styled according to the application's theme.
 */
"use client";

import { useAppContext } from "@/context/AppContext";
import SectionCard from "../../../components/organisms/cards/SectionCard";
import Icon from "@/components/atoms/Icon";
import {useTranslator} from "@/lib/useTranslator";

const TermsOfServicePage = () => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language)
    const sections: { title: string; content: string }[] = Object.values(t('legal_terms.sections'));

    return (
        <div className="container mx-auto py-12 px-4">
            <header className="text-center mb-12">
                <Icon name="FileText" className="mx-auto h-16 w-16 text-primary" />
                <h1 className="text-4xl font-bold mt-4 text-foreground">{t('legal_terms.title')}</h1>
                <p className="mt-2 text-muted-foreground">{t('legal_terms.last_updated')}</p>
            </header>

            <div className="max-w-4xl mx-auto space-y-8">
                <SectionCard>
                    <p className="text-card-foreground leading-relaxed">
                        {t('legal_terms.introduction')}
                    </p>
                </SectionCard>

                {sections.map((section, index) => (
                    <SectionCard key={index}>
                        <h2 className="text-2xl font-semibold mb-4 text-foreground">{section.title}</h2>
                        <div
                            className="prose prose-invert max-w-none text-card-foreground"
                            dangerouslySetInnerHTML={{ __html: section.content }}
                        />
                    </SectionCard>
                ))}
            </div>
        </div>
    );
};

export default TermsOfServicePage;