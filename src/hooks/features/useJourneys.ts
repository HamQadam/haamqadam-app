import useSWR from 'swr';
import apiClient from "@/lib/apiClient";
import {
    CreateJourneyAPI,
    GetMyJourneyAPI,
    GetJourneyByIdAPI,
    CreateJourneyInviteAPI,
    JoinJourneyWithInviteAPI,
    ReserveJourneyAPI,
    UpdateJourneyAPI
} from "@/config/api/journey";
import { JourneyCreationRequest, JourneyInviteRequest, JourneyReservationRequest, JourneyUpdateRequest } from "@/types/journey";

const fetcher = (descriptor: any, params?: any) => apiClient.call(descriptor, params).then(res => res.data);

export const useJourneys = () => {
    const { data: myJourney, error, isLoading, mutate } = useSWR('my-journey', () => fetcher(GetMyJourneyAPI));

    const createJourney = async (data: JourneyCreationRequest) => {
        const res = await apiClient.call(CreateJourneyAPI, data);
        await mutate();
        return res;
    };

    const joinWithInvite = async (inviteCode: string) => {
        const res = await apiClient.call(JoinJourneyWithInviteAPI, { pathParams: { inviteCode } });
        await mutate();
        return res;
    };

    const reserveJourney = async (data: JourneyReservationRequest) => {
        return await apiClient.call(ReserveJourneyAPI, data);
    };

    return {
        myJourney,
        isLoading,
        isError: error,
        mutate,
        actions: { createJourney, joinWithInvite, reserveJourney }
    };
};

export const useJourneyDetail = (journeyId: string) => {
    const { data: journey, error, isLoading, mutate } = useSWR(
        journeyId ? [`journey`, journeyId] : null,
        () => fetcher(GetJourneyByIdAPI, { pathParams: { journeyId } })
    );

    const updateJourney = async (data: JourneyUpdateRequest) => {
        const res = await apiClient.call(UpdateJourneyAPI, { pathParams: { journeyId }, ...data });
        await mutate();
        return res;
    };

    const createInvite = async (data: Partial<JourneyInviteRequest>) => {
        return await apiClient.call(CreateJourneyInviteAPI, { pathParams: { journeyId }, ...data });
    };

    return {
        journey,
        isLoading,
        isError: error,
        mutate,
        actions: { updateJourney, createInvite }
    };
};