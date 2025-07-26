import type { Metadata } from 'next';
import { Inter, Vazirmatn } from 'next/font/google';
// import {ThemeProvider} from "@/components/templates/ThemeProvider";
import {AppProvider} from "@/context/AppContext";

import './globals.css';

// We only need to create the main font instance here.
// The Arabic font can be applied conditionally if needed, but for simplicity,
// we'll use Vazirmatn as the primary font for the entire app.
const vazirmatn = Vazirmatn({
    subsets: ["arabic"],
    display: 'swap', // 'swap' is fine, the className will handle preloading.
    weight: ['300', '400', '500', '700'],
    variable: '--font-vazirmatn'
});
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });


export const metadata: Metadata = {
    title: 'هم‌قدم',
    description: 'پلتفرم مدیریت و توسعه پروژه شما',
};

export default async function RootLayout({ children }: {
    children: React.ReactNode;
}) {

    return (
        // We no longer need to pass variables to the html tag.
        <html suppressHydrationWarning>
        {/* This ensures the font styles are applied before the page renders, preventing any flash. */}
        <body className={`${inter.variable} ${vazirmatn.variable} bg-slate-100 dark:bg-slate-950 text-slate-800 dark:text-slate-200`}>
        <AppProvider>
            {/*<ThemeProvider*/}
            {/*    attribute="data-theme"*/}
            {/*    defaultTheme="dark"*/}
            {/*    enableSystem*/}
            {/*    disableTransitionOnChange*/}
            {/*>*/}
                <div id="background-wrap">
                    <div className="ball ball-1"></div>
                    <div className="ball ball-2"></div>
                    <div className="ball ball-3"></div>
                </div>
                {children}
                <div id="modal-container"></div>
                <div id="notifier-container" className="fixed top-6 right-6 z-[1000] flex flex-col gap-3"></div>
            {/*</ThemeProvider>*/}
        </AppProvider>
        </body>
        </html>
    )
}