// app/panel/settings/profile/DangerZone.tsx
"use client";
import { useState } from 'react';
import { useAppContext } from "@/context/AppContext";
import SectionCard from '@/components/organisms/SectionCard';
import Icon from '@/components/atoms/Icon';

const DangerZone = () => {
    const { t, state } = useAppContext();
    const [confirmationText, setConfirmationText] = useState('');
    const isConfirmationMatch = confirmationText === state.user?.email;

    const handleDeleteAccount = () => {
        if (!isConfirmationMatch) return;
        // apiClient.delete('/users/me');
        alert('Account deleted!');
    };

    return (
        <SectionCard className="border-destructive">
            <h2 className="text-2xl font-bold text-destructive mb-2">{t('settingsPage.danger.title')}</h2>
            <p className="text-muted-foreground mb-6">{t('settingsPage.danger.description')}</p>

            <div className="p-4 bg-destructive/5 rounded-lg">
                <p className="text-sm font-semibold">
                    {t('settingsPage.danger.confirmationPrompt')} <strong className="font-mono text-destructive">{state.user?.email}</strong> {t('settingsPage.danger.confirmationPrompt2')}
                </p>
                <input
                    type="text"
                    value={confirmationText}
                    onChange={(e) => setConfirmationText(e.target.value)}
                    className="form-input mt-2 border-destructive/50 focus-visible:ring-destructive"
                />
            </div>

            <div className="mt-6 flex justify-end">
                <button
                    onClick={handleDeleteAccount}
                    disabled={!isConfirmationMatch}
                    className="btn bg-destructive text-destructive-foreground hover:bg-destructive/90 disabled:bg-muted disabled:text-muted-foreground disabled:cursor-not-allowed flex items-center gap-2"
                >
                    <Icon name="Trash2" className="w-5 h-5"/>
                    {t('settingsPage.danger.deleteButton')}
                </button>
            </div>
        </SectionCard>
    );
};

export default DangerZone;