/**
 * @file The main landing page for the Ham-Qadam website.
 * It introduces the platform and serves as the primary entry point for new users.
 * @version 2.0.0
 */
"use client";

import { useAppContext } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import Link from "next/link";
// import {useRouter} from "next/navigation";
// import {useEffect} from "react";
// import {useRouter} from "next/navigation";
// import {useEffect} from "react";

const LandingPage = () => {
    const { t } = useAppContext();
    // const router = useRouter();

    // useEffect(() => {
    //     router.replace('/ham-aghaz');
    // }, [router]);


    return (
        <>
            {/* Header for the landing page */}
            <header className="absolute top-0 left-0 right-0 z-10 p-6 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <Icon name="SquareKanban" className="h-8 w-8 text-primary"/>
                    <span className="text-2xl font-bold gradient-text">{t('appName')}</span>
                </div>
                <div>
                    <Link href="/login" className="secondary-button px-6 py-2">
                        {t('auth.login')}
                    </Link>
                </div>
            </header>

            <main className="flex min-h-screen flex-col items-center justify-center p-8 text-center">
                <div className="max-w-3xl">
                    <h1 className="text-5xl md:text-7xl font-black gradient-text leading-tight">
                        پلتفرم یکپارچه مدیریت و توسعه پروژه
                    </h1>
                    <p className="mt-6 text-lg md:text-xl text-text-secondary max-w-2xl mx-auto">
                        {t('appDescription')} از ایده‌پردازی تا اجرا، تیم خود را هماهنگ نگه دارید و پروژه‌های خود را به بهترین شکل به سرانجام برسانید.
                    </p>
                    <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link href="/register" className="special-button w-full sm:w-auto">
                            شروع کنید
                        </Link>
                        <Link href="/features" className="secondary-button w-full sm:w-auto flex items-center justify-center gap-2">
                            <span>مشاهده امکانات</span>
                            <Icon name="ArrowLeft" className="w-5 h-5 rtl:rotate-180"/>
                        </Link>
                    </div>
                </div>
            </main>
        </>
    );
};

export default LandingPage;