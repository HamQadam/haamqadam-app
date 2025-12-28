import useSWR from 'swr';
import apiClient from "@/lib/apiClient";
import {
    CreatePartnershipAPI,
    ListPartnershipsAPI,
    GetPartnershipAPI,
    AcceptPartnershipAPI
} from "@/config/api/partnership";
import { Partnership } from "@/types";

const fetcher = (descriptor: any, params?: any) => apiClient.call(descriptor, params).then(res => res.data);

export const usePartnerships = () => {
    const { data: partnerships, error, isLoading, mutate } = useSWR('partnerships', () => fetcher(ListPartnershipsAPI));

    const createPartnership = async (data: Partial<Partnership>) => {
        const res = await apiClient.call(CreatePartnershipAPI, data);
        await mutate();
        return res;
    };

    return { partnerships, isLoading, isError: error, mutate, actions: { createPartnership } };
};

export const usePartnershipDetail = (partnershipId: string) => {
    const { data: partnership, error, isLoading, mutate } = useSWR(
        partnershipId ? [`partnership`, partnershipId] : null,
        () => fetcher(GetPartnershipAPI, { pathParams: { id: partnershipId } })
    );

    const acceptPartnership = async () => {
        const res = await apiClient.call(AcceptPartnershipAPI, { pathParams: { id: partnershipId } });
        await mutate();
        return res;
    };

    return { partnership, isLoading, isError: error, mutate, actions: { acceptPartnership } };
};