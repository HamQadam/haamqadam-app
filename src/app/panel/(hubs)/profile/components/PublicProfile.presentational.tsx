/**
 * @file PublicProfile Component (Presentational)
 * @description A pure presentational component for displaying and editing a user's profile.
 * It is fully controlled by a parent container and has no internal state logic.
 * @version 4.0.0
 */
"use client";

import { ChangeEvent, KeyboardEvent } from 'react';
import { useAppContext } from '@/context/AppContext';
import Icon, { IconName } from '@/components/atoms/Icon';
import SectionCard from '../../../../../components/organisms/cards/SectionCard';
import UserAvatar from '@/components/atoms/UserAvatar';
import { I18nString, User } from '@/types';
import { motion, AnimatePresence } from 'framer-motion';
import React from 'react';
import Button from "@/components/atoms/Button";
import {useTranslator} from "@/lib/useTranslator";

// ============================================================================
// SECTION: Type Definitions
// ============================================================================

export type EditableProfileSection = 'fullName' | 'bio' | 'skills' | null;

export interface ProfileStat {
    icon: IconName;
    value: string | number;
    labelKey: string; // Translation key for the label
}

export interface ProfileFormData {
    fullName: I18nString;
    bio: I18nString;
    skills: string[];
}

export interface PublicProfileProps {
    user: User;
    stats: ProfileStat[];
    formData: ProfileFormData;
    skillInput: string;
    avatarPreview: string | null;
    editingSection: EditableProfileSection;
    isLoading?: boolean;
    onSetEditingSection: (section: EditableProfileSection) => void;
    onFormDataChange: (field: keyof ProfileFormData, value: any) => void;
    onSkillInputChange: (value: string) => void;
    onSkillAdd: () => void;
    onSkillRemove: (skill: string) => void;
    onAvatarChange: (e: ChangeEvent<HTMLInputElement>) => void;
    onSave: (section: EditableProfileSection) => Promise<void>;
    onCancel: () => void;
}

// ============================================================================
// SECTION: Reusable Sub-Components
// ============================================================================

const EditControls = React.memo(({ onSave, onCancel }: { onSave: () => void, onCancel: () => void, section: EditableProfileSection }) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language);
    return (
        <div className="flex justify-end gap-2 mt-4">
            <Button variant="ghost" onClick={onCancel}>{t('actions.cancel')}</Button>
            <Button onClick={() => onSave()}>{t('actions.save')}</Button>
        </div>
    );
});
EditControls.displayName = "EditControls";


// ============================================================================
// SECTION: Main Presentational Component
// ============================================================================

