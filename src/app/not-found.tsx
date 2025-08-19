// --- app/not-found.tsx ---
// This file provides a custom 404 Not Found page for the entire application.
import Link from 'next/link';

export default function NotFound() {
    return (
        <div dir={'ltr'} className="flex flex-col items-center justify-center h-screen text-center p-8 animate-fade-in">
            <h1 className="text-6xl font-bold text-indigo-500">404</h1>
            <p className="mt-4 text-xl font-semibold text-slate-800 dark:text-slate-200">Page Not Found</p>
            <p className="mt-2 text-slate-500 dark:text-slate-400">Sorry, we couldn’t find the page you’re looking for.</p>
            <Link href="/panel/dashboard" className="mt-8 special-button">
                <span>Go back to Dashboard</span>
            </Link>
        </div>
    )
}