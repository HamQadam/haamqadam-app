"use client"; // Add this line at the very top

// import {useTranslations} from 'next-intl';

export default function Home() {
    // const t = useTranslations('staticTranslations');

    return (
        <main className="flex min-h-screen flex-col items-center justify-center p-24">
            <h1 className="text-6xl font-black gradient-text">
                {('appName')}
            </h1>
            <p className="mt-4 text-lg text-text-secondary">
                {('appDescription')}
            </p>
        </main>
    );
}