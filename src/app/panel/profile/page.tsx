// src/app/panel/profile/page.tsx (The Final Container)
"use client";

import { useState, useEffect } from 'react';
import { useAppContext } from '@/context/AppContext';
import { ProfileTab, ProfileFormData } from '@/types/profile';
import ProfilePage from './ProfilePage.presentational';

const ProfileContainer = () => {
    const { t, state, dispatch, notifier } = useAppContext();
    const { user, language: currentLang } = state;

    // --- MAIN TAB STATE ---
    const [activeTab, setActiveTab] = useState<ProfileTab>('profile');

    // --- STATE FOR PUBLIC PROFILE TAB ---
    const [editSection, setEditSection] = useState<'bio' | 'skills' | 'links' | null>(null);
    const [formData, setFormData] = useState<ProfileFormData>({ fullName: {}, bio: {}, skills: [] });
    const [avatarFile, setAvatarFile] = useState<File | null>(null);
    const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
    const [skillInput, setSkillInput] = useState('');

    // --- STATE FOR DANGER ZONE TAB ---
    const [confirmationText, setConfirmationText] = useState('');

    useEffect(() => {
        if (user) {
            setFormData({
                fullName: user.fullName || {},
                bio: user.bio || {},
                skills: user.skills || [],
            });
            setAvatarPreview(user.profilePictureUrl || null);
        }
    }, [user]);

    // --- HANDLERS FOR PUBLIC PROFILE ---
    const handleSaveProfileSection = (section: 'bio' | 'skills' | 'links') => {
        console.log("Saving section:", section, "with data:", formData);
        const updatedUser = { ...user, bio: formData.bio, skills: formData.skills };
        dispatch({ type: 'HYDRATE_STATE', payload: { user: updatedUser } });
        notifier.show(t('profilePage.updateSuccess'), 'success');
        setEditSection(null);
    };

    // ... other handlers for skill input, avatar change, etc. ...

    // --- HANDLERS FOR ACCOUNT SETTINGS ---
    const handleUpdatePassword = (passwords: any) => {
        console.log("Updating password...", passwords);
        notifier.show("Password updated successfully!", "success");
    };

    // --- HANDLERS FOR DANGER ZONE ---
    const handleDeleteAccount = () => {
        if (confirmationText !== user?.email) return;
        console.log("DELETING ACCOUNT...");
        alert('Account deleted!');
    };

    if (!user) return <div>Loading...</div>;

    return (
        <ProfilePage
            activeTab={activeTab}
            onTabChange={setActiveTab}
            publicProfileProps={{
                formData,
                avatarPreview,
                skillInput,
                editSection,
                onFormDataChange: (field, value) => setFormData(prev => ({ ...prev, [field]: value })),
                onAvatarChange: (file) => {
                    setAvatarFile(file);
                    setAvatarPreview(URL.createObjectURL(file));
                },
                onSkillInputChange: setSkillInput,
                onSkillAdd: () => {
                    const newSkill = skillInput.trim();
                    if (newSkill && !formData.skills.includes(newSkill)) {
                        setFormData(prev => ({ ...prev, skills: [...prev.skills, newSkill] }));
                    }
                    setSkillInput('');
                },
                onSkillRemove: (skillToRemove) => {
                    setFormData(prev => ({ ...prev, skills: prev.skills.filter(s => s !== skillToRemove) }));
                },
                onEditSection: setEditSection,
                onSave: handleSaveProfileSection,
            }}
            accountSettingsProps={{
                onUpdatePassword: handleUpdatePassword,
            }}
            dangerZoneProps={{
                confirmationText,
                userEmail: user.email || '',
                onConfirmationTextChange: setConfirmationText,
                onDeleteAccount: handleDeleteAccount,
            }}
        />
    );
};

export default ProfileContainer;