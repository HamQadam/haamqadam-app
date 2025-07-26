"use client";
// --- components/organisms/LoadingComponent.tsx ---
// A reusable loading spinner component displayed during data fetching.
import {useAppContext} from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";

const LoadingComponent = ({ message }: { message?: string }) => {
    const { t } = useAppContext();

    return (
        <div className="flex justify-center items-center h-full w-full p-8 animate-fade-in bg-transparent">
            <Icon name="Loader" className="w-8 h-8 animate-spin text-indigo-500 mx-2" />
            <span className="text-slate-500 dark:text-slate-400">{message || t('loading')}</span>
        </div>
    );
};

export default LoadingComponent;