/**
 * @file app/(website)/courses/page.tsx
 * @version 1.0.3
 * @description A dynamic page to display and filter available courses and events,
 * now with the ability to register and deregister.
 */
"use client";

import { useAppContext } from "@/context/AppContext";
import SectionCard from "../../../../components/organisms/cards/SectionCard";
import Icon from "@/components/atoms/Icon";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useMemo, useEffect } from "react";
import { CourseListResponseDTO, CourseDetailResponseDTO, CoursePath } from "@/types/lms";
import { UserResponseDTO } from '@/types/identity';
import UserAvatar from "@/components/atoms/UserAvatar";
import Button from "@/components/atoms/Button";
import Modal from "../../../../components/organisms/modals/Modal";
import {useTranslator} from "@/lib/useTranslator";
import {useNotifier} from "@/context/NotifierContext";

// --- Sub-components ---
const CourseCard = ({ course, onRegisterClick, onDeregisterClick, onViewDetailsClick }: { course: CourseListResponseDTO, onRegisterClick: () => void, onDeregisterClick: () => void, onViewDetailsClick: () => void }) => {
    const { state } = useAppContext();
    const t = useTranslator(state.language);

    const currentLanguage = state.language;

    const getFullName = (user: UserResponseDTO) => {
        const fullName = user.fullName as { en: string; fa: string; ar: string };
        return fullName?.[currentLanguage] || fullName?.fa || user.fullName;
    };

    // Check if the current user is a participant
    const isParticipant = course.participantsCount > 0; // A simplified check since we don't have the full list in the list DTO
    // In a real application, you would check against the full list of participants or get a boolean from the API
    // For now, we'll use a placeholder logic. You might need to add a `isUserRegistered` field to your DTO.

    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="h-full"
        >
            <SectionCard className="h-full flex flex-col group hover:border-primary transition-colors">
                <header className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold text-foreground">{course.title}</h3>
                    <div className="flex flex-col items-end">
                        <div className="flex items-center gap-2">
                            <UserAvatar user={course.instructor as any} size="sm" />
                            <span className="font-medium text-muted-foreground">{getFullName(course.instructor) as any}</span>
                        </div>
                    </div>
                </header>
                <div className="flex-grow space-y-4">
                    <p className="text-sm text-muted-foreground">{course.introText}</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Icon name="Calendar" className="w-4 h-4" />
                        <span>{course.dateTime}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Icon name="Users" className="w-4 h-4" />
                        <span>{t('courses.participants', { count: course.participantsCount })}</span>
                    </div>
                </div>
                <footer className="mt-6 flex justify-between">
                    <Button variant="secondary" onClick={onViewDetailsClick} className="!p-2 !text-sm">{t('courses.viewDetails')}</Button>
                    {isParticipant ? (
                        <Button variant="destructive" onClick={onDeregisterClick} className="!p-2 !text-sm">{t('courses.deregister')}</Button>
                    ) : (
                        <Button variant="special" onClick={onRegisterClick} className="!p-2 !text-sm">{t('courses.register')}</Button>
                    )}
                </footer>
            </SectionCard>
        </motion.div>
    );
};

const CourseDetailsModal = ({ isOpen, onClose, course }: { isOpen: boolean, onClose: () => void, course: CourseDetailResponseDTO | null }) => {
    const { state } = useAppContext();
    const t = useTranslator(state.language);

    const currentLanguage = state.language;
    if (!course) return null;

    const getFullName = (user: UserResponseDTO) => {
        const fullName = user.fullName as { en: string; fa: string; ar: string };
        return fullName?.[currentLanguage] || fullName?.fa || user.fullName;
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={course.title}>
            <div className="p-6 space-y-6">
                <div className="space-y-2">
                    <h3 className="font-bold text-lg">{t('courses.card.details')}</h3>
                    <p><span className="font-semibold">{t('courses.card.instructorLabel')}:</span> {getFullName(course.instructor) as any}</p>
                    <p><span className="font-semibold">{t('courses.card.dateLabel')}:</span> {course.dateTime}</p>
                    <p><span className="font-semibold">{t('courses.card.locationLabel')}:</span> {course.location}</p>
                </div>
                <div className="space-y-2">
                    <h3 className="font-bold text-lg">{t('courses.card.introText')}</h3>
                    <p className="text-muted-foreground">{course.introText}</p>
                </div>
                <div className="space-y-2">
                    <h3 className="font-bold text-lg">{t('courses.card.participants')}</h3>
                    <div className="flex flex-wrap gap-2">
                        {course.participants.map(p => (
                            <span key={p.id} className="role-tag role-tag-info">{getFullName(p) as any}</span>
                        ))}
                    </div>
                </div>
            </div>
            <footer className="p-6 border-t border-border flex justify-end">
                <Button onClick={onClose} variant="secondary">{t('common.close')}</Button>
            </footer>
        </Modal>
    );
};

