/**
 * @file app/(website)/ham-qadam/page.tsx
 * @version 1.0.0
 * @description An informational page explaining the main platform, "Ham-Qadam,"
 * its vision, features, and how programs like "Ham-Aghaz" fit into it.
 */
"use client";

import { useAppContext } from "@/context/AppContext";
import SectionCard from "@/components/organisms/SectionCard";
import Icon from "@/components/atoms/Icon";
import Link from "next/link";
import { motion } from "framer-motion";
import {useTranslator} from "@/lib/useTranslator";

const HamQadamPage = () => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language)

    const features: any[] = Object.values(t('ham_qadam.features.items') || {});

    return (
        <div className="container mx-auto py-16 px-4">
            {/* --- HEADER --- */}
            <motion.header
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-12"
            >
                <Icon name="Users" className="mx-auto h-20 w-20 text-primary mb-4" />
                <h1 className="text-5xl font-extrabold text-foreground tracking-tight">{t('ham_qadam.title')}</h1>
                <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">{t('ham_qadam.subtitle')}</p>
            </motion.header>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="max-w-4xl mx-auto space-y-16"
            >
                {/* --- WHAT IS HAM-QADAM --- */}
                <SectionCard>
                    <h2 className="text-3xl font-bold text-center mb-4 text-foreground">{t('ham_qadam.what_is_it.title')}</h2>
                    <p className="text-center text-card-foreground prose prose-invert max-w-none">
                        {t('ham_qadam.what_is_it.description')}
                    </p>
                </SectionCard>

                {/* --- FEATURES --- */}
                <SectionCard>
                    <h2 className="text-3xl font-bold text-center mb-8 text-foreground">{t('ham_qadam.features.title')}</h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        {features.map((feature, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <Icon name={feature.icon} className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
                                <div>
                                    <h3 className="font-bold text-lg text-foreground">{feature.title}</h3>
                                    <p className="text-muted-foreground mt-1">{feature.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </SectionCard>

                {/* --- CALL TO ACTION --- */}
                <div className="text-center">
                    <h2 className="text-2xl font-semibold mb-2 text-foreground">{t('ham_qadam.cta.title')}</h2>
                    <p className="text-muted-foreground mb-6 max-w-xl mx-auto">{t('ham_qadam.cta.description')}</p>
                    <Link href="/ham-aghaz" className="btn-special btn-lg flex gap-2 justify-center items-center max-w-xs mx-auto">
                        <Icon name="Rocket" /> {t('ham_qadam.cta.button')}
                    </Link>
                </div>
            </motion.div>
        </div>
    );
};

export default HamQadamPage;