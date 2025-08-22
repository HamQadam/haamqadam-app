/**
 * @file User Profile & Settings Page
 * @version 2.1.0
 * @description A comprehensive page for users to manage their public profile,
 * account settings, and perform sensitive actions. It features a tabbed interface,
 * advanced input components, and aligns with the Ham-Qadam blueprint principles.
 */

"use client";

import { useState, useEffect, FormEvent, ChangeEvent, KeyboardEvent } from 'react';
import { useAppContext } from '@/context/AppContext';
import Icon from '@/components/atoms/Icon';
import LoadingComponent from '@/components/organisms/LoadingComponent';

// It's good practice to move complex sub-sections into their own components,
// but for simplicity, they are included here.

type ProfileTab = 'profile' | 'account' | 'danger';

const ProfilePage = () => {
    // --- Hooks & Context ---
    const { t, state, dispatch, apiClient } = useAppContext();
    const [activeTab, setActiveTab] = useState<ProfileTab>('profile');
    const [isEditMode, setIsEditMode] = useState(false);

    // --- Form State ---
    const [formData, setFormData] = useState({
        fullName: { fa: '', en: '', ar: '' },
        bio: { fa: '', en: '', ar: '' },
        skills: [] as string[],
        socialLinks: { github: '', linkedin: '', twitter: '' },
        // ... add other fields like headline, etc.
    });
    const [avatarFile, setAvatarFile] = useState<File | null>(null);
    const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
    const [skillInput, setSkillInput] = useState('');

    // --- Effects ---
    // Populate form with user data from global state
    useEffect(() => {
        if (state.user) {
            setFormData({
                fullName: state.user.fullName || { fa: '', en: '', ar: '' },
                bio: state.user.bio || { fa: '', en: '', ar: '' },
                skills: state.user.skills || [],
                socialLinks: { github: '', linkedin: '', twitter: '' }
            });
            setAvatarPreview(state.user.profilePictureUrl || null);
        }
    }, [state.user]);

    // --- Handlers ---
    const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        const currentLang = state.language;

        if (name in formData.socialLinks) {
            setFormData(prev => ({ ...prev, socialLinks: { ...prev.socialLinks, [name]: value } }));
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: { ...(prev[name as keyof typeof prev] as object), [currentLang]: value }
            }));
        }
    };

    const handleAvatarChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setAvatarFile(file);
            setAvatarPreview(URL.createObjectURL(file));
        }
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

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const updatedProfileData = { ...formData };

        try {
            // Step 1: Upload avatar if a new one is selected
            if (avatarFile) {
                const uploadData = new FormData();
                uploadData.append('file', avatarFile);
                // The blueprint specifies this endpoint for file uploads [cite: 133]
                const { data: fileData } = await apiClient.post('/files/upload', uploadData);
                (updatedProfileData as any).profilePictureUrl = fileData.url; // Assume API returns the URL
            }

            // Step 2: Update the user profile with all data
            // This endpoint is specified for updating the authenticated user's profile [cite: 85]
            const { data: updatedUser } = await apiClient.put('/me', updatedProfileData);

            dispatch({ type: 'HYDRATE_STATE', payload: {user: updatedUser} });
            // notifier.show(t('profilePage.updateSuccess'), 'success');
            setIsEditMode(false);
        } catch (error) {
            console.error("Failed to update profile", error);
            // notifier.show(t('profilePage.updateError'), 'error');
        }
    };


    // --- Render Logic ---
    if (state.isLoading || !state.user) {
        return <LoadingComponent />;
    }

    const user = state.user;
    const currentLang = state.language;

    const renderPublicProfile = () => (
        <div className="space-y-8">
            {/* Avatar & Basic Info */}
            <div className="flex items-center gap-6">
                <div className="relative">
                    <img
                        src={avatarPreview || `https://ui-avatars.com/api/?name=${user.fullName?.en || 'H'}&size=96`}
                        alt="Avatar"
                        className="w-24 h-24 rounded-full border-4 border-primary object-cover"
                    />
                    {isEditMode && (
                        <label htmlFor="avatar-upload" className="absolute bottom-0 right-0 bg-surface p-2 rounded-full cursor-pointer shadow-md hover:bg-muted">
                            <Icon name="Camera" className="w-5 h-5" />
                            <input id="avatar-upload" type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
                        </label>
                    )}
                </div>
                <div>
                    <h2 className="text-3xl font-bold">{isEditMode ?
                        <input type="text" name="fullName" value={formData.fullName[currentLang] || ''} onChange={handleInputChange} className="form-input text-3xl" />
                        : user.fullName?.[currentLang]}</h2>
                    <p className="text-text-secondary">{user.email}</p>
                </div>
            </div>

            {/* Biography */}
            <div>
                <label className="input-label">{t('profilePage.bio')}</label>
                {isEditMode ? (
                    <textarea name="bio" value={formData.bio[currentLang] || ''} onChange={handleInputChange} className="form-input h-28 mt-1" />
                ) : (
                    <p className="whitespace-pre-wrap mt-1">{user.bio?.[currentLang] || t('profilePage.noBio')}</p>
                )}
            </div>

            {/* Skills */}
            <div>
                <label className="input-label">{t('profilePage.skills')}</label>
                {isEditMode ? (
                    <div className="form-input mt-1 flex flex-wrap items-center gap-2">
                        {formData.skills.map(skill => (
                            <span key={skill} className="tag is-primary">
                                {skill}
                                <button type="button" onClick={() => removeSkill(skill)} className="ml-1.5">
                                    <Icon name="X" className="w-3 h-3"/>
                                </button>
                            </span>
                        ))}
                        <input
                            type="text"
                            value={skillInput}
                            onChange={(e) => setSkillInput(e.target.value)}
                            onKeyDown={handleSkillKeyDown}
                            placeholder={t('profilePage.addSkillPlaceholder')}
                            className="flex-grow bg-transparent focus:outline-none"
                        />
                    </div>
                ) : (
                    <div className="flex flex-wrap gap-2 mt-2">
                        {user.skills && user.skills.length > 0 ?
                            user.skills.map(skill => <span key={skill} className="tag">{skill}</span>)
                            : <p className="text-text-secondary">{t('profilePage.noSkills')}</p>}
                    </div>
                )}
            </div>

            {/* Social Links */}
            <div>
                <h3 className="input-label">{t('profilePage.socialLinks')}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                    {Object.keys(formData.socialLinks).map(key => (
                        <div key={key} className="flex items-center gap-3">
                            <Icon name={key.charAt(0).toUpperCase() + key.slice(1) as any} className="w-5 h-5 text-text-secondary" />
                            {isEditMode ? (
                                <input
                                    type="text"
                                    name={key}
                                    value={formData.socialLinks[key as keyof typeof formData.socialLinks]}
                                    onChange={handleInputChange}
                                    placeholder={`${t('profilePage.linkPlaceholder')} ${key}`}
                                    className="form-input"
                                />
                            ) : (
                                <a href={''} target="_blank" rel="noopener noreferrer" className="link">{t('profilePage.notSet')}</a>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

    // Placeholder for Account Settings tab content
    const renderAccountSettings = () => (
        <div>
            <h2 className="text-2xl font-bold mb-4">{t('profilePage.accountSettings')}</h2>
            <p>{t('profilePage.accountSettingsDesc')}</p>
            {/* Forms for changing email, password, language preferences etc. would go here */}
        </div>
    );
    // Placeholder for Danger Zone tab content
    const renderDangerZone = () => (
        <div className="border border-danger rounded-lg p-6">
            <h2 className="text-2xl font-bold text-danger mb-2">{t('profilePage.dangerZone')}</h2>
            <p className="text-text-secondary mb-6">{t('profilePage.dangerZoneDesc')}</p>
            <button className="danger-button">{t('profilePage.deleteAccount')}</button>
        </div>
    );

    return (
        <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-4xl font-black">{t('sidebar.settings')}</h1>
                {activeTab === 'profile' && (
                    isEditMode ? (
                        <div className="flex items-center gap-4">
                            <button onClick={() => setIsEditMode(false)} className="secondary-button">{t('actions.cancel')}</button>
                            <button type="submit" form="profile-form" className="special-button flex items-center gap-2">
                                <Icon name="Save" className="w-4 h-4"/>
                                {t('actions.save')}
                            </button>
                        </div>
                    ) : (
                        <button onClick={() => setIsEditMode(true)} className="secondary-button flex items-center gap-2">
                            <Icon name="Pen" className="w-4 h-4" />
                            {t('actions.edit')}
                        </button>
                    )
                )}
            </div>

            {/* Tabs */}
            <div className="border-b border-border mb-8">
                <nav className="flex space-x-6" aria-label="Tabs">
                    <button onClick={() => setActiveTab('profile')} className={`tab-button ${activeTab === 'profile' ? 'active' : ''}`}>{t('profilePage.publicProfile')}</button>
                    <button onClick={() => setActiveTab('account')} className={`tab-button ${activeTab === 'account' ? 'active' : ''}`}>{t('profilePage.accountSettings')}</button>
                    <button onClick={() => setActiveTab('danger')} className={`tab-button ${activeTab === 'danger' ? 'active' : ''} !text-danger`}>{t('profilePage.dangerZone')}</button>
                </nav>
            </div>

            {/* Content */}
            <form id="profile-form" onSubmit={handleSubmit}>
                {activeTab === 'profile' && renderPublicProfile()}
            </form>
            {activeTab === 'account' && renderAccountSettings()}
            {activeTab === 'danger' && renderDangerZone()}
        </div>
    );
};

export default ProfilePage;