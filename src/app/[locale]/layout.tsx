import type { Metadata } from 'next';
import { Inter, Vazirmatn } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
// import { NextIntlClientProvider } from 'next-intl';
// import { getMessages } from 'next-intl/server';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const vazirmatn = Vazirmatn({ subsets: ['arabic'], variable: '--font-vazirmatn' });

export const metadata: Metadata = {
    title: 'هم‌قدم',
    description: 'پلتفرم مدیریت و توسعه پروژه شما',
};

export default async function RootLayout({
                                             children,
                                             params: { locale },
                                         }: {
    children: React.ReactNode;
    params: { locale: string };
}) {
    // const messages = await getMessages({locale}); // Pass the locale here

    return (
        <html lang={locale} dir={locale === 'fa' ? 'rtl' : 'ltr'} suppressHydrationWarning>
        <body className={`${inter.variable} ${vazirmatn.variable}`}>
        {/*<NextIntlClientProvider locale={locale} messages={messages}>*/}
            <ThemeProvider
                attribute="data-theme"
                defaultTheme="dark"
                enableSystem
                disableTransitionOnChange
            >
                <div id="background-wrap">
                    <div className="ball ball-1"></div>
                    <div className="ball ball-2"></div>
                    <div className="ball ball-3"></div>
                </div>
                {children}
            </ThemeProvider>
        {/*</NextIntlClientProvider>*/}
        </body>
        </html>
    );
}