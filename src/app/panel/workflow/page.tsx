/**
 * @file Workflow Hub Page.
 * @description This page is the user's mission control for all work-related activities.
 * It will feature the "Universal Timeline" concept, allowing users to "travel through time"
 * and view tasks, projects, and reports in a dynamic, context-sensitive manner.
 * @version 1.0.0
 */

"use client";

import { useAppContext } from "@/context/AppContext";
import SectionCard from "@/components/organisms/SectionCard";
import Icon from "@/components/atoms/Icon";

const WorkflowHubPage = () => {
    const { t } = useAppContext();

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-black flex items-center gap-3">
                    <Icon name="Footprints" className="w-10 h-10 text-primary" />
                    <span>{t('sidebar.workflowHub')}</span>
                </h1>
            </div>

            <SectionCard>
                <div className="text-center py-16">
                    <Icon name="Construction" className="w-16 h-16 mx-auto text-yellow-500" />
                    <h2 className="text-2xl font-bold mt-4">این فضا در حال ساخت است</h2>
                    <p className="text-text-secondary mt-2">
                        به زودی در اینجا می‌توانید در زمان سفر کرده و تمام جریان‌های کاری خود را مدیریت کنید.
                    </p>
                </div>
            </SectionCard>
        </div>
    );
};

export default WorkflowHubPage;