export const PublicProfile = ({
                                  user,
                                  stats,
                                  formData,
                                  skillInput,
                                  avatarPreview,
                                  editingSection,
                                  isLoading,
                                  onSetEditingSection,
                                  onFormDataChange,
                                  onSkillInputChange,
                                  onSkillAdd,
                                  onSkillRemove,
                                  onAvatarChange,
                                  onSave,
                                  onCancel
                              }: PublicProfileProps) => {
    const { state: { language: currentLang } } = useAppContext();
    const t = useTranslator(currentLang);

    const handleSkillKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if ((e.key === ',' || e.key === 'Enter')) {
            e.preventDefault();
            onSkillAdd();
        }
    };

    if (isLoading) {
        return <SectionCard><p>Loading user data...</p></SectionCard>;
    }

    return (
        <div className="space-y-8">
            {/* Profile Header */}
            <SectionCard>
                <div className="flex flex-col md:flex-row items-center gap-6">
                    <div className="relative shrink-0">
                        <UserAvatar user={{ ...user, profilePictureUrl: avatarPreview }} size="lg" className="!w-32 !h-32 text-5xl" />
                        <label htmlFor="avatar-upload" className="absolute bottom-0 right-0 bg-card p-2 rounded-full cursor-pointer shadow-md hover:bg-muted ring-4 ring-card transition-transform hover:scale-110">
                            <Icon name="Camera" className="w-5 h-5" />
                            <input id="avatar-upload" type="file" accept="image/*" className="hidden" onChange={onAvatarChange} />
                        </label>
                    </div>
                    <div className="w-full text-center md:text-start">
                        <AnimatePresence mode="wait">
                            {editingSection === 'fullName' ? (
                                <motion.div key="edit-name" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                                    <input
                                        type="text"
                                        value={formData.fullName[currentLang] || ''}
                                        onChange={(e) => onFormDataChange('fullName', { ...formData.fullName, [currentLang]: e.target.value })}
                                        className="form-input text-4xl font-bold"
                                    />
                                    <EditControls onSave={() => onSave('fullName')} onCancel={onCancel} section="fullName" />
                                </motion.div>
                            ) : (
                                <motion.div key="view-name" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-3 justify-center md:justify-start">
                                    <h2 className="text-4xl font-bold text-foreground">{user.fullName?.[currentLang]}</h2>
                                    <Button variant="ghost" size="icon" onClick={() => onSetEditingSection('fullName')}><Icon name="Pen" className="w-5 h-5" /></Button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                        <p className="text-lg text-muted-foreground mt-1">{user.email}</p>
                        <div className="flex flex-wrap justify-center md:justify-start gap-x-4 gap-y-2 mt-4">
                            {stats.map(stat => (
                                <div key={stat.labelKey} className="flex items-center gap-2 text-muted-foreground">
                                    <Icon name={stat.icon} className="w-5 h-5" />
                                    <span className="font-bold text-foreground">{stat.value}</span>
                                    <span className="text-sm">{t(stat.labelKey)}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </SectionCard>

            {/* Biography Section */}
            <SectionCard>
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold text-foreground">{t('profilePage.bio')}</h3>
                    {editingSection !== 'bio' && <Button variant="ghost" size="icon" onClick={() => onSetEditingSection('bio')}><Icon name="Pen" className="w-5 h-5" /></Button>}
                </div>
                <AnimatePresence mode="wait">
                    {editingSection === 'bio' ? (
                        <motion.div key="edit-bio" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                            <textarea
                                value={formData.bio[currentLang] || ''}
                                onChange={(e) => onFormDataChange('bio', { ...formData.bio, [currentLang]: e.target.value })}
                                className="form-input h-28 w-full"
                                placeholder={t('profilePage.bioPlaceholder')}
                            />
                            <EditControls onSave={() => onSave('bio')} onCancel={onCancel} section="bio" />
                        </motion.div>
                    ) : (
                        <motion.p key="view-bio" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-muted-foreground whitespace-pre-wrap min-h-[50px]">
                            {user.bio?.[currentLang] || t('profilePage.noBio')}
                        </motion.p>
                    )}
                </AnimatePresence>
            </SectionCard>

            {/* Skills Section */}
            <SectionCard>
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold text-foreground">{t('profilePage.skills')}</h3>
                    {editingSection !== 'skills' && <Button variant="ghost" size="icon" onClick={() => onSetEditingSection('skills')}><Icon name="Pen" className="w-5 h-5" /></Button>}
                </div>
                <div className="flex flex-wrap gap-2 min-h-[40px]">
                    <AnimatePresence>
                        {(editingSection === 'skills' ? formData.skills : user.skills)?.map(skill => (
                            <motion.span
                                key={skill}
                                layout
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.5 }}
                                className="role-tag-info rounded-md flex items-center gap-1.5 p-2 text-sm"
                            >
                                {skill}
                                {editingSection === 'skills' && (
                                    <button type="button" onClick={() => onSkillRemove(skill)} className="hover:text-destructive">
                                        <Icon name="X" className="w-3 h-3"/>
                                    </button>
                                )}
                            </motion.span>
                        ))}
                    </AnimatePresence>
                </div>
                {user.skills?.length === 0 && editingSection !== 'skills' && <p className="text-muted-foreground">{t('profilePage.noSkills')}</p>}

                {editingSection === 'skills' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4">
                        <input
                            type="text"
                            value={skillInput}
                            onChange={(e) => onSkillInputChange(e.target.value)}
                            onKeyDown={handleSkillKeyDown}
                            placeholder={t('profilePage.addSkillPlaceholder')}
                            className="form-input"
                        />
                        <EditControls onSave={() => onSave('skills')} onCancel={onCancel} section="skills" />
                    </motion.div>
                )}
            </SectionCard>
        </div>
    );
};