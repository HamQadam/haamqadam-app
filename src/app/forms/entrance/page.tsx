// In file: src/app/(auth)/register/page.tsx (or wherever you place this component)
"use client";

import {useState, useEffect} from 'react';
import { useAppContext } from "@/context/AppContext";
import { useForm, SubmitHandler } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import Icon from "@/components/atoms/Icon";
import Link from "next/link";
import AuthCard from "@/components/organisms/AuthCard";

// ============================================================================
// --- TYPE DEFINITIONS (to match backend enums) ---
// ============================================================================
type JourneyPath = "PERSONAL_GROWTH" | "DATA_ANALYSIS" | "PRODUCT_CREATION" | "BOOK_WRITING" | "DISCOVERY" | "PROBLEM_SOLVING";
type JourneyRole = "CREATOR" | "BUILDER" | "DESIGNER" | "PROBLEM_SOLVER" | "EXPLORER" | "WRITER" | "PARTICIPANT";

type FormInputs = {
    fullName: string;
    email: string;
    phoneNumber: string; // This field is optional in the backend
};

type OnboardingData = {
    identity: string; // e.g., 'builder', 'solver'
    path: string;     // e.g., 'product', 'data'
    hubName: string;  // This will be the journey 'handle'
};

// ============================================================================
// --- HELPER FUNCTION ---
// ============================================================================
/**
 * Maps the user's chosen identity from the frontend to the corresponding JourneyRole enum on the backend.
 * @param identity The identity string chosen by the user (e.g., 'builder').
 * @returns The corresponding JourneyRole string (e.g., 'BUILDER').
 */
const mapIdentityToRole = (identity: string): JourneyRole => {
    switch (identity) {
        case 'designer': return 'DESIGNER';
        case 'builder': return 'BUILDER';
        case 'solver': return 'PROBLEM_SOLVER';
        case 'explorer': return 'EXPLORER';
        case 'writer': return 'WRITER'; // Assuming you might add this role
        default: return 'PARTICIPANT';
    }
};

/**
 * Maps the user's chosen path from the frontend to the corresponding JourneyPath enum on the backend.
 * @param path The path string chosen by the user (e.g., 'product').
 * @returns The corresponding JourneyPath string (e.g., 'PRODUCT_CREATION').
 */
const mapPathToJourneyPath = (path: string): JourneyPath => {
    switch (path) {
        case 'product': return 'PRODUCT_CREATION';
        case 'data': return 'DATA_ANALYSIS';
        case 'growth': return 'PERSONAL_GROWTH';
        default: return 'DISCOVERY';
    }
}