// --- MAIN PAGE COMPONENT ---
const CoursesPage = () => {
    const { state } = useAppContext();
    const t = useTranslator(state.language);
    const notifier = useNotifier()

    // const router = useRouter();
    const [courses, setCourses] = useState<CourseListResponseDTO[]>([]);
    const [activePath, setActivePath] = useState<CoursePath | 'ALL'>('ALL');
    const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
    const [selectedCourse] = useState<CourseDetailResponseDTO | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const coursePaths = useMemo(() => {
        const paths = Object.entries(t('courses.coursePaths')).filter(([key]) => key !== 'title');
        return paths.map(([id, label]) => ({ id: id.toUpperCase(), label }));
    }, [t]);

    const fetchCourses = async (path: CoursePath | 'ALL') => {
        setIsLoading(true);
        try {
            console.log(path)
            // const data: any = await apiClient.listCourses({ path: path !== 'ALL' ? path : undefined, page: 0, size: 50 });
            // setCourses(data.content);
        } catch (error) {
            console.log(error)
            notifier.show({message: 'Failed to fetch courses.', type: 'error'});
            setCourses([]);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchCourses(activePath);
    }, [activePath]);

    const handleViewDetails = async (courseId: string) => {
        setIsLoading(true);
        try {
            console.log(courseId);
            // const courseDetails = await apiClient.getCourseDetails(courseId);
            // setSelectedCourse(courseDetails);
            setIsDetailsModalOpen(true);
        } catch (error) {
            console.log(error)
            notifier.show({message: 'Failed to fetch course details.', type: 'error'});
        } finally {
            setIsLoading(false);
        }
    };

    const handleRegisterClick = async (courseId: string) => {
        if (!state.user) {
            console.log(courseId);
            notifier.show({message: 'لطفاً ابتدا وارد حساب کاربری خود شوید.', type: 'info'});
            return;
        }
        try {
            // await apiClient.registerForCourse({ courseId });
            notifier.show({message: t('courses.registerForm.submitSuccess'), type: 'success'});
            fetchCourses(activePath);
        } catch (error) {
            if (error?.message?.includes('already registered')) {
                notifier.show({message: t('courses.registerForm.alreadyRegistered'), type: 'info'});
            } else {
                notifier.show({message: 'خطا در ثبت‌نام. لطفاً دوباره تلاش کنید.', type: 'error'});
            }
        }
    };

    const handleDeregisterClick = async (courseId: string) => {
        if (!state.user) {
            console.log(courseId);
            notifier.show({message: 'لطفاً ابتدا وارد حساب کاربری خود شوید.', type: 'info'});
            return;
        }
        try {
            // await apiClient.deregisterCourse(courseId);
            notifier.show({message: 'شما با موفقیت از دوره خارج شدید.', type: 'success'});
            // Re-fetch courses to update participant count
            fetchCourses(activePath);
        } catch (error) {
            console.log(error)
            notifier.show({message: 'خطا در خروج از دوره. لطفاً دوباره تلاش کنید.', type: 'error'});
        }
    };

    return (
        <div className="container mx-auto px-4">
            <motion.header
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-12"
            >
                <Icon name="School" className="mx-auto h-20 w-20 text-primary mb-4" />
                <h1 className="text-5xl font-extrabold text-foreground tracking-tight">{t('courses.title')}</h1>
                <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">{t('courses.subtitle')}</p>
            </motion.header>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="max-w-6xl mx-auto space-y-16"
            >
                <SectionCard className="!py-6">
                    <h2 className="text-xl font-bold mb-4">{t('courses.coursePaths.title')}</h2>
                    <div className="flex flex-wrap gap-2">
                        {coursePaths.map(path => (
                            <Button
                                key={path.id}
                                variant={activePath === path.id ? 'primary' : 'secondary'}
                                onClick={() => setActivePath(path.id as CoursePath)}
                                className="!py-2 !px-4 !text-sm"
                            >
                                {path.label as any}
                            </Button>
                        ))}
                        <Link href="/panel/register-course" className="btn-special !py-2 !px-4 !text-sm ms-auto">
                            <Icon name="Plus" className="w-4 h-4 me-2" />
                            {t('courses.courseForm.submit')}
                        </Link>
                    </div>
                </SectionCard>

                {isLoading ? (
                    <div className="text-center p-10">
                        <Icon name="Loader" className="mx-auto h-12 w-12 text-primary animate-spin" />
                        <p className="mt-4 text-muted-foreground">در حال بارگذاری دوره‌ها...</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <AnimatePresence>
                            {courses?.length > 0 ? (
                                courses.map(course => (
                                    <CourseCard
                                        key={course.id}
                                        course={course}
                                        onRegisterClick={() => handleRegisterClick(course.id)}
                                        onDeregisterClick={() => handleDeregisterClick(course.id)}
                                        onViewDetailsClick={() => handleViewDetails(course.id)}
                                    />
                                ))
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="lg:col-span-2 text-center text-muted-foreground p-10"
                                >
                                    <Icon name="BookX" className="mx-auto h-16 w-16 mb-4" />
                                    <p>هیچ دوره‌ای در این مسیر یافت نشد.</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                )}
            </motion.div>
            <CourseDetailsModal isOpen={isDetailsModalOpen} onClose={() => setIsDetailsModalOpen(false)} course={selectedCourse} />
        </div>
    );
};

export default CoursesPage;