/**
 * @file app/(website)/ham-aghaz/page.tsx
 * @version 3.0.0
 * @description Final version of the landing page for "Ham-Aghaz" based on the Puzzle 2.0 model,
 * featuring an interactive learning path tree and updated course details.
 */
"use client";

import { useAppContext } from "@/context/AppContext";
import SectionCard from "@/components/organisms/SectionCard";
import Icon from "@/components/atoms/Icon";
import CountdownTimer from "@/components/molecules/CountdownTimer";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

// --- CHILD COMPONENTS (kept in the same file for simplicity) ---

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

const LearningPathComponent = ({ path }: { path: any }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="bg-card-foreground/5 rounded-xl border border-border overflow-hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="flex justify-between items-center w-full p-4 text-left">
                <div className="flex items-center gap-4">
                    <Icon name={path.icon} className="h-8 w-8 text-primary" />
                    <div>
                        <h3 className="text-xl font-bold text-start text-foreground">{path.title}</h3>
                        <p className="text-muted-foreground text-start">{path.description}</p>
                    </div>
                </div>
                <Icon name={isOpen ? "ChevronUp" : "ChevronDown"} className="h-6 w-6 text-muted-foreground transition-transform flex-shrink-0 ml-4" />
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                        <div className="p-4 border-t border-border space-y-4">
                            {Object.values(path.crash_courses).map((course: any, index: number) => (
                                <div key={index} className="p-4 rounded-lg bg-card border border-border/50">
                                    <h4 className="font-semibold text-lg text-primary flex items-center gap-2"><Icon name="Package" className="h-5 w-5" />{course.title}</h4>
                                    <p className="text-sm text-muted-foreground mt-1 mb-2">مدرسین: {course.instructors}</p>
                                    <div className="pl-4 border-l-2 border-primary/20 space-y-1">
                                        {Object.values(course.sessions).map((session: any, sIndex: number) => (
                                            <p key={sIndex} className="text-card-foreground flex items-center gap-2">
                                                <Icon name="Puzzle" className="h-4 w-4 text-muted-foreground" /> {session.title}
                                            </p>
                                        ))}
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

const HamAghazCoursePage = () => {
    const { t } = useAppContext();
    const [pageState, setPageState] = useState<'before' | 'during' | 'after'>('before');

    // --- DATES CONFIGURATION (UPDATED) ---
    // Registration Start: 20 Shahrivar -> 11 September 2025
    const registrationStartDate = "2025-09-11T09:00:00";
    // Registration End: Day before course starts (22 September 2025)
    const registrationEndDate = "2025-09-22T23:59:59";

    useEffect(() => {
        const now = new Date();
        const start = new Date(registrationStartDate);
        const end = new Date(registrationEndDate);

        if (now < start) setPageState('before');
        else if (now >= start && now <= end) setPageState('during');
        else setPageState('after');
    }, []);

    const renderCountdownSection = () => {
        // ... (countdown logic remains the same as previous version)
        switch (pageState) {
            case 'before':
                return (
                    <SectionCard className="text-center !py-10">
                        <h2 className="text-2xl font-semibold mb-2 text-foreground">{t('ham_aghaz.countdown_starts_in_title')}</h2>
                        <p className="text-muted-foreground mb-6">{t('ham_aghaz.countdown_starts_in_desc')}</p>
                        <CountdownTimer targetDate={registrationStartDate} />
                    </SectionCard>
                );
            case 'during':
                return (
                    <SectionCard className="text-center !py-10 bg-primary/5 border-primary">
                        <h2 className="text-2xl font-semibold mb-2 text-primary">{t('ham_aghaz.registration_open_title')}</h2>
                        <p className="text-muted-foreground mb-6">{t('ham_aghaz.countdown_ends_in_desc')}</p>
                        <CountdownTimer targetDate={registrationEndDate} />
                    </SectionCard>
                );
            case 'after':
                return (
                    <SectionCard className="text-center !py-10">
                        <Icon name="CalendarX" className="mx-auto h-12 w-12 text-muted-foreground" />
                        <h2 className="text-2xl font-semibold mt-4 text-foreground">{t('ham_aghaz.registration_closed_title')}</h2>
                        <p className="text-muted-foreground mt-2">{t('ham_aghaz.registration_closed_desc')}</p>
                    </SectionCard>
                );
            default: return null;
        }
    };

    const howItWorksItems: any[] = Object.values(t('ham_aghaz.how_it_works.items') || {});
    const learningPaths: any[] = Object.values(t('ham_aghaz.learning_paths') || {});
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
                <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">{t('ham_aghaz.subtitle')}</p>
            </motion.header>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="max-w-4xl mx-auto space-y-16"
            >
                {/* --- DYNAMIC COUNTDOWN & CTA --- */}
                {renderCountdownSection()}
                {pageState !== 'after' && (
                    <div className="flex flex-col sm:flex-row justify-center gap-4 -mt-8">
                        <Link href="/forms/hamaqaz-registration" className="btn-special flex gap-2 justify-center items-center btn-lg w-full sm:w-auto">
                            <Icon name="UserPlus" /> {t('ham_aghaz.cta_register')}
                        </Link>
                        <Link href="/forms/hamaqaz-professionals" className="btn-secondary flex gap-2 justify-center items-center btn-lg w-full sm:w-auto">
                            <Icon name="Briefcase" /> {t('ham_aghaz.cta_professionals')}
                        </Link>
                    </div>
                )}

                {/* --- HOW IT WORKS (PUZZLE MODEL) --- */}
                <SectionCard>
                    <h2 className="text-3xl font-bold text-center mb-8 text-foreground">{t('ham_aghaz.how_it_works.title')}</h2>
                    <div className="grid md:grid-cols-3 gap-8 text-center">
                        {howItWorksItems.map((item, index) => (
                            <div key={index}>
                                <div className="text-5xl mb-3">{item.icon}</div>
                                <h3 className="font-bold text-lg text-foreground">{item.title}</h3>
                                <p className="text-muted-foreground mt-1">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </SectionCard>

                {/* --- LEARNING PATHS TREE --- */}
                <SectionCard>
                    <h2 className="text-3xl font-bold text-center mb-8 text-foreground">{t('ham_aghaz.learning_paths_title')}</h2>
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
                            <div key={index} className="text-center w-32">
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

export default HamAghazCoursePage;