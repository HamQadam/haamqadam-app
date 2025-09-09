// src/hooks/features/useUserProfile.ts (Optimized Version)
/**
 * @file useUserProfile Hook
 * @description Encapsulates all logic for fetching, managing form state, and updating a user's profile.
 * @version 2.0.0
 */
import { useState, useEffect, useCallback } from 'react';
import { useAppContext } from '@/context/AppContext';
import {User} from '@/types';


export const useUserProfile = (userIdToView: string | null) => {
    const { t, apiClient, dispatch, notifier, state: { user: loggedInUser } } = useAppContext();

    // --- STATE MANAGEMENT ---
    const [profile, setProfile] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [formData, setFormData] = useState<any>({
        fullName: { fa: '', en: '', ar: '' },
        bio: { fa: '', en: '', ar: '' },
        skills: [],
    });

    const [error, setError] = useState<string | null>(null);

    // Sync form data whenever the canonical profile data changes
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
            let userProfile: User;
            // If we are viewing the current logged-in user's profile, use the dedicated 'getMe' endpoint.
            if (loggedInUser?.id === userIdToView) {
                const response = await apiClient.getMe();
                userProfile = response.data;
            } else {
                // Otherwise, use the public profile endpoint.
                const response = await apiClient.getProfile('USER', userIdToView);
                userProfile = response.data;
            }
            setProfile(userProfile);
        } catch (err) {
            setError(t('errors.fetchProfileFailed'));
            notifier.show(t('errors.fetchProfileFailed'), 'error');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, [userIdToView, loggedInUser?.id, apiClient, t, notifier]);

    useEffect(() => {
        fetchProfile();
    }, [fetchProfile]);

    // --- ACTIONS ---
    const updateProfile = async () => {
        if (!profile) return false;
        try {
            const response = await apiClient.updateMe(formData);
            const updatedUser = response.data;
            setProfile(updatedUser); // Update local profile state
            dispatch({ type: 'HYDRATE_STATE', payload: { user: updatedUser } }); // Update global user state
            notifier.show(t('profilePage.updateSuccess'), 'success');
            return true;
        } catch (err: unknown) {
            console.log(err)
            notifier.show(t('errors.updateProfileFailed'), 'error');
            return false;
        }
    };

    const uploadProfilePicture = async (avatarFile: File) => {

        let profilePictureUrl = loggedInUser?.profilePictureUrl;

        if (avatarFile) {
            const uploadData = new FormData();
            uploadData.append('file', avatarFile);
            // The parent entity for a user's avatar is the user itself
            uploadData.append('parentEntityType', 'USER');
            uploadData.append('parentEntityId', loggedInUser!.id);
            const fileResponse = await apiClient.uploadFile(uploadData);
            if (fileResponse.isSuccess) {
                profilePictureUrl = `/core${fileResponse.data?.fileUrl}`;
            }
        }

        const payload = {
            fullName: loggedInUser.fullName,
            bio: loggedInUser.bio,
            skills: loggedInUser.skills,
            profilePictureUrl: profilePictureUrl,
        };

        const updatedUser = await apiClient.updateMe(payload);

        dispatch({ type: "HYDRATE_STATE", payload: { user: updatedUser } });
        notifier.show(t('profilePage.updateSuccess'), 'success');
    }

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
        formData,
        error,
        setFormData,
        updateProfile,
        uploadProfilePicture,
        resetForm,
    };
};