/**
 * @file Layout for all public-facing dynamic entity pages.
 * @description Provides a consistent header and main content area for public views.
 * @version 2.0.0
 */
"use client";

import Icon from "@/components/atoms/Icon";
import Link from "next/link";
import { useAppContext } from "@/context/AppContext";
import Button from "@/components/atoms/Button/Button";
import {useTranslator} from "@/lib/useTranslator";

export default function PublicEntityLayout({
                                               children,
                                           }: {
    children: React.ReactNode;
}) {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language);

    return (
        <div>
            <header className="border-b border-border">
                <div className="container mx-auto px-4 h-20 flex justify-between items-center">
                    <Link href="/" className="flex items-center gap-2">
                        <Icon name="Footprints" className="h-8 w-8 text-primary"/>
                        <span className="text-2xl font-bold gradient-text">{t('appName')}</span>
                    </Link>
                    <Link href="/login">
                        <Button variant="primary">
                            {t('actions.loginToPanel')}
                        </Button>
                    </Link>
                </div>
            </header>
            <main className="container mx-auto px-4 py-8">
                {children}
            </main>
        </div>
    );
}