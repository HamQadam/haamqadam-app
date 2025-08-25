import React, {Suspense} from "react";
import AuthLayout from "@/components/layout/AuthLayout";

// This layout wraps all pages in the (auth) group
export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <Suspense>
            <AuthLayout>
                {children}
            </AuthLayout>
        </Suspense>
    );
}