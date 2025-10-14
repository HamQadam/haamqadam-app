// src/app/panel/teams/TeamsPage.presentational.tsx
"use client";
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import Button from '@/components/atoms/Button';
import TeamCard from "../../../../../components/organisms/cards/TeamCard";
import { TeamsPageProps } from '@/types/teams';
import {useTranslator} from "@/lib/useTranslator";

const TeamsPage = ({ teams, onNewTeam }: TeamsPageProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language);
    return (
        <>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-black">{t('sidebar.teams')}</h1>
                <Button onClick={onNewTeam} variant="special" iconName="Plus">{t('teams.newTeam')}</Button>
            </div>
            <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" variants={{ visible: { transition: { staggerChildren: 0.05 } } }} initial="hidden" animate="visible">
                <AnimatePresence>
                    {teams.map(team => <TeamCard key={team.id} team={team} />)}
                </AnimatePresence>
            </motion.div>
        </>
    );
};
export default TeamsPage;