// ============================================================================
// --- MAIN COMPONENT ---
// ============================================================================
const GamifiedRegistrationFlow = () => {
    const { t, state, apiClient, notifier } = useAppContext();
    const { register, handleSubmit, formState: { errors } } = useForm<FormInputs>();

    // --- Component State ---
    const [currentStep, setCurrentStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [onboardingData, setOnboardingData] = useState<OnboardingData>({ identity: '', path: '', hubName: '' });
    const [hubAvailability, setHubAvailability] = useState<'idle' | 'checking' | 'available' | 'unavailable'>('idle');

    // ✨ --- NEW STATE FOR API FLOW --- ✨
    const [password, setPassword] = useState('');
    const [reservationToken, setReservationToken] = useState<string | null>(null);

    // --- Static Data ---
    const totalSteps = 5;
    // const registrationStartDate = useMemo(() => new Date("2025-09-11T09:00:00"), []); // Note: Updated year for relevance
    // const [isRegistrationOpen, setIsRegistrationOpen] = useState(new Date() >= registrationStartDate);

    /**
     * Checks the backend to see if the chosen hub name (handle) is available.
     * This function is debounced to avoid excessive API calls.
     */
    useEffect(() => {
        const handle = onboardingData.hubName.trim();

        // Reset if the handle is too short
        if (handle.length < 3) {
            setHubAvailability('idle');
            return;
        }

        // Set status to checking immediately
        setHubAvailability('checking');

        // Debounce the API call
        const debounceTimer = setTimeout(() => {
            const checkAvailability = async () => {
                try {
                    // Assumes your apiClient has a method like this
                    const isTaken = await apiClient.domainExists(handle);
                    if (isTaken.isSuccess) setHubAvailability(isTaken.data ? 'unavailable' : 'available');
                } catch (error) {
                    console.error("Availability check failed:", error);
                    setHubAvailability('idle'); // Reset on error
                }
            };
            checkAvailability();
        }, 500); // 500ms delay after user stops typing

        // Cleanup function to cancel the timer if the user types again
        return () => clearTimeout(debounceTimer);

    }, [onboardingData.hubName, apiClient]); // Reruns whenever the hubName changes

    // --- Navigation and Choice Handlers ---
    const nextStep = () => {
        if (currentStep < totalSteps) {
            setCurrentStep(prev => prev + 1);
        }
    };

    const handleChoiceSelect = (key: keyof OnboardingData, value: string) => {
        setOnboardingData(prev => ({ ...prev, [key]: value }));
        setTimeout(nextStep, 300); // Delay for animation
    };

    // ============================================================================
    // --- ✨ API HANDLERS ✨ ---
    // ============================================================================

    /**
     * Step 1 of the API flow: Reserve the journey.
     * Called when the user confirms their hub name in step 4.
     * It sends the initial journey data to the backend and gets a reservation token.
     */
    const handleReserveJourney = async () => {
        setIsSubmitting(true);
        try {
            const payload = {
                handle: onboardingData.hubName,
                name: onboardingData.hubName, // We can use the handle as the default name
                path: mapPathToJourneyPath(onboardingData.path),
                creatorRole: mapIdentityToRole(onboardingData.identity)
            };

            // Assumes apiClient has a method like: apiClient.journeys.reserve(...)
            const response = await apiClient.reserveJourneys(payload);

            setReservationToken(response.data.reservationToken); // Store the token
            nextStep(); // Proceed to the final step on success
        } catch (error) {
            console.error("Journey reservation failed:", error);
            // The apiClient should show a notifier on error.
        } finally {
            setIsSubmitting(false);
        }
    };

    /**
     * Step 2 of the API flow: Final user registration.
     * Called when the user submits the final form in step 5.
     * It sends all user details PLUS the reservation token to the main register endpoint.
     */
    const onFinalSubmit: SubmitHandler<FormInputs> = async (formData) => {
        if (!reservationToken) {
            notifier.show("Journey reservation token is missing. Please go back.", "error");
            return;
        }
        setIsSubmitting(true);
        try {
            const fullNameObj = { [state.language]: formData.fullName };

            // Assumes apiClient has a method: apiClient.register(...)
            await apiClient.register({
                fullName: fullNameObj,
                email: formData.email,
                password: password,
                phoneNumber: formData.phoneNumber,
                journeyReservationToken: reservationToken,
            });

            notifier.show(t('auth.registerSuccess'), 'success');
            setIsSuccess(true);
        } catch (error) {
            console.error("Final registration failed:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    // ============================================================================
    // --- RENDER LOGIC ---
    // ============================================================================

    if (isSuccess) {
        return (
            <AuthCard>
                <div className="text-center">
                    <Icon name="CircleCheck" className="mx-auto h-16 w-16 text-success" />
                    <h1 className="text-2xl font-bold mt-4">{t('auth.registerSuccess')}</h1>
                    <p className="mt-2 text-muted-foreground">{t('auth.pleaseLogin')}</p>
                    <Link href="/login" className="btn-primary mt-6">
                        {t('auth.loginLink')}
                    </Link>
                </div>
            </AuthCard>
        );
    }

    const renderStepContent = () => {
        switch (currentStep) {
            // Cases 1, 2, 3 remain the same as your original code...
            case 1: // Welcome Step
                return (
                    <>
                        <h1 className="text-3xl md:text-4xl font-black">{t('onboarding.step1.title')}</h1>
                        <p className="mt-4 text-muted-foreground text-lg">{t('onboarding.step1.subtitle')}</p>
                        <button onClick={nextStep} className="btn-special mt-8 !px-12 !py-4 !text-lg">
                            {t('onboarding.step1.cta')}
                        </button>
                    </>
                );
            case 2: // Choose Identity
                return (
                    <>
                        <h2 className="text-2xl md:text-3xl font-bold">{t('onboarding.step2.title')}</h2>
                        <div className="w-full grid grid-cols-1 gap-4 mt-8">
                            <ChoiceCard icon="Blocks" title={t('onboarding.identities.builder.title')} description={t('onboarding.identities.builder.desc')} onClick={() => handleChoiceSelect('identity', 'builder')} />
                            <ChoiceCard icon="Puzzle" title={t('onboarding.identities.solver.title')} description={t('onboarding.identities.solver.desc')} onClick={() => handleChoiceSelect('identity', 'solver')} />
                            <ChoiceCard icon="Compass" title={t('onboarding.identities.explorer.title')} description={t('onboarding.identities.explorer.desc')} onClick={() => handleChoiceSelect('identity', 'explorer')} />

                            {/* New Cards */}
                            {/*<ChoiceCard icon="PenTool" title={t('onboarding.identities.designer.title')} description={t('onboarding.identities.designer.desc')} onClick={() => handleChoiceSelect('identity', 'DESIGNER')} />*/}
                            {/*<ChoiceCard icon="FileText" title={t('onboarding.identities.writer.title')} description={t('onboarding.identities.writer.desc')} onClick={() => handleChoiceSelect('identity', 'WRITER')} />*/}
                        </div>
                    </>
                );
            case 3: // Choose Path
                return (
                    <>
                        <h2 className="text-2xl md:text-3xl font-bold">{t('onboarding.step3.title')}</h2>
                        <div className="w-full grid grid-cols-1 gap-4 mt-8">
                            <ChoiceCard icon="PackagePlus" title={t('onboarding.paths.product.title')} description={t('onboarding.paths.product.desc')} onClick={() => handleChoiceSelect('path', 'product')} />
                            <ChoiceCard icon="ChartBar" title={t('onboarding.paths.data.title')} description={t('onboarding.paths.data.desc')} onClick={() => handleChoiceSelect('path', 'data')} />
                            <ChoiceCard icon="TrendingUp" title={t('onboarding.paths.growth.title')} description={t('onboarding.paths.growth.desc')} onClick={() => handleChoiceSelect('path', 'growth')} />

                            {/* New Card */}
                            {/*<ChoiceCard icon="BookMarked" title={t('onboarding.paths.book.title')} description={t('onboarding.paths.book.desc')} onClick={() => handleChoiceSelect('path', 'BOOK_WRITING')} />*/}
                        </div>
                    </>
                );

            case 4: // Name Hub
                const getAvailabilityIndicator = () => {
                    switch (hubAvailability) {
                        case 'checking':
                            return <Icon name="Loader" className="h-5 w-5 animate-spin text-muted-foreground" />;
                        case 'available':
                            return <Icon name="CircleCheck" className="h-5 w-5 text-success" />;
                        case 'unavailable':
                            return <Icon name="CircleX" className="h-5 w-5 text-destructive" />;
                        default:
                            return null;
                    }
                };

                const isButtonDisabled = !onboardingData.hubName || isSubmitting || hubAvailability !== 'available';

                return (
                    <>
                        <h2 className="text-2xl md:text-3xl font-bold">{t('onboarding.step4.title')}</h2>
                        <p className="mt-2 text-muted-foreground">{t('onboarding.step4.subtitle')}</p>

                        <div className="w-full mt-8" dir="ltr">
                            <div className="group flex items-center rounded-lg border border-border bg-background focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/50 transition-all duration-300">
                                <input
                                    type="text"
                                    className="w-full h-full bg-transparent p-4 text-left text-lg text-foreground placeholder:text-muted-foreground focus:outline-none"
                                    placeholder="my-awesome-journey"
                                    value={onboardingData.hubName}
                                    onChange={(e) => {
                                        const newHandle = e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '');
                                        setOnboardingData(prev => ({ ...prev, hubName: newHandle }));
                                    }}
                                />
                                <span className="flex-shrink-0 px-4 text-lg text-muted-foreground group-focus-within:text-foreground transition-colors">
                                    .cityscape.ir
                                </span>
                            </div>

                            {/* --- Availability Message --- */}
                            <div className="h-6 mt-2 flex items-center justify-start gap-2" dir={t("dir")}>
                                {getAvailabilityIndicator()}
                                {hubAvailability === 'unavailable' && (
                                    <p className="text-sm text-destructive">{t('errors.handleTaken')}</p>
                                )}
                                {hubAvailability === 'available' && (
                                    <p className="text-sm text-success">{t('onboarding.handleAvailable')}</p>
                                )}
                            </div>
                        </div>

                        <button onClick={handleReserveJourney} className="btn-primary w-full mt-4" disabled={isButtonDisabled}>
                            {isSubmitting ? <Icon name="Loader" className="animate-spin mx-auto" /> : t('onboarding.step4.cta')}
                        </button>
                    </>
                );

            case 5: // Final Form
                return (
                    <>
                        <h2 className="text-2xl md:text-3xl font-bold">{t('onboarding.step5.title')}</h2>
                        <p className="mt-2 text-muted-foreground">{t('onboarding.step5.subtitle')}</p>

                        {
                        //     !isRegistrationOpen ? (
                        //     <div className="text-center py-6 w-full mt-4">
                        //         <h3 className="text-xl font-semibold text-foreground mb-4">{t('forms.registration_not_started_title')}</h3>
                        //         <CountdownTimer targetDate={registrationStartDate.toISOString()} onComplete={() => setIsRegistrationOpen(true)} />
                        //     </div>
                        // ) :
                            (
                            <form onSubmit={handleSubmit(onFinalSubmit)} className="space-y-4 w-full mt-6 text-start">
                                <fieldset disabled={isSubmitting}>
                                    <div>
                                        <label className="input-label">{t('forms.fullName')}</label>
                                        <input {...register("fullName", { required: true })} className="form-input mt-1" />
                                        {errors.fullName && <p className="text-destructive text-sm mt-1">{t('errors.fieldRequired')}</p>}
                                    </div>
                                    <div className="py-4">
                                        <label className="input-label">{t('forms.email')}</label>
                                        <input type="email" {...register("email", { required: true })} className="form-input mt-1" />
                                        {errors.email && <p className="text-destructive text-sm mt-1">{t('errors.fieldRequired')}</p>}
                                    </div>

                                    {/* ✨ ADDED PASSWORD FIELD ✨ */}
                                    <div className="pb-4">
                                        <label className="input-label">{t('forms.password')}</label>
                                        <input
                                            type="password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                            minLength={6}
                                            className="form-input mt-1"
                                        />
                                    </div>

                                    {/* Phone number is optional, so we keep it */}
                                    <div className="pb-4">
                                        <label className="input-label">{t('forms.phoneNumber')}</label>
                                        <input {...register("phoneNumber")} className="form-input mt-1" />
                                    </div>

                                </fieldset>
                                <button type="submit" disabled={isSubmitting || !password} className="btn-special w-full !mt-6">
                                    {isSubmitting ? <Icon name="Loader" className="animate-spin mx-auto" /> : t('onboarding.step5.cta')}
                                </button>
                            </form>
                        )}
                    </>
                );
            default: return null;
        }
    };

    return (
        <AuthCard>
            <ProgressBar currentStep={currentStep} totalSteps={totalSteps} />
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="flex flex-col items-center text-center"
                >
                    {renderStepContent()}
                </motion.div>
            </AnimatePresence>
        </AuthCard>
    );
};

// ============================================================================
// --- SUB-COMPONENTS (Can be moved to separate files) ---
// ============================================================================
interface ChoiceCardProps {
    icon: string;
    title: string;
    description: string;
    onClick: () => void;
}
const ChoiceCard = ({ icon, title, description, onClick }: ChoiceCardProps) => (
    <div
        onClick={onClick}
        className="group relative text-start w-full p-5 bg-background hover:bg-card-hover border border-border rounded-lg cursor-pointer transition-all duration-300 hover:border-primary hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-1"
    >
        <div className="flex items-center gap-4">
            <div className="flex-shrink-0 bg-primary/10 text-primary p-3 rounded-md">
                <Icon name={icon as any} />
            </div>
            <div>
                <h3 className="font-bold text-foreground">{title}</h3>
                <p className="text-muted-foreground text-sm">{description}</p>
            </div>
        </div>
    </div>
);

const ProgressBar = ({ currentStep, totalSteps }: { currentStep: number, totalSteps: number }) => {
    const progress = ((currentStep) / totalSteps) * 100;
    return (
        <div className="w-full bg-border h-1.5 rounded-full mb-8">
            <motion.div
                className="bg-primary h-1.5 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
            />
        </div>
    );
};


export default GamifiedRegistrationFlow;