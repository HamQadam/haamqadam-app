/**
 * @file app/(website)/privacy-policy/page.tsx
 * @version 1.0.0
 * @description Renders the Privacy Policy page for the Ham-Qadam platform.
 * The content is fully internationalized and styled according to the application's theme.
 */
"use client";

import { useAppContext } from "@/context/AppContext";
import SectionCard from "../../../components/organisms/cards/SectionCard";
import Icon from "@/components/atoms/Icon";
import {useTranslator} from "@/lib/useTranslator";

const PrivacyPolicyPage = () => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language)
    const sections: { title: string; content: string }[] = Object.values(t('legal_privacy.sections'));

    return (
        <div className="container mx-auto py-12 px-4">
            <header className="text-center mb-12">
                <Icon name="ShieldCheck" className="mx-auto h-16 w-16 text-primary" />
                <h1 className="text-4xl font-bold mt-4 text-foreground">{t('legal_privacy.title')}</h1>
                <p className="mt-2 text-muted-foreground">{t('legal_privacy.last_updated')}</p>
            </header>

            <div className="max-w-4xl mx-auto space-y-8">
                <SectionCard>
                    <p className="text-card-foreground leading-relaxed">
                        {t('legal_privacy.introduction')}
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

export default PrivacyPolicyPage;