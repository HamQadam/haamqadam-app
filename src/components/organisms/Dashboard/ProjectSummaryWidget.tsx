// components/organisms/Dashboard/ProjectSummaryWidget.tsx

import { ProjectSummary } from '@/types';
import { useAppContext } from "@/context/AppContext";
import SectionCard from '@/components/organisms/SectionCard';

const ProjectProgressBar = ({ title, progress }: { title: string, progress: number }) => (
    <div>
        <div className="flex justify-between items-center mb-1">
            <span className="font-semibold text-foreground">{title}</span>
            <span className="font-mono text-sm text-muted-foreground">{progress}%</span>
        </div>
        <div className="w-full bg-muted rounded-full h-2.5">
            <div
                className="bg-primary h-2.5 rounded-full"
                style={{ width: `${progress}%` }}
            ></div>
        </div>
    </div>
);


export const ProjectSummaryWidget = ({ projects }: { projects: ProjectSummary[] }) => {
    const { t, state: { language: currentLang } } = useAppContext();

    return (
        <SectionCard>
            <h2 className="text-2xl font-bold mb-4">{t('dashboard.projectSummary.title')}</h2>
            <div className="space-y-4">
                {projects.map(project => (
                    <ProjectProgressBar
                        key={project.id}
                        title={project.title[currentLang] || ''}
                        progress={project.progress}
                    />
                ))}
            </div>
        </SectionCard>
    );
};