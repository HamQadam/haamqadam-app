/**
 * @file app/panel/profile/PublicProfile.tsx
 * @version 2.0.0
 * @description A fully functional component for viewing and editing a user's public profile,
 * including avatar uploads, skill management, and personal details.
 */
"use client";

import { useState, useEffect, FormEvent, ChangeEvent, KeyboardEvent } from 'react';
import { useAppContext } from '@/context/AppContext';
import Icon from '@/components/atoms/Icon';
import SectionCard from '@/components/organisms/SectionCard';
import UserAvatar from '@/components/atoms/UserAvatar';
import { I18nString } from '@/types';

const PublicProfile = () => {
    const { t, state, dispatch, apiClient, notifier } = useAppContext();
    const [isEditMode, setIsEditMode] = useState(false);

    // --- Form State ---
    const [formData, setFormData] = useState({
        fullName: { fa: '', en: '', ar: '' } as I18nString,
        bio: { fa: '', en: '', ar: '' } as I18nString,
        skills: [] as string[],
        // socialLinks:  string[]
    });
    const [avatarFile, setAvatarFile] = useState<File | null>(null);
    const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
    const [skillInput, setSkillInput] = useState('');
    // const [isSubmitting, setIsSubmitting] = useState(false);

    // --- Effects ---
    useEffect(() => {
        if (state.user) {
            setFormData({
                fullName: state.user.fullName || { fa: '', en: '', ar: '' },
                bio: state.user.bio || { fa: '', en: '', ar: '' },
                skills: state.user.skills || [],
                // socialLinks:  []
            });
            setAvatarPreview(state.user.profilePictureUrl || null);
        }
    }, [state.user]);

    // --- Handlers ---
    const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: { ...(prev[name as 'fullName' | 'bio']), [state.language]: value }
        }));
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

    // Handlers for dynamic social links
    // const handleSocialLinkChange = (index: number, field: 'service' | 'url', value: string) => {
    //     const newLinks = [...formData.socialLinks];
    //     newLinks[index][field] = value;
    //     setFormData(prev => ({ ...prev, socialLinks: newLinks }));
    // };
    // const addSocialLink = () => {
    //     setFormData(prev => ({ ...prev, socialLinks: [...prev.socialLinks, { service: '', url: '' }] }));
    // };
    // const removeSocialLink = (index: number) => {
    //     const newLinks = formData.socialLinks.filter((_, i) => i !== index);
    //     setFormData(prev => ({ ...prev, socialLinks: newLinks }));
    // };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // setIsSubmitting(true);
        try {
            let profilePictureUrl = state.user?.profilePictureUrl;

            if (avatarFile) {
                const uploadData = new FormData();
                uploadData.append('file', avatarFile);
                // The parent entity for a user's avatar is the user itself
                uploadData.append('parentEntityType', 'USER');
                uploadData.append('parentEntityId', state.user!.id);
                const fileResponse = await apiClient.uploadFile(uploadData);
                profilePictureUrl =  process.env.NEXT_PUBLIC_CORE_BASE_PATH + fileResponse.data.fileUrl;
            }

            const payload = {
                fullName: formData.fullName,
                bio: formData.bio,
                skills: formData.skills,
                profilePictureUrl: profilePictureUrl,
            };

            const updatedUser = await apiClient.updateMe(payload);

            dispatch({ type: "HYDRATE_STATE", payload: { user: updatedUser.data } });
            notifier.show(t('profilePage.updateSuccess'), 'success');
            setIsEditMode(false);
        } catch (error) {
            console.error("Failed to update profile", error);
        } finally {
            // setIsSubmitting(false);
        }
    };

    if (!state.user) return <SectionCard><p>Loading user data...</p></SectionCard>;

    const user = state.user;
    const currentLang = state.language;

    return (
        <SectionCard>
            <form id="profile-form" onSubmit={handleSubmit}>
                {/* Header */}
                <div className="flex flex-wrap justify-between items-center mb-8 gap-4">
                    <div>
                        <h2 className="text-2xl font-bold">{t('settingsPage.profile.title')}</h2>
                        <p className="text-muted-foreground">{t('settingsPage.profile.description')}</p>
                    </div>
                    {isEditMode ? (
                        <div className="flex items-center gap-4">
                            <button type="button" onClick={() => setIsEditMode(false)} className="btn-secondary">{t('actions.cancel')}</button>
                            <button type="submit" className="btn-primary flex items-center gap-2">
                                <Icon name="Save" className="w-4 h-4"/>
                                {t('actions.save')}
                            </button>
                        </div>
                    ) : (
                        <button type="button" onClick={() => setIsEditMode(true)} className="btn-secondary flex items-center gap-2">
                            <Icon name="Pen" className="w-4 h-4" />
                            {t('actions.edit')}
                        </button>
                    )}
                </div>

                {/* Main Content */}
                <div className="space-y-8">
                    {/* Avatar & Basic Info */}
                    <div className="flex items-center gap-6">
                        <div className="relative shrink-0">
                            <UserAvatar user={isEditMode ? { ...user, profilePictureUrl: avatarPreview } : user} size="lg" />
                            {isEditMode && (
                                <label htmlFor="avatar-upload" className="absolute bottom-0 right-0 bg-card p-2 rounded-full cursor-pointer shadow-md hover:bg-muted ring-2 ring-background">
                                    <Icon name="Camera" className="w-5 h-5" />
                                    <input id="avatar-upload" type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
                                </label>
                            )}
                        </div>
                        <div className="w-full">
                            {isEditMode ? (
                                <input type="text" name="fullName" value={formData.fullName[currentLang] || ''} onChange={handleInputChange} className="form-input text-2xl font-bold" />
                            ) : (
                                <h3 className="text-3xl font-bold">{user.fullName?.[currentLang]}</h3>
                            )}
                            <p className="text-muted-foreground">{user.email}</p>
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
                                    <span key={skill} className="role-tag-special flex items-center gap-1.5">
                                        {skill}
                                        <button type="button" onClick={() => removeSkill(skill)} className="hover:text-destructive">
                                            <Icon name="X" className="w-3 h-3"/>
                                        </button>
                                    </span>
                                ))}
                                <input type="text" value={skillInput} onChange={(e) => setSkillInput(e.target.value)} onKeyDown={handleSkillKeyDown} placeholder={t('profilePage.addSkillPlaceholder')} className="flex-grow bg-transparent focus:outline-none p-1"/>
                            </div>
                        ) : (
                            <div className="flex flex-wrap gap-2 mt-2">
                                {user.skills?.length > 0 ? user.skills.map(skill => <span key={skill} className="role-tag">{skill}</span>) : <p className="text-muted-foreground">{t('profilePage.noSkills')}</p>}
                            </div>
                        )}
                    </div>

                    {/* Social Links */}
                    <div>
                        <h3 className="input-label">{t('profilePage.socialLinks')}</h3>
                        <div className="space-y-3 mt-2">
                            {isEditMode ? (
                                <>
                                    {/*{formData.socialLinks.map((link, index) => (*/}
                                    {/*    <div key={index} className="flex items-center gap-3">*/}
                                    {/*        <input type="text" placeholder="e.g. GitHub" value={link.service} onChange={(e) => handleSocialLinkChange(index, 'service', e.target.value)} className="form-input w-1/3"/>*/}
                                    {/*        <input type="url" placeholder="https://..." value={link.url} onChange={(e) => handleSocialLinkChange(index, 'url', e.target.value)} className="form-input w-2/3"/>*/}
                                    {/*        <button type="button" onClick={() => removeSocialLink(index)} className="btn bg-destructive/10 text-destructive hover:bg-destructive/20 !p-2">*/}
                                    {/*            <Icon name="Trash2" className="w-5 h-5"/>*/}
                                    {/*        </button>*/}
                                    {/*    </div>*/}
                                    {/*))}*/}
                                    {/*<button type="button" onClick={addSocialLink} className="btn-secondary !text-sm !py-1 !px-3">{t('profilePage.addLink')}</button>*/}
                                </>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {user.skills?.length > 0 ? user.skills.map((link, index) => (
                                        <a key={index} href={link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 group">
                                            <Icon name="Link" className="w-5 h-5 text-muted-foreground"/>
                                            <div>
                                                <p className="font-semibold text-foreground group-hover:text-primary transition-colors">{link}</p>
                                                <p className="text-sm text-muted-foreground truncate group-hover:text-primary/80">{link}</p>
                                            </div>
                                        </a>
                                    )) : <p className="text-muted-foreground">{t('profilePage.noLinks')}</p>}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </form>
        </SectionCard>
    );
};

export default PublicProfile;