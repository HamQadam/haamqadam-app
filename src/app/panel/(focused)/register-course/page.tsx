/**
 * @file app/panel/courses/submit-form/page.tsx
 * @version 1.0.3
 * @description A form page for instructors to submit details for a new course,
 * now correctly integrated with the ProseEditor using react-hook-form's Controller.
 */
"use client";

import { useAppContext } from "@/context/AppContext";
import SectionCard from "../../../../components/organisms/cards/SectionCard";
import Icon from "@/components/atoms/Icon";
import Button from "@/components/atoms/Button";
import ProseEditor from "../content/components/ProseEditor"; // Import the custom ProseEditor
import Select from "@/components/atoms/Select";
import { SubmitHandler, useForm, Controller } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import { CourseSubmitDTO, CoursePath } from "@/types/lms";
import {useTranslator} from "@/lib/useTranslator";
import {useNotifier} from "@/context/NotifierContext";

// --- Form Input Interface ---
interface CourseFormInputs {
    title: string;
    coursePath: CoursePath;
    dateTime: string;
    location: string;
    introText: string;
    introVideo?: FileList;
}

// --- MAIN COMPONENT ---
const CourseSubmissionPage = () => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language);
    const notifier = useNotifier();
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { register, handleSubmit, control, formState: { errors } } = useForm<CourseFormInputs>();

    // Prepare options for the custom Select component
    const coursePaths = [
        { value: 'FRONTEND', label: 'courses.coursePaths.frontend' },
        { value: 'BACKEND', label: 'courses.coursePaths.backend' },
        { value: 'ML', label: 'courses.coursePaths.ml' },
        { value: 'INFRA', label: 'courses.coursePaths.infra' },
    ];

    const onSubmit: SubmitHandler<CourseFormInputs> = async (data) => {
        setIsSubmitting(true);

        try {
            // A production-ready app would upload the file first and get a URL.
            let uploadedFileUrl = '';
            if (data.introVideo && data.introVideo.length > 0) {
                // Here, you would call an API endpoint like:
                // const fileUploadResult = await apiClient.uploadFile(data.introVideo[0]);
                // uploadedFileUrl = fileUploadResult.url;
                console.log("Mock file upload:", data.introVideo[0].name);
                uploadedFileUrl = `mock-url/${data.introVideo[0].name}`;
            }

            // Map frontend form data to the backend DTO
            const courseSubmitDTO: CourseSubmitDTO = {
                title: data.title,
                coursePath: data.coursePath,
                // Ensure introText is not null or undefined
                introText: data.introText || "",
                location: data.location,
                dateTime: data.dateTime,
                introVideoUrl: uploadedFileUrl,
            };

            console.log(courseSubmitDTO);
            // await apiClient.submitCourse(courseSubmitDTO);
            notifier.show({message: 'دوره شما با موفقیت ثبت و برای بررسی ارسال شد.', type: 'success'});
            router.push('/panel/courses');
        } catch (error) {
            console.error("Submission failed:", error);
            notifier.show({message: 'خطا در ثبت دوره. لطفاً دوباره تلاش کنید.', type: 'error'});
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="container mx-auto px-4">
            <motion.header
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-12"
            >
                <Icon name="Rocket" className="mx-auto h-20 w-20 text-primary mb-4" />
                <h1 className="text-4xl font-extrabold text-foreground tracking-tight">{t('courses.courseForm.title')}</h1>
                <p className="mt-2 max-w-2xl mx-auto text-muted-foreground">{t('courses.courseForm.subtitle')}</p>
            </motion.header>

            <SectionCard className="max-w-4xl mx-auto">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                    {/* --- Course Title --- */}
                    <div>
                        <label htmlFor="title" className="input-label">
                            {t('courses.courseForm.courseName')}
                            <span className="text-red-500">*</span>
                        </label>
                        <input
                            id="title"
                            type="text"
                            {...register("title", { required: t('errors.requiredField') })}
                            className="form-input mt-1"
                            placeholder={t('courses.courseForm.courseNamePlaceholder')}
                        />
                        {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>}
                    </div>

                    {/* --- Course Path using custom Select component --- */}
                    <Select
                        label="courses.courseForm.coursePath"
                        options={coursePaths}
                        {...register("coursePath", { required: t('errors.requiredField') })}
                        error={errors.coursePath}
                    />

                    {/* --- Date and Location --- */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="dateTime" className="input-label">
                                {t('courses.courseForm.courseDate')}
                                <span className="text-red-500">*</span>
                            </label>
                            <input
                                id="dateTime"
                                type="text"
                                {...register("dateTime", { required: t('errors.requiredField') })}
                                className="form-input mt-1"
                                placeholder={t('courses.courseForm.courseDatePlaceholder')}
                            />
                            {errors.dateTime && <p className="text-red-500 text-sm mt-1">{errors.dateTime.message}</p>}
                        </div>
                        <div>
                            <label htmlFor="location" className="input-label">
                                {t('courses.courseForm.courseLocation')}
                                <span className="text-red-500">*</span>
                            </label>
                            <input
                                id="location"
                                type="text"
                                {...register("location", { required: t('errors.requiredField') })}
                                className="form-input mt-1"
                                placeholder={t('courses.courseForm.courseLocationPlaceholder')}
                            />
                            {errors.location && <p className="text-red-500 text-sm mt-1">{errors.location.message}</p>}
                        </div>
                    </div>

                    {/* --- Introductory Text (Prose Editor) --- */}
                    <div>
                        <label className="input-label">
                            {t('courses.courseForm.introText')}
                            <span className="text-red-500">*</span>
                        </label>
                        <Controller
                            name="introText"
                            control={control}
                            rules={{ required: t('errors.requiredField') }}
                            defaultValue=""
                            render={({ field }) => (
                                <ProseEditor
                                    content={field.value}
                                    onChange={field.onChange}
                                />
                            )}
                        />
                        {errors.introText && <p className="text-red-500 text-sm mt-1">{errors.introText.message}</p>}
                    </div>

                    {/* --- Video/Poster Upload --- */}
                    <div>
                        <label htmlFor="introVideo" className="input-label">{t('courses.courseForm.introVideo')}</label>
                        <input
                            id="introVideo"
                            type="file"
                            accept="image/*,video/*"
                            {...register("introVideo")}
                            className="form-input-file mt-1"
                        />
                    </div>

                    {/* --- Submit Button --- */}
                    <div className="flex justify-end pt-4">
                        <Button
                            type="submit"
                            variant="primary"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? <Icon name="Loader" className="animate-spin" /> : t('courses.courseForm.submit')}
                        </Button>
                    </div>
                </form>
            </SectionCard>
        </div>
    );
};

export default CourseSubmissionPage;