/**
 * @file Create Team Modal
 * @description A modal for creating a new team, using the generic Modal component.
 * @version 2.0.0
 */
"use client";

import { useState } from 'react';
import { useAppContext } from "@/context/AppContext";
import Modal from '@/components/organisms/Modal';
import { Team, UserSummary } from '@/types';
import UserAvatar from '@/components/atoms/UserAvatar';
import Icon from '@/components/atoms/Icon';
import Button from '@/components/atoms/Button/Button';
import {useTranslator} from "@/lib/useTranslator";

// Mock Data for demonstration until API is connected
const mockUsers: UserSummary[] = [
    { id: 'user-1', fullName: { fa: 'سارا رضایی', en: 'Sara Rezaei' } } as UserSummary,
    { id: 'user-2', fullName: { fa: 'علی محمدی', en: 'Ali Mohammadi' } } as UserSummary,
    { id: 'user-3', fullName: { fa: 'مریم حسینی', en: 'Maryam Hosseini' } } as UserSummary,
];

const CreateTeamModal = ({ isOpen, onClose, onCreate }: { isOpen: boolean; onClose: () => void; onCreate: (newTeam: Team) => void; }) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language)
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [selectedMembers, setSelectedMembers] = useState<UserSummary[]>([]);

    const handleToggleMember = (member: UserSummary) => {
        setSelectedMembers(prev =>
            prev.some(m => m.id === member.id)
                ? prev.filter(m => m.id !== member.id)
                : [...prev, member]
        );
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;
        onCreate({
            id: `team-${Date.now()}`,
            name: { fa: name, en: name, ar: name },
            description: { fa: description, en: description, ar: description },
            members: selectedMembers,
            projectCount: 0,
        } as any);
        // Reset form
        setName('');
        setDescription('');
        setSelectedMembers([]);
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={t('teams.newTeamTitle')}>
            <form onSubmit={handleSubmit}>
                <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
                    <div>
                        <label className="input-label">{t('teams.teamNameLabel')}</label>
                        <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder={t('teams.teamNamePlaceholder')} className="form-input mt-1" required />
                    </div>
                    <div>
                        <label className="input-label">{t('teams.descriptionLabel')}</label>
                        <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="form-input mt-1 h-24" placeholder={t('teams.descriptionPlaceholder')} />
                    </div>
                    <div>
                        <label className="input-label">{t('teams.inviteLabel')}</label>
                        <div className="space-y-2 mt-1 border border-border rounded-lg p-2 max-h-48 overflow-y-auto">
                            {mockUsers.map(user => (
                                <div key={user.id} onClick={() => handleToggleMember(user)} className={`flex items-center justify-between p-2 rounded-md cursor-pointer transition-colors ${selectedMembers.some(m => m.id === user.id) ? 'bg-primary/10' : 'hover:bg-muted'}`}>
                                    <div className="flex items-center gap-3">
                                        <UserAvatar user={user} />
                                        <span className="font-semibold">{user.fullName.fa}</span>
                                    </div>
                                    {selectedMembers.some(m => m.id === user.id) && <Icon name="Check" className="text-primary" />}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <footer className="px-6 py-4 bg-muted/50 flex justify-end gap-2 border-t border-border">
                    <Button type="button" variant="secondary" onClick={onClose}>{t('actions.cancel')}</Button>
                    <Button type="submit" variant="primary">{t('actions.createTeam')}</Button>
                </footer>
            </form>
        </Modal>
    );
};

export default CreateTeamModal;