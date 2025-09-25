/**
 * @file The main landing page for the Ham-Qadam website.
 * Fully internationalized, displays a pre-launch countdown,
 * and communicates the current development status to users.
 * @version 3.0.0
 */
"use client";

import { useAppContext } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import Link from "next/link";
import {usePathname, useRouter} from "next/navigation";
import {useEffect} from "react";
import {useTranslator} from "@/lib/useTranslator";

const LandingPage = () => {
    const { state: {user, language} } = useAppContext();
    const t = useTranslator(language);

    // const [isPreLaunch, setIsPreLaunch] = useState(true);

    // تاریخ عرضه پلتفرم (همان تاریخ هم‌آغاز)
    // const platformLaunchDate = "2025-09-11T09:00:00";

    // useEffect(() => {
    //     const now = new Date();
    //     const launch = new Date(platformLaunchDate);
    //     if (now >= launch) {
    //         setIsPreLaunch(false);
    //     }
    // }, []);

    const pathname = usePathname();
    const router = useRouter();

    useEffect(() => {
        if (user) {
            // The previous logic was a security risk. This correctly redirects unauthenticated users.
            router.replace('/panel');
            // dispatch({
            //     type: 'HYDRATE_STATE',
            //     payload: { isAuthenticated: true, authToken: "accessToken", user: {} }
            // });
        }
    }, [pathname, router, user]);

    return (
        <>
            {/* Header for the landing page */}
            <header className="absolute top-0 left-0 right-0 z-10 p-6 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <Icon name="Footprints" className="h-8 w-8 text-primary"/>
                    <span className="text-2xl font-bold gradient-text">{t('appName')}</span>
                </div>
                <div className="relative">
                    {/* The login link is visually disabled */}
                    <Link href="/login"
                          className="btn-secondary px-6 py-2"
                          aria-disabled="true"
                          tabIndex={-1}
                    >
                        {t('auth.login')}
                    </Link>
                </div>
            </header>

            <main className="flex min-h-screen sm:top-0 relative flex-col items-center justify-center p-8 text-center">
                <div className="max-w-4xl">

                    <h1 className="text-5xl md:text-7xl font-black gradient-text p-2 leading-tight">
                        {t('landing_page.headline')}
                    </h1>
                    <p className="mt-6 text-lg md:text-xl text-text-secondary max-w-3xl mx-auto">
                        {t('landing_page.description')}
                    </p>
                    {/* Pre-launch countdown section */}
                    {/*{isPreLaunch && (*/}
                    {/*    <div className="mt-10">*/}
                    {/*        <h2 className="text-2xl font-bold text-foreground">{t('landing_page.pre_launch_title')}</h2>*/}
                    {/*        <p className="text-muted-foreground mt-2 mb-4">{t('landing_page.auth_disabled_note')}</p>*/}
                    {/*        <CountdownTimer targetDate={platformLaunchDate} />*/}
                    {/*    </div>*/}
                    {/*)}*/}

                    <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link href="/forms/entrance" className="btn-special w-full sm:w-auto">
                            {t('landing_page.cta_start')}
                        </Link>
                        <Link href="/ham-qadam" className="btn-secondary w-full sm:w-auto flex items-center justify-center gap-2">
                            <span>{t('landing_page.cta_features')}</span>
                            <Icon name={t("dir") === 'rtl' ? 'ArrowLeft' : 'ArrowRight'} className="w-5 h-5"/>
                        </Link>
                    </div>


                </div>
            </main>
        </>
    );
};

export default LandingPage;