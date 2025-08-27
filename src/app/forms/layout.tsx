'use client';

import React, {Suspense} from "react";
import AuthLayout from "@/components/layout/AuthLayout";
// import {usePathname, useRouter} from "next/navigation";

// This layout wraps all pages in the (auth) group
export default function Layout({ children }: { children: React.ReactNode }) {

    // const pathname = usePathname();
    // const router = useRouter();
    //
    // useEffect(() => {
    //     if (pathname !== '/forms/join') {
    //         // The previous logic was a security risk. This correctly redirects unauthenticated users.
    //         router.replace('/forms/join');
    //         // dispatch({
    //         //     type: 'HYDRATE_STATE',
    //         //     payload: { isAuthenticated: true, authToken: "accessToken", user: {} }
    //         // });
    //     }
    // }, [pathname, router]);

    return (
        <Suspense>
            <AuthLayout>
                {children}
            </AuthLayout>
        </Suspense>
    );
}