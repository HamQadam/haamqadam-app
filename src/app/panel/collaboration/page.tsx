/**
 * @file Collaboration Hub Page.
 * @description This page serves as the central hub for all social and identity-related activities.
 * It will host a dynamic, contextual smart feed that makes users feel like they are "walking through the community".
 * @version 1.0.0
 */

"use client";

import { useAppContext } from "@/context/AppContext";
import SectionCard from "@/components/organisms/SectionCard";
import Icon from "@/components/atoms/Icon";

const CollaborationHubPage = () => {
    const { t } = useAppContext();

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-black flex items-center gap-3">
                    <Icon name="Handshake" className="w-10 h-10 text-primary" />
                    <span>{t('sidebar.collaborationHub')}</span>
                </h1>
            </div>

            <SectionCard>
                <div className="text-center py-16">
                    <Icon name="Construction" className="w-16 h-16 mx-auto text-yellow-500" />
                    <h2 className="text-2xl font-bold mt-4">این فضا در حال ساخت است</h2>
                    <p className="text-text-secondary mt-2">
                        اینجا مرکز تعاملات، رویدادها و فعالیت‌های اجتماعی شما خواهد بود.
                    </p>
                </div>
            </SectionCard>
        </div>
    );
};

export default CollaborationHubPage;