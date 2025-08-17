// --- app/profile/page.tsx ---

"use client";

import { useState, useEffect } from 'react';
import {useAppContext, User} from '@/context/AppContext';
import { useRouter } from 'next/navigation';
import Icon from '@/components/atoms/Icon';

const ProfilePage = () => {
    const { t, state, dispatch, apiClient, notifier } = useAppContext();
    const router = useRouter();

    const [isEditMode, setIsEditMode] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [formData, setFormData] = useState({
        fullName: { default: '' },
        bio: { default: '' },
        skills: [] as string[],
    });

    // Protect the route and fetch data
    useEffect(() => {
        if (!state.isAuthenticated && !localStorage.getItem('authToken')) {
            router.push('/login');
            return;
        }

        const fetchProfile = async () => {
            setIsLoading(true);
            try {
                const profileData: User = await apiClient.getProfile() as User;
                // Ensure AppContext is also up-to-date
                dispatch({ type: 'UPDATE_STATE', payload: { user: profileData } });
                setFormData({
                    fullName: profileData.full_name || { default: '' },
                    bio: profileData.bio || { default: '' },
                    skills: profileData.skills || [],
                });
            } catch (error) {
                console.error("Failed to fetch profile:", error);
                // Notifier is handled by API client
            } finally {
                setIsLoading(false);
            }
        };

        fetchProfile();
    }, [state.isAuthenticated, router, apiClient, dispatch]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        if (name === "skills") {
            setFormData(prev => ({ ...prev, skills: value.split(',').map(skill => skill.trim()) }));
        } else {
            setFormData(prev => ({ ...prev, [name]: { default: value } }));
        }
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const updatedProfile: User = await apiClient.updateProfile(formData) as User;
            dispatch({ type: 'UPDATE_STATE', payload: { user: updatedProfile }});
            notifier.show(t('profileUpdateSuccess'), 'success');
            setIsEditMode(false);
        } catch(error) {
            console.error("Failed to update profile", error);
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading && !state.user) {
        return <div className="flex items-center justify-center h-screen"><Icon name="Loader" className="animate-spin h-10 w-10 text-primary" /></div>;
    }

    const user = state.user;
    if (!user) return null; // Or show an error state

    return (
        <div className="container mx-auto p-4 md:p-8 max-w-2xl">
            <div className="bg-card border border-border rounded-lg shadow-md p-6">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-foreground">{t('profileTitle')}</h1>
                    {!isEditMode && (
                        <button onClick={() => setIsEditMode(true)} className="secondary-button text-sm">
                            <Icon name="Pen" className="mr-2 h-4 w-4" />
                            {t('editProfileButton')}
                        </button>
                    )}
                </div>

                {isEditMode ? (
                    // EDIT MODE FORM
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="form-label">{t('fullNamePlaceholder')}</label>
                            <input type="text" name="fullName" value={formData.fullName.default} onChange={handleInputChange} className="form-input" />
                        </div>
                        <div>
                            <label className="form-label">{t('bioPlaceholder')}</label>
                            <textarea name="bio" value={formData.bio.default} onChange={handleInputChange} className="form-input h-24" />
                        </div>
                        <div>
                            <label className="form-label">{t('skillsPlaceholder')}</label>
                            <input type="text" name="skills" value={formData.skills.join(', ')} onChange={handleInputChange} className="form-input" />
                        </div>
                        <div className="flex items-center justify-end gap-4 pt-4">
                            <button type="button" onClick={() => setIsEditMode(false)} className="secondary-button">
                                {t('cancelButton')}
                            </button>
                            <button type="submit" disabled={isLoading} className="primary-button">
                                {isLoading ? <Icon name="Loader" className="animate-spin" /> : t('saveChangesButton')}
                            </button>
                        </div>
                    </form>
                ) : (
                    // VIEW MODE
                    <div className="space-y-4 text-foreground/90">
                        <div>
                            <h3 className="text-sm font-semibold text-text-secondary">{t('fullNamePlaceholder')}</h3>
                            <p>{user.full_name?.default || 'N/A'}</p>
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold text-text-secondary">{t('emailPlaceholder')}</h3>
                            <p>{user.email}</p>
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold text-text-secondary">{t('bioPlaceholder')}</h3>
                            <p className="whitespace-pre-wrap">{user.bio?.default || 'N/A'}</p>
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold text-text-secondary">{t('skillsPlaceholder')}</h3>
                            {user.skills && user.skills.length > 0 ? (
                                <div className="flex flex-wrap gap-2 mt-1">
                                    {user.skills.map(skill => (
                                        <span key={skill} className="badge">{skill}</span>
                                    ))}
                                </div>
                            ) : <p>N/A</p>}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProfilePage;