// src/types/profile.ts (New File)
import { I18nString } from '@/types';

export type ProfileTab = 'profile' | 'account' | 'danger';

export interface ProfileFormData {
    fullName: I18nString;
    bio: I18nString;
    skills: string[];
}

// Props for the main layout component
export interface ProfilePageProps {
    activeTab: ProfileTab;
    onTabChange: (tab: ProfileTab) => void;
    // Pass down all data and handlers for the children
    publicProfileProps: PublicProfileProps;
    accountSettingsProps: AccountSettingsProps;
    dangerZoneProps: DangerZoneProps;
}

// Props for the PublicProfile tab
export interface PublicProfileProps {
    formData: ProfileFormData;
    avatarPreview: string | null;
    skillInput: string;
    editSection: 'bio' | 'skills' | 'links' | null;
    onFormDataChange: (field: keyof ProfileFormData, value: any) => void;
    onAvatarChange: (file: File) => void;
    onSkillInputChange: (value: string) => void;
    onSkillAdd: () => void;
    onSkillRemove: (skill: string) => void;
    onEditSection: (section: 'bio' | 'skills' | 'links' | null) => void;
    onSave: (section: 'bio' | 'skills' | 'links') => void;
}

// Props for the AccountSettings tab
export interface AccountSettingsProps {
    // Add props for password form state and handlers as needed
    onUpdatePassword: (passwords: any) => void;
}

// Props for the DangerZone tab
export interface DangerZoneProps {
    confirmationText: string;
    userEmail: string;
    onConfirmationTextChange: (text: string) => void;
    onDeleteAccount: () => void;
}