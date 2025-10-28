/**
 * @file useUserProfile Hook
 * @description Encapsulates all logic for fetching, managing form state, and updating a user's profile.
 * Uses the unified API descriptor system with Call() for consistent backend communication.
 * @version 3.0.0
 */

import { useState, useEffect, useCallback } from 'react';
import { useAppContext } from '@/context/AppContext';
import { useNotifier } from '@/context/NotifierContext';
import { useTranslator } from '@/lib/useTranslator';
import { Call } from '@/lib/apiClient';
import {
    GetMeAPI,
    GetProfileAPI,
    UpdateMeAPI
} from '@/config/api/identity';
import {I18nString, User} from "@/types";

/**
 * Custom hook for managing user profile data — both viewing and editing.
 * Handles fetching profiles (own or others), managing form state, and updating profile info.
 */
export const useUserProfile = (userIdToView: string | null) => {
    const { state: { user: loggedInUser, language }, dispatch } = useAppContext();
    const t = useTranslator(language);
    const notifier = useNotifier();

    // --- STATE MANAGEMENT ---
    const [profile, setProfile] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const [formData, setFormData] = useState<{fullName: I18nString, bio: I18nString, skills: string[]}>({
        fullName: { fa: '', en: '', ar: '' },
        bio: { fa: '', en: '', ar: '' },
        skills: [] as string[],
    });

    // --- SYNC FORM DATA WHEN PROFILE CHANGES ---
    useEffect(() => {
        if (profile) {
            setFormData({
                fullName: profile.fullName || { fa: '', en: '', ar: '' },
                bio: profile.bio || { fa: '', en: '', ar: '' },
                skills: profile.skills || [],
            });
        }
    }, [profile]);

    // --- DATA FETCHING ---
    const fetchProfile = useCallback(async () => {
        if (!userIdToView) {
            setIsLoading(false);
            return;
        }

        setIsLoading(true);
        setError(null);

        try {
            let userProfile: User | null = null;

            if (loggedInUser?.id === userIdToView) {
                // Fetch current user’s profile
                const response = await Call(GetMeAPI);
                userProfile = response.data;
            } else {
                // Fetch another user's public profile
                const response = await Call(GetProfileAPI, {
                    pathParams: {
                        entityType: 'user',
                        handleOrId: userIdToView,
                    },
                });
                userProfile = response.data as User;
            }

            setProfile(userProfile);
        } catch (err) {
            const message = t('errors.fetchProfileFailed');
            setError(message);
            notifier.show({ message, type: 'error' });
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, [userIdToView, loggedInUser?.id, t, notifier]);

    useEffect(() => {
        fetchProfile();
    }, []);

    // --- ACTIONS ---

    /**
     * Updates the currently authenticated user's profile.
     * Automatically syncs updated info to both local and global state.
     */
    const updateProfile = async (): Promise<boolean> => {
        if (!profile) return false;

        try {
            const response = await Call(UpdateMeAPI, { body: formData });
            const updatedUser = response.data;

            setProfile(updatedUser);
            dispatch({ type: 'HYDRATE_STATE', payload: { user: updatedUser } });

            notifier.show({ message: t('profilePage.updateSuccess'), type: 'success' });
            return true;
        } catch (err) {
            notifier.show({ message: t('errors.updateProfileFailed'), type: 'error' });
            console.error(err);
            return false;
        }
    };

    /**
     * Uploads and updates the user's profile picture.
     * @param avatarFile - The new avatar file to upload.
     */
    const uploadProfilePicture = async (avatarFile: File): Promise<boolean> => {
        if (!loggedInUser?.id) {
            notifier.show({ message: t('errors.invalidUser'), type: 'error' });
            return false;
        }

        try {
            const uploadData = new FormData();
            uploadData.append('file', avatarFile);
            uploadData.append('parentEntityType', 'USER');
            uploadData.append('parentEntityId', loggedInUser.id);

            // Assuming you have a `UploadFileAPI`
            const fileResponse: any = await Call({ service: 'CORE', path: '/files', method: 'POST' }, { body: uploadData });

            const fileUrl = fileResponse.data?.fileUrl
                ? `/core${fileResponse.data.fileUrl}`
                : loggedInUser.profilePictureUrl;

            const updateResponse = await Call(UpdateMeAPI, {
                body: { ...formData, profilePictureUrl: fileUrl },
            });

            const updatedUser = updateResponse.data;
            setProfile(updatedUser);
            dispatch({ type: 'HYDRATE_STATE', payload: { user: updatedUser } });
            notifier.show({ message: t('profilePage.updateSuccess'), type: 'success' });

            return true;
        } catch (err) {
            notifier.show({ message: t('errors.uploadFailed'), type: 'error' });
            console.error(err);
            return false;
        }
    };

    /**
     * Resets the form fields back to the original profile data.
     */
    const resetForm = () => {
        if (profile) {
            setFormData({
                fullName: profile.fullName || { fa: '', en: '', ar: '' },
                bio: profile.bio || { fa: '', en: '', ar: '' },
                skills: profile.skills || [],
            });
        }
    };

    return {
        profile,
        isLoading,
        error,
        formData,
        setFormData,
        updateProfile,
        uploadProfilePicture,
        resetForm,
        refresh: fetchProfile,
    };
};
