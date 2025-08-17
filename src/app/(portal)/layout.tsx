'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppContext } from "@/context/AppContext";
import LoadingComponent from "@/components/organisms/LoadingComponent";

const PortalLayout = ({ children }: {
    children: React.ReactNode;
}) => {
    const { state } = useAppContext();
    const router = useRouter();

    useEffect(() => {
        if (!state.isLoading && !state.isAuthenticated) {
            router.push('/login');
        }
    }, [state.isLoading, state.isAuthenticated, router]);

    if (state.isLoading) {
        return <LoadingComponent />;
    }

    if (state.isAuthenticated) {
        return (
            // ساختار صحیح برای اسکرول داخلی
            <div className="h-screen overflow-hidden"> {/* ۱. کانتینر اصلی ارتفاع صفحه را می‌گیرد و اسکرول را قفل می‌کند */}
                <main className="h-full overflow-y-auto p-4 sm:p-6"> {/* ۲. بخش محتوا ارتفاع والد را پر کرده و اسکرول داخلی می‌گیرد */}
                    {children}
                </main>
            </div>
        );
    }

    return null;
}

export default PortalLayout;