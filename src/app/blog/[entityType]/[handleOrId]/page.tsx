/**
 * @file Public Profile Page for dynamic entities (users, teams, projects).
 * Fetches and displays data based on URL parameters.
 * @version 1.0.0
 */

"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useAppContext } from "@/context/AppContext";
import LoadingComponent from "@/components/organisms/LoadingComponent";
import { User, Team, Project } from "@/types"; // Assuming these types exist

type EntityData = User | Team | Project; // Union type for different profiles

const PublicProfilePage = () => {
    const { apiClient } = useAppContext();
    const params = useParams();
    const { entityType, handleOrId } = params;

    const [data, setData] = useState<EntityData | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            if (!entityType || !handleOrId) return;
            try {
                setIsLoading(true);
                const profileData = await apiClient.getProfile(entityType, handleOrId);
                setData(profileData.data as EntityData);
            } catch (error) {
                console.error("Failed to fetch public profile:", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchData();
    }, [apiClient, entityType, handleOrId]);

    if (isLoading) return <LoadingComponent />;
    if (!data) return <div>اطلاعات یافت نشد.</div>;

    // Render different views based on the entity type
    return (
        <div>
            <h1 className="text-4xl font-bold">پروفایل عمومی: {entityType}</h1>
            <pre className="bg-bg-tertiary p-4 rounded-lg mt-4 text-sm whitespace-pre-wrap">
                {JSON.stringify(data, null, 2)}
            </pre>
        </div>
    );
};

export default PublicProfilePage;