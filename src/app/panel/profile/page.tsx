/**
 * @file User Profile Page.
 * Allows the authenticated user to view and update their profile information.
 * @version 2.0.0
 */

"use client";

import { useState, useEffect, FormEvent, ChangeEvent } from 'react';
import { useAppContext } from '@/context/AppContext';
import { User } from '@/types';
import Icon from '@/components/atoms/Icon';
import LoadingComponent from '@/components/organisms/LoadingComponent';
import SectionCard from '@/components/organisms/SectionCard';

const ProfilePage = () => {
    const { t, state, dispatch, apiClient } = useAppContext();

    const [isEditMode, setIsEditMode] = useState(false);
    const [formData, setFormData] = useState({
        fullName: { fa: '', en: '', ar: '' },
        bio: { fa: '', en: '', ar: '' },
        skills: [] as string[],
    });

    // Populate form data when user object is available from context
    useEffect(() => {
        if (state.user) {
            setFormData({
                fullName: state.user.fullName || { fa: '', en: '', ar: '' },
                bio: state.user.bio || { fa: '', en: '', ar: '' },
                skills: state.user.skills || [],
            });
        }
    }, [state.user]);


    const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        const currentLang = state.language;

        if (name === "skills") {
            setFormData(prev => ({ ...prev, skills: value.split(',').map(skill => skill.trim()) }));
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: { ...prev[name as keyof typeof prev], [currentLang]: value }
            }));
        }
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            const updatedProfile = await apiClient.updateMe(formData) as User;
            dispatch({ type: 'UPDATE_STATE', payload: { user: updatedProfile } });
            // notifier.show(t('profileUpdateSuccess'), 'success'); // Assuming notifier is in context
            alert(t('profileUpdateSuccess', { ns: 'fa' }));
            setIsEditMode(false);
        } catch (error) {
            console.error("Failed to update profile", error);
        }
    };

    if (state.isLoading || !state.user) {
        return <LoadingComponent />;
    }

    const user = state.user;
    const currentLang = state.language;

    return (
        <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-black">{t('profile')}</h1>
                {!isEditMode && (
                    <button onClick={() => setIsEditMode(true)} className="secondary-button flex items-center gap-2">
                        <Icon name="Pen" className="h-4 w-4" />
                        {t('edit')}
                    </button>
                )}
            </div>

            <SectionCard>
                {isEditMode ? (
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block mb-2 font-bold text-text-secondary">{t('auth.fullName')}</label>
                            <input type="text" name="fullName" value={formData.fullName[currentLang] || ''} onChange={handleInputChange} className="form-input" />
                        </div>
                        <div>
                            <label className="block mb-2 font-bold text-text-secondary">بیوگرافی</label>
                            <textarea name="bio" value={formData.bio[currentLang] || ''} onChange={handleInputChange} className="form-input h-28" />
                        </div>
                        <div>
                            <label className="block mb-2 font-bold text-text-secondary">مهارت‌ها (با ویرگول جدا کنید)</label>
                            <input type="text" name="skills" value={formData.skills.join(', ')} onChange={handleInputChange} className="form-input" />
                        </div>
                        <div className="flex items-center justify-end gap-4 pt-4 border-t border-border-color">
                            <button type="button" onClick={() => setIsEditMode(false)} className="secondary-button">
                                {t('cancel')}
                            </button>
                            <button type="submit" className="primary-button">
                                {t('save')}
                            </button>
                        </div>
                    </form>
                ) : (
                    <div className="space-y-6">
                        <div className="flex items-center gap-6">
                            <img src={user.profilePictureUrl || `https://ui-avatars.com/api/?name=${user.fullName?.en || 'H'}&background=8b5cf6&color=fff&bold=true`} alt="Avatar" className="w-24 h-24 rounded-full border-4 border-primary"/>
                            <div>
                                <h2 className="text-3xl font-bold">{user.fullName?.[currentLang]}</h2>
                                <p className="text-text-secondary">{user.email}</p>
                            </div>
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold text-text-secondary">بیوگرافی</h3>
                            <p className="whitespace-pre-wrap mt-1">{user.bio?.[currentLang] || 'بیوگرافی ثبت نشده است.'}</p>
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold text-text-secondary">مهارت‌ها</h3>
                            {user.skills && user.skills.length > 0 ? (
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {user.skills.map(skill => (
                                        <span key={skill} className="bg-primary/10 text-primary text-sm font-semibold px-3 py-1 rounded-full">{skill}</span>
                                    ))}
                                </div>
                            ) : <p className="text-text-secondary mt-1">مهارتی ثبت نشده است.</p>}
                        </div>
                    </div>
                )}
            </SectionCard>
        </div>
    );
};

export default ProfilePage;