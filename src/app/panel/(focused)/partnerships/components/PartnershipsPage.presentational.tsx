// src/app/panel/partnerships/PartnershipsPage.presentational.tsx
"use client";
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '@/context/AppContext';
import { Partnership } from '@/types';
import Button from '@/components/atoms/Button';
import PartnershipCard from "../../../../../components/organisms/cards/PartnershipCard";
import {useTranslator} from "@/lib/useTranslator";

interface PartnershipsPageProps {
    partnerships: Partnership[];
    onNewPartnership: () => void;
}

const PartnershipsPage = ({ partnerships, onNewPartnership }: PartnershipsPageProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language);

    return (
        <>
            <header className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-foreground">{t('partnerships.title')}</h1>
                <Button onClick={onNewPartnership} variant="special" iconName="Handshake">{t('partnerships.createButton')}</Button>
            </header>
            <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" variants={{ visible: { transition: { staggerChildren: 0.05 } } }} initial="hidden" animate="visible">
                <AnimatePresence>
                    {partnerships.map(p => <PartnershipCard key={p.id} partnership={p} />)}
                </AnimatePresence>
            </motion.div>
        </>
    );
};
export default PartnershipsPage;