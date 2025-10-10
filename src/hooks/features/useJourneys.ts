/**
 * @file useJourneys Hook
 * @description Encapsulates all business logic for the Journeys feature,
 * including fetching the user's active journey, creating new journeys,
 * joining existing ones via invite codes, and reserving a journey prior to sign-up.
 * @version 1.0.0
 */

import { useState, useEffect, useCallback } from 'react';
import { useAppContext } from '@/context/AppContext';
import { Call } from '@/lib/apiClient';
import { useNotifier } from '@/context/NotifierContext';
import { useTranslator } from '@/lib/useTranslator';

import {
    CreateJourneyAPI,
    GetMyJourneyAPI,
    JoinJourneyWithInviteAPI,
    ReserveJourneyAPI,
    CreateJourneyInviteAPI
} from '@/config/api/journey';

import {
    JourneyResponse,
    JourneyCreationRequest,
    JourneyReservationRequest,
    JourneyReservationResponse,
    JourneyInviteResponse
} from '@/types/journey';

/**
 * Custom hook providing all journey-related actions and state management.
 */
export const useJourneys = () => {
    const { state: { language } } = useAppContext();
    const t = useTranslator(language);
    const notifier = useNotifier();

    // --- STATE MANAGEMENT ---
    const [myJourney, setMyJourney] = useState<JourneyResponse | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [inviteInfo, setInviteInfo] = useState<JourneyInviteResponse | null>(null);
    const [reservation, setReservation] = useState<JourneyReservationResponse | null>(null);

    // --- DATA FETCHING ---
    /**
     * Fetches the authenticated user's current journey (if any).
     */
    const fetchMyJourney = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await Call(GetMyJourneyAPI);
            setMyJourney(response.data);
        } catch (err) {
            const message = (err as Error).message || t('errors.fetchJourneyFailed');
            setError(message);
            notifier.show({ message, type: 'error' });
        } finally {
            setIsLoading(false);
        }
    }, [t, notifier]);

    // Automatically fetch user's journey on mount
    useEffect(() => {
        fetchMyJourney();
    }, [fetchMyJourney]);

    // --- ACTIONS ---

    /**
     * Creates a new journey for the authenticated user.
     * @param data - Journey creation payload.
     * @returns Promise resolving to true on success.
     */
    const createJourney = async (data: JourneyCreationRequest): Promise<boolean> => {
        setIsLoading(true);
        try {
            const response = await Call(CreateJourneyAPI, { body: data });
            setMyJourney(response.data);
            notifier.show({ message: t('journeys.createSuccess'), type: 'success' });
            return true;
        } catch (err) {
            const message = (err as Error).message || t('errors.createJourneyFailed');
            notifier.show({ message, type: 'error' });
            return false;
        } finally {
            setIsLoading(false);
        }
    };

    /**
     * Joins a journey using an invite code.
     * @param inviteCode - The invitation code received.
     * @returns Promise resolving to true on success.
     */
    const joinJourney = async (inviteCode: string): Promise<boolean> => {
        setIsLoading(true);
        try {
            const response = await Call(JoinJourneyWithInviteAPI, { pathParams: { inviteCode } });
            setMyJourney(response.data);
            notifier.show({ message: t('journeys.joinSuccess'), type: 'success' });
            return true;
        } catch (err) {
            const message = (err as Error).message || t('errors.joinJourneyFailed');
            notifier.show({ message, type: 'error' });
            return false;
        } finally {
            setIsLoading(false);
        }
    };

    /**
     * Creates an invite link for the current journey.
     * @param journeyId - The journey ID for which to create an invite.
     * @param email - Optional email to send a direct invitation.
     */
    const createInvite = async (journeyId: string, email?: string): Promise<JourneyInviteResponse | null> => {
        try {
            const response = await Call(CreateJourneyInviteAPI, {
                pathParams: { journeyId },
                body: email ? { email } : {},
            });
            setInviteInfo(response.data);
            notifier.show({ message: t('journeys.inviteCreated'), type: 'success' });
            return response.data;
        } catch (err) {
            const message = (err as Error).message || t('errors.createInviteFailed');
            notifier.show({ message, type: 'error' });
            return null;
        }
    };

    /**
     * Reserves a journey handle before signing up (for anonymous users).
     * @param data - Reservation payload.
     */
    const reserveJourney = async (data: JourneyReservationRequest): Promise<boolean> => {
        setIsLoading(true);
        try {
            const response = await Call(ReserveJourneyAPI, { body: data });
            setReservation(response.data);
            notifier.show({ message: t('journeys.reserveSuccess'), type: 'success' });
            return true;
        } catch (err) {
            const message = (err as Error).message || t('errors.reserveJourneyFailed');
            notifier.show({ message, type: 'error' });
            return false;
        } finally {
            setIsLoading(false);
        }
    };

    return {
        // --- STATE ---
        myJourney,
        inviteInfo,
        reservation,
        isLoading,
        error,

        // --- ACTIONS ---
        createJourney,
        joinJourney,
        createInvite,
        reserveJourney,
        refresh: fetchMyJourney,
    };
};

export default useJourneys;
