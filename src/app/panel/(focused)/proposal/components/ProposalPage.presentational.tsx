// src/app/panel/proposal/ProposalPage.presentational.tsx (New component path)

/**
 * @file Proposal Page - Presentational
 * @description Renders the proposal, team members, and call-to-action for a given context.
 * @version 1.0.0
 */
"use client";

import { useAppContext } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import Link from "next/link";
import LoadingComponent from "../../../../../components/organisms/share/LoadingComponent";
import SectionCard from "../../../../../components/organisms/cards/SectionCard";
import MemberCard from "@/components/molecules/MemberCard";
import Button from "@/components/atoms/Button";
import { ProposalPageProps } from "@/types/proposal";
import {useTranslator} from "@/lib/useTranslator";

const ProposalPage = ({
                          title,
                          proposalSections,
                          teamMembers,
                          isLoading,
                          isAdmin,
                          onSelectMember,
                          onAddNewSection,
                      }: ProposalPageProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language);

    if (isLoading) {
        return <LoadingComponent message={t('proposalPage.loading')} />;
    }

    return (
        <div>
            {/* Page Header */}
            <header className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-black flex items-center gap-3">
                    <span className="text-muted-foreground">{t('sidebar.proposal')}</span>
                    <span className="gradient-text">{title}</span>
                </h1>
                {isAdmin && (
                    <Button variant="primary" iconName="Plus" onClick={onAddNewSection}>
                        {t('proposalPage.addNewSection')}
                    </Button>
                )}
            </header>

            {/* Proposal Content Sections */}
            <section>
                {proposalSections.length > 0 ? (
                    proposalSections.map(section => (
                        <SectionCard key={section.id}>
                            <h2 className="text-3xl font-bold mb-4">{section.title.fa}</h2>
                            <div className="prose dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: section.contentBody }} />
                        </SectionCard>
                    ))
                ) : (
                    <SectionCard>
                        <p className="text-center text-muted-foreground">{t('proposalPage.noContent')}</p>
                    </SectionCard>
                )}
            </section>

            {/* Team Members Section */}
            <SectionCard>
                <h2 className="text-3xl font-bold mb-8 text-center">{t('teamPage.membersTitle')}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                    {teamMembers.map((member) => (
                        <MemberCard key={member.id} member={member} onClick={() => onSelectMember(member)} />
                    ))}
                </div>
            </SectionCard>

            {/* Call to Action Section */}
            <SectionCard className="text-center">
                <h2 className="text-3xl font-bold mb-4 gradient-text">{t('proposalPage.joinSectionTitle')}</h2>
                <p className="mb-6 max-w-2xl mx-auto text-muted-foreground">{t('proposalPage.joinSectionDesc')}</p>
                <Link href="/forms/join" className="btn-special inline-flex items-center justify-center gap-3 text-lg">
                    <Icon name="ArrowLeft" className="w-6 h-6 rtl:rotate-180" />
                    <span>{t('proposalPage.joinButton')}</span>
                </Link>
            </SectionCard>
        </div>
    );
};

export default ProposalPage;