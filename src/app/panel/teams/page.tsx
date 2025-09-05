/**
 * @file Teams Management Page
 * @description An animated grid view for managing teams.
 * @version 3.0.0
 */
"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import { Team, UserSummary } from '@/types';
import Icon from '@/components/atoms/Icon';
import SectionCard from '@/components/organisms/SectionCard';
import CreateTeamModal from '@/components/organisms/CreateTeamModal';
import UserAvatar from '@/components/atoms/UserAvatar';
import Button from '@/components/atoms/Button/Button';

// Mock Data
const mockTeams: (Team & { members: UserSummary[], projectCount: number, progress: number })[] = [
    { id: 'team-1', name: { fa: 'تیم طراحی' }, members: [{ id: 'u1', fullName: { fa: 'سارا' } }, { id: 'u2', fullName: { fa: 'علی' } }] as any, projectCount: 3, progress: 80 } as any,
    { id: 'team-2', name: { fa: 'تیم بک‌اند' }, members: [{ id: 'u3', fullName: { fa: 'مریم' } }] as any, projectCount: 5, progress: 65 } as any,
];

const TeamCard = ({ team }: { team: (Team & { members: UserSummary[], projectCount: number, progress: number }) }) => {
    const { state: { language: currentLang } } = useAppContext();
    return (
        <motion.div layout variants={{ hidden: { opacity: 0, scale: 0.9 }, visible: { opacity: 1, scale: 1 } }} exit={{ opacity: 0, scale: 0.9 }} className="h-full">
            <SectionCard className="h-full flex flex-col group hover:border-primary transition-colors">
                <header className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold text-foreground">{team.name[currentLang]}</h3>
                    <div className="flex items-center -space-x-2 rtl:space-x-reverse">
                        {team.members.slice(0, 3).map(m => <UserAvatar key={m.id} user={m} size="sm" />)}
                    </div>
                </header>
                <div className="flex-grow space-y-4">
                    <p className="text-sm text-muted-foreground">{team.projectCount} پروژه فعال</p>
                    <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                        <motion.div className="bg-primary h-2 rounded-full" initial={{ width: 0 }} animate={{ width: `${team.progress}%` }} transition={{ duration: 1, ease: 'easeOut' }}/>
                    </div>
                </div>
                <footer className="mt-6 flex justify-end">
                    <Button variant="secondary" className="opacity-0 group-hover:opacity-100 transition-opacity">مدیریت تیم</Button>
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
                <Button onClick={() => setIsCreateModalOpen(true)} variant="special" iconName="Plus">{t('teams.newTeam')}</Button>
            </div>
            <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" variants={{ visible: { transition: { staggerChildren: 0.05 } } }} initial="hidden" animate="visible">
                <AnimatePresence>
                    {teams.map(team => <TeamCard key={team.id} team={team} />)}
                </AnimatePresence>
            </motion.div>
            <CreateTeamModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onCreate={handleCreateTeam} />
        </>
    );
};

export default TeamsPage;