// src/app/panel/profile/DangerZone.presentational.tsx (Refactored)

"use client";
import { useAppContext } from "@/context/AppContext";
import SectionCard from '../../../../../components/organisms/cards/SectionCard';
import Button from '@/components/atoms/Button';
import { DangerZoneProps } from '@/types/profile';
import {useTranslator} from "@/lib/useTranslator";

const DangerZone = ({ confirmationText, userEmail, onConfirmationTextChange, onDeleteAccount }: DangerZoneProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language);
    const isConfirmationMatch = confirmationText === userEmail;

    return (
        <SectionCard className="border-destructive">
            <h2 className="text-2xl font-bold text-destructive mb-2">{t('settingsPage.danger.title')}</h2>
            <p className="text-muted-foreground mb-6">{t('settingsPage.danger.description')}</p>

            <div className="p-4 bg-destructive/5 rounded-lg">
                <p className="text-sm font-semibold">
                    {t('settingsPage.danger.confirmationPrompt')} <strong className="font-mono text-destructive">{userEmail}</strong> {t('settingsPage.danger.confirmationPrompt2')}
                </p>
                <input
                    type="text"
                    value={confirmationText}
                    onChange={(e) => onConfirmationTextChange(e.target.value)}
                    className="form-input mt-2 border-destructive/50 focus-visible:ring-destructive"
                />
            </div>

            <div className="mt-6 flex justify-end">
                <Button
                    onClick={onDeleteAccount}
                    disabled={!isConfirmationMatch}
                    variant="destructive"
                    iconName="Trash2"
                >
                    {t('settingsPage.danger.deleteButton')}
                </Button>
            </div>
        </SectionCard>
    );
};

export default DangerZone;