// // src/app/panel/profile/PublicProfile.container.tsx
// "use client";
//
// import { useState } from 'react';
// import { useAppContext } from '@/context/AppContext';
// import { useUserProfile } from '@/hooks/features/useUserProfile';
// import {EditableProfileSection, ProfileStat, PublicProfile} from './PublicProfile.presentational';
//
// const PublicProfileContainer = () => {
//     const { state: { user } } = useAppContext();
//
//     // The hook is now the single source of truth for profile data and form state
//     const { profile, isLoading, formData, setFormData, updateProfile, resetForm, uploadProfilePicture } = useUserProfile(user?.id || null);
//
//     const [editingSection, setEditingSection] = useState<EditableProfileSection>(null);
//     const [skillInput, setSkillInput] = useState('');
//     // Avatar state remains here as it's purely UI-related before upload
//     const [avatarPreview, setAvatarPreview] = useState<string | null>(profile?.profilePictureUrl || null);
//
//     const handleSave = async (section: EditableProfileSection) => {
//         console.log(section);
//         const success = await updateProfile();
//         if (success) {
//             setEditingSection(null);
//         }
//     };
//
//     const handleCancel = () => {
//         resetForm();
//         setEditingSection(null);
//     }
//
//     const handleSkillAdd = () => {
//         const newSkill = skillInput.trim();
//         if (newSkill && !formData.skills.includes(newSkill)) {
//             setFormData(prev => ({ ...prev, skills: [...prev.skills, newSkill] }));
//         }
//         setSkillInput('');
//     };
//
//     // ... other handlers like onSkillRemove, onAvatarChange ...
//
//     // Mock stats
//     const stats: ProfileStat[] = [
//         { icon: 'CircleCheck', value: 0, labelKey: 'profilePage.stats.tasksCompleted' },
//         { icon: 'FolderKanban', value: 0, labelKey: 'profilePage.stats.projectContributions' },
//         { icon: 'Sparkles', value: 0, labelKey: 'profilePage.stats.kudosPoints' },
//     ];
//
//     if (isLoading || !profile) {
//         return <p>Loading Profile...</p>; // Or a Skeleton loader
//     }
//
//     return (
//         <PublicProfile
//             user={profile}
//             stats={stats}
//             formData={formData}
//             skillInput={skillInput}
//             avatarPreview={avatarPreview || profile.profilePictureUrl}
//             editingSection={editingSection}
//             onSetEditingSection={setEditingSection}
//             onFormDataChange={(field, value) => setFormData(prev => ({...prev, [field]: value}))}
//             onSkillInputChange={setSkillInput}
//             onSkillAdd={handleSkillAdd}
//             onSkillRemove={(skill) => setFormData(prev => ({ ...prev, skills: prev.skills.filter(s => s !== skill)}))}
//             onAvatarChange={(e) => {
//                 if (e.target.files?.[0]) {
//                     setAvatarPreview(URL.createObjectURL(e.target.files[0]));
//                     uploadProfilePicture(e.target.files[0]);
//                     // Call API to upload avatar here
//                 }
//             }}
//             onSave={handleSave}
//             onCancel={handleCancel}
//         />
//     );
// };
//
// export default PublicProfileContainer;