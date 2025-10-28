'use client';

import React, {Suspense} from "react";
import AuthLayout from "@/components/layout/AuthLayout";
// import {useRouter} from "next/navigation";
// import {usePathname, useRouter} from "next/navigation";

// This layout wraps all pages in the (auth) group
export default function Layout({ children }: { children: React.ReactNode }) {

    // const pathname = usePathname();
    // const router = useRouter();
    //
    // useEffect(() => {
    //     router.replace('/ham-aghaz');
    // }, [router]);


    return (
        <Suspense>
            <AuthLayout>
                {children}
            </AuthLayout>
        </Suspense>
    );
}