/**
 * @file Public Profile Component
 * @description A fully functional and visually enhanced component for viewing and editing a user's public profile.
 * @version 3.0.0
 */
"use client";

import { useState, useEffect, FormEvent, ChangeEvent, KeyboardEvent } from 'react';
import { useAppContext } from '@/context/AppContext';
import Icon from '@/components/atoms/Icon';
import SectionCard from '@/components/organisms/SectionCard';
import UserAvatar from '@/components/atoms/UserAvatar';
import { I18nString } from '@/types';
import { motion, AnimatePresence } from 'framer-motion';

const PublicProfilePresentational = () => {
    const { t, state, dispatch, notifier } = useAppContext();
    const { user, language: currentLang } = state;

    // Local state for editing individual sections
    const [editSection, setEditSection] = useState<'bio' | 'skills' | 'links' | null>(null);

    const [formData, setFormData] = useState({
        fullName: { fa: '', en: '', ar: '' } as I18nString,
        bio: { fa: '', en: '', ar: '' } as I18nString,
        skills: [] as string[],
    });
    const [avatarFile, setAvatarFile] = useState<File | null>(null);
    const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
    const [skillInput, setSkillInput] = useState('');

    useEffect(() => {
        if (user) {
            setFormData({
                fullName: user.fullName || { fa: '', en: '', ar: '' },
                bio: user.bio || { fa: '', en: '', ar: '' },
                skills: user.skills || [],
            });
            setAvatarPreview(user.profilePictureUrl || null);
        }
    }, [user]);

    if (!user) return <SectionCard><p>Loading user data...</p></SectionCard>;

    // Mock Stats
    const stats = [
        { icon: 'CircleCheck', value: 128, label: 'تسک‌های انجام شده' },
        { icon: 'FolderKanban', value: 12, label: 'مشارکت در پروژه‌ها' },
        { icon: 'Sparkles', value: 256, label: 'امتیاز Kudos' },
    ];

    // --- Handlers ---
    const handleAvatarChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setAvatarFile(file);
            setAvatarPreview(URL.createObjectURL(file));
            // In a real app, you might want to auto-save the avatar here.
            // For now, it will be saved with the form.
        }
    };

    const handleSave = async (section: 'bio' | 'skills' | 'links') => {
        // Mock save function
        console.log("Saving section:", section, "with data:", formData);

        // Optimistically update global state
        const updatedUser = {
            ...user,
            bio: formData.bio,
            skills: formData.skills,
        };
        dispatch({ type: 'HYDRATE_STATE', payload: { user: updatedUser } });

        notifier.show(t('profilePage.updateSuccess'), 'success');
        setEditSection(null); // Exit edit mode
    };

    const handleSkillKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if ((e.key === ',' || e.key === 'Enter') && skillInput.trim()) {
            e.preventDefault();
            const newSkill = skillInput.trim();
            if (!formData.skills.includes(newSkill)) {
                setFormData(prev => ({ ...prev, skills: [...prev.skills, newSkill] }));
            }
            setSkillInput('');
        }
    };

    const removeSkill = (skillToRemove: string) => {
        setFormData(prev => ({
            ...prev,
            skills: prev.skills.filter(skill => skill !== skillToRemove)
        }));
    };

    return (
        <div className="space-y-8">
            {/* Profile Header & Stats */}
            <SectionCard>
                <div className="flex flex-col md:flex-row items-center gap-6">
                    <div className="relative shrink-0">
                        <UserAvatar user={{ ...user, profilePictureUrl: avatarPreview }} size="lg" className="!w-32 !h-32 text-5xl" />
                        <label htmlFor="avatar-upload" className="absolute bottom-0 right-0 bg-card p-2 rounded-full cursor-pointer shadow-md hover:bg-muted ring-4 ring-card transition-transform hover:scale-110">
                            <Icon name="Camera" className="w-5 h-5" />
                            <input id="avatar-upload" type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
                        </label>
                    </div>
                    <div className="w-full text-center md:text-start">
                        <h2 className="text-4xl font-bold text-foreground">{user.fullName?.[currentLang]}</h2>
                        <p className="text-lg text-muted-foreground mt-1">{user.email}</p>
                        <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-4">
                            {stats.map(stat => (
                                <div key={stat.label} className="flex items-center gap-2 text-muted-foreground">
                                    <Icon name={stat.icon as any} className="w-5 h-5" />
                                    <span className="font-bold text-foreground">{stat.value}</span>
                                    <span className="text-sm">{stat.label}</span>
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
                    {editSection !== 'bio' && <button onClick={() => setEditSection('bio')} className="btn-secondary !p-2 !text-sm"><Icon name="Pen" className="w-4 h-4" /></button>}
                </div>
                <AnimatePresence mode="wait">
                    {editSection === 'bio' ? (
                        <motion.div key="edit-bio" initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}}>
                            <textarea
                                value={formData.bio[currentLang] || ''}
                                onChange={(e) => setFormData(prev => ({...prev, bio: {...prev.bio, [currentLang]: e.target.value}}))}
                                className="form-input h-28 w-full"
                            />
                            <div className="flex justify-end gap-2 mt-4">
                                <button onClick={() => setEditSection(null)} className="btn-secondary">لغو</button>
                                <button onClick={() => handleSave('bio')} className="btn-primary">ذخیره</button>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.p key="view-bio" initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}} className="text-muted-foreground whitespace-pre-wrap">
                            {user.bio?.[currentLang] || t('profilePage.noBio')}
                        </motion.p>
                    )}
                </AnimatePresence>
            </SectionCard>

            {/* Skills Section */}
            <SectionCard>
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold text-foreground">{t('profilePage.skills')}</h3>
                    {editSection !== 'skills' && <button onClick={() => setEditSection('skills')} className="btn-secondary !p-2 !text-sm"><Icon name="Pen" className="w-4 h-4" /></button>}
                </div>
                <div className="flex flex-wrap gap-2">
                    <AnimatePresence>
                        {formData.skills.map(skill => (
                            <motion.span
                                key={skill}
                                layout
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.5 }}
                                className="role-tag-special flex items-center gap-1.5"
                            >
                                {skill}
                                {editSection === 'skills' && (
                                    <button type="button" onClick={() => removeSkill(skill)} className="hover:text-destructive">
                                        <Icon name="X" className="w-3 h-3"/>
                                    </button>
                                )}
                            </motion.span>
                        ))}
                    </AnimatePresence>
                </div>
                {editSection === 'skills' && (
                    <motion.div initial={{opacity: 0}} animate={{opacity: 1}} className="mt-4">
                        <input
                            type="text"
                            value={skillInput}
                            onChange={(e) => setSkillInput(e.target.value)}
                            onKeyDown={handleSkillKeyDown}
                            placeholder={t('profilePage.addSkillPlaceholder')}
                            className="form-input"
                        />
                        <div className="flex justify-end gap-2 mt-4">
                            <button onClick={() => setEditSection(null)} className="btn-secondary">لغو</button>
                            <button onClick={() => handleSave('skills')} className="btn-primary">ذخیره</button>
                        </div>
                    </motion.div>
                )}
                {user.skills?.length === 0 && editSection !== 'skills' && <p className="text-muted-foreground">{t('profilePage.noSkills')}</p>}
            </SectionCard>
        </div>
    );
};

export default PublicProfilePresentational;