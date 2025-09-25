import {useEffect, useState} from "react";
import {useAppContext} from "@/context/AppContext";
import {useTranslator} from "@/lib/useTranslator";

/**
 * @name WelcomeHeader
 * @description A personalized greeting that changes based on the time of day.
 */
export const WelcomeHeader = ({ name }: { name: string }) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language)
    const [greeting, setGreeting] = useState('');

    useEffect(() => {
        const hour = new Date().getHours();
        if (hour < 12) setGreeting(t('dashboard.greetings.morning'));
        else if (hour < 18) setGreeting(t('dashboard.greetings.afternoon'));
        else setGreeting(t('dashboard.greetings.evening'));
    }, [t]);

    return (
        <div className="mb-8">
            <h1 className="text-4xl font-black mb-2">
                {greeting}, <span className="gradient-text">{name}!</span>
            </h1>
            <p className="text-lg text-muted-foreground">{t('dashboard.tagline')}</p>
        </div>
    );
};
