// --- lib/translations.ts ---
// Centralized translation strings for the application.
export interface Translations {
    [key: string]: string;
}

export const translations: Record<string, Translations> = {
    fa: {
        "dir": "rtl",
        "networkError": "خطا در ارتباط با سرور.",
        "appName": "هم‌قدم",
        "appDescription": "پلتفرم مدیریت و توسعه پروژه شما",
        "static.appName": "هم‌قدم",
        "static.appDescription": "پلتفرم مدیریت و توسعه پروژه شما",
        "static.backToMainPage": "بازگشت به صفحه اصلی",
        "static.loadingText": "در حال بارگذاری اطلاعات...",
        "static.loginButton": "ورود به پلتفرم",
        "static.logoutButton": "خروج",
        "sidebar.proposal": "پروپوزال",
        "sidebar.team": "تیم پروژه",
        "timelinePage.deleteItem": "حذف آیتم",
        "joinPage.submitRequest": "ارسال درخواست"
    },
    en: {
        "dir": "ltr",
        "networkError": "Network error.",
        "appName": "Ham-Qadam",
        "appDescription": "Your Project Management & Development Platform",
        "static.appName": "Ham-Qadam",
        "static.appDescription": "Your Project Management & Development Platform",
        "static.backToMainPage": "Back To The Main Page",
        "static.loadingText": "Loading data...",
        "static.loginButton": "Enter Platform",
        "static.logoutButton": "Logout",
        "sidebar.proposal": "Proposal",
        "sidebar.team": "Project Team",
        "timelinePage.deleteItem": "Delete Item",
        "joinPage.submitRequest": "Submit Request"
    },
    ar: {
        "dir": "rtl",
        "networkError": "خطأ في الاتصال بالخادم.",
        "appName": "هم‌قدم",
        "appDescription": "منصة لإدارة وتطوير مشاريعك",
        "static.appName": "هم‌قدم",
        "static.appDescription": "منصة لإدارة وتطوير مشاريعك",
        "static.backToMainPage": "العودة إلى الصفحة الرئيسية",
        "static.loadingText": "جاري تحميل البيانات...",
        "static.loginButton": "تسجيل الدخول إلى المنصة",
        "static.logoutButton": "تسجيل الخروج",
        "sidebar.proposal": "الاقتراح",
        "sidebar.team": "فريق المشروع",
        "timelinePage.deleteItem": "حذف العنصر",
        "joinPage.submitRequest": "إرسال الطلب"
    }
};
