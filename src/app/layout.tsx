import type { Metadata } from 'next';
import {Cairo, Inter, Vazirmatn} from 'next/font/google';
import { AppProvider } from "@/context/AppContext";

import './globals.css';
import {NotifierProvider} from "@/context/NotifierContext";

const vazirmatn = Vazirmatn({
    subsets: ["arabic"],
    display: 'swap',
    weight: ['300', '400', '500', '700'],
    variable: '--font-persian'
});
const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

const cairo = Cairo({ subsets: ['latin'], variable: '--font-arabic' });


export const metadata: Metadata = {
    title: 'هم‌قدم',
    description: 'پلتفرم مدیریت و توسعه پروژه شما',
};

export default async function RootLayout({ children }: {
    children: React.ReactNode;
}) {
    return (
        <html suppressHydrationWarning>
        {/* کلاس‌های رنگی ثابت از اینجا حذف شدند.
              حالا رنگ پس‌زمینه و متن توسط استایل‌های body در globals.css
              و بر اساس data-theme که توسط AppContext تنظیم می‌شود، کنترل خواهد شد.
            */}
        <body className={`${inter.variable} ${vazirmatn.variable} ${cairo.variable}`}>
        <NotifierProvider>
            <AppProvider>
                <div id="background-wrap">
                    <div className="ball ball-1"></div>
                    <div className="ball ball-2"></div>
                    <div className="ball ball-3"></div>
                </div>
                {children}
                <div id="modal-container"></div>
                <div id="notifier-container" className="fixed top-6 right-6 z-[1000] flex flex-col gap-3"></div>
            </AppProvider>
        </NotifierProvider>
        </body>
        </html>
    )
}