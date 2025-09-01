/**
 * @file Teams Page
 * @description A beautiful and interactive page for viewing and managing teams.
 * @version 2.0.0
 */
"use client";

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import { Team, UserSummary } from '@/types';
import Icon from '@/components/atoms/Icon';
import SectionCard from '@/components/organisms/SectionCard';
import CreateTeamModal from '@/components/organisms/CreateTeamModal';
import UserAvatar from '@/components/atoms/UserAvatar';

// Enhanced Mock Data
const mockTeams: (Team & { members: UserSummary[], projectCount: number, progress: number })[] = [
    { id: 'team-1', name: { fa: 'تیم طراحی' }, members: [{id: 'u1', fullName: {fa: 'سارا'}} as any, {id: 'u2', fullName: {fa: 'علی'}} as any], projectCount: 3, progress: 80 } as any,
    { id: 'team-2', name: { fa: 'تیم بک‌اند' }, members: [{id: 'u3', fullName: {fa: 'مریم'}} as any], projectCount: 5, progress: 65 } as any,
];

const TeamCard = ({ team }: { team: (Team & { members: UserSummary[], projectCount: number, progress: number }) }) => {
    const { state: { language: currentLang } } = useAppContext();
    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="group"
        >
            <SectionCard className="h-full flex flex-col hover:border-primary transition-colors">
                <header className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold text-foreground">{team.name[currentLang]}</h3>
                    <div className="flex items-center -space-x-2 rtl:space-x-reverse">
                        {team.members.map(m => <UserAvatar key={m.user?.id} user={m.user} size="sm" />)}
                    </div>
                </header>

                <div className="flex-grow space-y-4">
                    <div className="text-sm text-muted-foreground">
                        <span className="font-bold text-foreground">{team.projectCount}</span> پروژه فعال
                    </div>
                    <div>
                        <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                            <div className="bg-primary h-2 rounded-full" style={{ width: `${team.progress}%` }} />
                        </div>
                    </div>
                </div>

                <footer className="mt-6 flex justify-end">
                    <button className="btn-secondary opacity-0 group-hover:opacity-100 transition-opacity">
                        مدیریت تیم
                    </button>
                </footer>
            </SectionCard>
        </motion.div>
    );
};

const TeamsPage = () => {
    const { t } = useAppContext();
    const [teams, setTeams] = useState(mockTeams);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    const handleCreateTeam = (newTeam: Team) => {
        setTeams(prev => [...prev, { ...newTeam, members: (newTeam as any).members || [], projectCount: 0, progress: 0 }]);
    };

    return (
        <>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-black">{t('sidebar.teams')}</h1>
                <button onClick={() => setIsCreateModalOpen(true)} className="btn-special flex items-center gap-2">
                    <Icon name="Plus" className="w-5 h-5" />
                    تیم جدید
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence>
                    {teams.map(team => (
                        <TeamCard key={team.id} team={team} />
                    ))}
                </AnimatePresence>
            </div>

            <CreateTeamModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                onCreate={handleCreateTeam}
            />
        </>
    );
};

export default TeamsPage;