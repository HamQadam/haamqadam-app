/**
 * @file Layout for all public-facing dynamic entity pages.
 * @version 1.0.0
 */
"use client";

import Icon from "@/components/atoms/Icon";
import Link from "next/link";
import { useAppContext } from "@/context/AppContext";

export default function PublicEntityLayout({
                                               children,
                                           }: {
    children: React.ReactNode;
}) {
    const { t } = useAppContext();
    return (
        <div>
            <header className="p-6 flex justify-between items-center border-b border-border-color">
                <Link href="/" className="flex items-center gap-2">
                    <Icon name="SquareKanban" className="h-8 w-8 text-primary"/>
                    <span className="text-2xl font-bold gradient-text">{t('appName')}</span>
                </Link>
                <Link href="/login" className="primary-button px-6 py-2">
                    ورود به پنل
                </Link>
            </header>
            <main className="p-8">
                {children}
            </main>
        </div>
    );
}