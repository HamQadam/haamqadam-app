/**
 * @file app/(website)/ham-aghaz/page.tsx
 * @version 5.0.0
 * @description Landing page for "Ham-Aghaz," the seasonal onboarding program for the Ham-Qadam ecosystem.
 * Lists the specific courses and learning paths available for the current season.
 */
"use client";

import { useAppContext } from "@/context/AppContext";
import SectionCard from "../../../components/organisms/cards/SectionCard";
import Icon from "@/components/atoms/Icon";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useTranslator } from "@/lib/useTranslator";

// --- CHILD COMPONENTS ---

const FAQItem = ({ item }: { item: { q: string; a: string } }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border-b border-border">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex justify-between items-center w-full py-4 text-left"
            >
                <h3 className="font-semibold text-foreground text-start">{item.q}</h3>
                <Icon name={isOpen ? "ChevronUp" : "ChevronDown"} className="h-5 w-5 text-muted-foreground transition-transform flex-shrink-0 ml-4" />
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="pb-4 prose prose-invert max-w-none text-card-foreground text-start"
                             dangerouslySetInnerHTML={{ __html: item.a }} />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

// This component displays a learning path and its associated courses/modules for the season.
const LearningPathComponent = ({ path }: { path: any }) => {
    const [isOpen, setIsOpen] = useState(false);
    // A path is considered a placeholder if it has no defined courses.
    const isPlaceholder = Object.keys(path.courses || {}).length === 0;

    return (
        <div className={`bg-card-foreground/5 rounded-xl border border-border overflow-hidden ${isPlaceholder ? 'opacity-60' : ''}`}>
            <button onClick={() => !isPlaceholder && setIsOpen(!isOpen)} className={`flex justify-between items-center w-full p-4 text-left ${isPlaceholder ? 'cursor-not-allowed' : ''}`}>
                <div className="flex items-center gap-4">
                    <Icon name={path.icon} className="h-8 w-8 text-primary" />
                    <div>
                        <h3 className="text-xl font-bold text-start text-foreground">{path.title}</h3>
                        <p className="text-muted-foreground text-start">{path.description}</p>
                    </div>
                </div>
                {!isPlaceholder && <Icon name={isOpen ? "ChevronUp" : "ChevronDown"} className="h-6 w-6 text-muted-foreground transition-transform flex-shrink-0 ml-4" />}
            </button>
            <AnimatePresence>
                {isOpen && !isPlaceholder && (
                    <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                        <div className="p-4 border-t border-border space-y-3">
                            {Object.values(path.courses).map((course: any, index: number) => (
                                <div key={index} className="p-3 rounded-lg bg-card border border-border/50 flex items-start gap-3">
                                    <Icon name="PackageCheck" className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                                    <div>
                                        <h4 className="font-semibold text-md text-foreground">{course.title}</h4>
                                        <p className="text-sm text-muted-foreground">{course.details}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

// --- MAIN PAGE COMPONENT ---

const HamAghazPage = () => {
    const { state: { language } } = useAppContext();
    const t = useTranslator(language);

    const learningPaths: any[] = Object.values(t('ham_aghaz.learning_paths.items') || {});
    const instructors: any[] = Object.values(t('ham_aghaz.instructors.profiles') || {});
    const faqItems: any[] = Object.values(t('ham_aghaz.faq.items') || {});

    return (
        <div className="container mx-auto py-16 px-4">
            {/* --- HEADER --- */}
            <motion.header
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-12"
            >
                <Icon name="Rocket" className="mx-auto h-20 w-20 text-primary mb-4" />
                <h1 className="text-5xl font-extrabold text-foreground tracking-tight">{t('ham_aghaz.title')}</h1>
                <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground" dangerouslySetInnerHTML={{ __html: t('ham_aghaz.subtitle') }} />
            </motion.header>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="max-w-4xl mx-auto space-y-16"
            >
                {/* --- REGISTRATION CTA --- */}
                <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
                    <Link href="/forms/register" className="btn-special flex gap-2 justify-center items-center btn-lg w-full sm:w-auto">
                        <Icon name="UserPlus" /> {t('ham_aghaz.cta_register')}
                    </Link>
                    <Link href="/forms/hamaqaz-professionals" className="btn-secondary flex gap-2 justify-center items-center btn-lg w-full sm:w-auto">
                        <Icon name="Briefcase" /> {t('ham_aghaz.cta_professionals')}
                    </Link>
                </div>

                {/* --- LEARNING PATHS (SEASONAL COURSES) --- */}
                <SectionCard>
                    <h2 className="text-3xl font-bold text-center mb-8 text-foreground">{t('ham_aghaz.learning_paths.title')}</h2>
                    <div className="space-y-4">
                        {learningPaths.map((path, index) => (
                            <LearningPathComponent key={index} path={path} />
                        ))}
                    </div>
                </SectionCard>

                {/* --- INSTRUCTORS --- */}
                <SectionCard>
                    <h2 className="text-3xl font-bold text-center mb-8 text-foreground">{t('ham_aghaz.instructors.title')}</h2>
                    <div className="flex flex-wrap justify-center gap-8">
                        {instructors.map((instructor, index) => (
                            <div key={index} className="text-center w-36">
                                <img src={instructor.imageUrl} alt={instructor.name} className="w-24 h-24 rounded-full mx-auto mb-4 object-cover" />
                                <h3 className="font-bold text-lg text-foreground">{instructor.name}</h3>
                            </div>
                        ))}
                    </div>
                </SectionCard>

                {/* --- FAQ --- */}
                <SectionCard>
                    <h2 className="text-3xl font-bold text-center mb-8 text-foreground">{t('ham_aghaz.faq.title')}</h2>
                    <div className="space-y-2">
                        {faqItems.map((item, index) => (
                            <FAQItem key={index} item={item} />
                        ))}
                    </div>
                </SectionCard>
            </motion.div>
        </div>
    );
};

export default HamAghazPage;