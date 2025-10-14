// src/app/panel/profile/page.tsx (The Final Container)
"use client";

import {useEffect, useState} from 'react';
import { useAppContext } from '@/context/AppContext';
import { ProfileTab, ProfileFormData } from '@/types/profile';
import ProfilePage from './components/ProfilePage.presentational';
import {useNotifier} from "@/context/NotifierContext";
import {useUserProfile} from "@/hooks/features/useProfile";

const ProfileContainer = () => {
    const { state } = useAppContext();
    const notifier = useNotifier();
    const { user } = state;

    // --- All profile data and logic now comes from our new hook! ---
    const { profile, updateProfile } = useUserProfile(user?.id || null);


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


    // Sync local form data when the profile data is loaded from the hook
    useEffect(() => {
        if (profile) {
            setFormData({
                fullName: profile.fullName || {},
                bio: profile.bio || {},
                skills: profile.skills || [],
            });
        }
    }, [profile]);


    // --- HANDLERS ---
    const handleSaveProfileSection = async (section: 'bio' | 'skills') => {
        console.log(section);
        console.log(avatarFile)
        const success = await updateProfile();
        if (success) {
            // setEditSection(null); // Exit edit mode only on successful save
        }
    };


    // ... other handlers for skill input, avatar change, etc. ...

    // --- HANDLERS FOR ACCOUNT SETTINGS ---
    const handleUpdatePassword = (passwords: any) => {
        console.log("Updating password...", passwords);
        notifier.show({message: "Password updated successfully!", type: "success"});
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