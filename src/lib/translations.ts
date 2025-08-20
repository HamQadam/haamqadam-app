/**
 * @file This file contains all static UI translations for the Ham-Qadam application.
 * It supports Persian (fa), English (en), and Arabic (ar).
 * No static text should exist in the components; everything must be sourced from this file.
 * @version 2.0.0
 */

export interface Translations {
    [key: string]: string | Translations;
}

export const translations: Record<string, Translations> = {
    fa: {
        dir: 'rtl',
        // General UI
        appName: 'هم‌قدم',
        appDescription: 'پلتفرم یکپارچه شما برای کار تیمی و مدیریت پروژه',
        loading: 'در حال بارگذاری...',
        error: 'خطایی رخ داد',
        save: 'ذخیره',
        cancel: 'انصراف',
        close: 'بستن',
        edit: 'ویرایش',
        delete: 'حذف',
        confirm: 'تایید',
        profile: 'پروفایل',
        settings: 'تنظیمات',

        // Theme & Language
        theme: {
            lightMode: 'حالت روشن',
            darkMode: 'حالت تاریک',
            toggleTheme: 'تغییر تم',
        },
        language: {
            changeLanguage: 'تغییر زبان',
            persian: 'فارسی',
            english: 'English',
            arabic: 'العربية',
        },

        // Context Switcher
        context: {
            myworkspace: 'فضای کار من',
            project: 'پروژه‌ها',
            team: 'تیم‌ها',
            organizations: 'سازمان‌ها',
            selectContext: 'انتخاب فضا...',
        },

        // Sidebar Navigation
        sidebar: {
            home: 'خانه',
            proposal: 'پروپوزال',
            team: 'تیم پروژه',
            timeline: 'تایم‌لاین‌ها',
            board: 'بورد تسک‌ها',
            tasks: 'لیست وظایف',
            communication: 'ارتباطات',
            events: 'رویدادها',
            leaderboard: 'جدول امتیازات',
            reports: 'گزارشات',
            financials: 'مالی',
            partnerships: 'مشارکت‌ها',
            content: 'مدیریت محتوا',
            docs: 'مستندات',
            join: 'عضویت',
            analysis: 'تحلیل',
            eventing: 'روی‌دادها',
            expand: 'باز کردن سایدبار',
            collapse: 'بستن سایدبار',

            projects: 'پروژه‌ها',
            teams: 'تیم‌ها',
            profile: 'پروفایل',
            settings: 'تنظیمات',

            collaborationHub: 'همکاری',
            workflowHub: 'جریان کار',
            you: 'شما',
        },

        // Authentication Pages
        auth: {
            login: 'ورود',
            loginTitle: 'به حساب کاربری خود وارد شوید',
            loginButton: 'ورود به پلتفرم',
            register: 'ثبت‌نام',
            registerTitle: 'یک حساب کاربری جدید بسازید',
            registerLink: 'ثبت‌نام کنید',
            registerButton: 'ایجاد حساب',
            logout: 'خروج',
            forgotPassword: 'فراموشی رمز عبور',
            resetPassword: 'بازیابی رمز عبور',
            email: 'ایمیل',
            password: 'رمز عبور',
            fullName: 'نام کامل',
            dontHaveAccount: 'حساب کاربری ندارید؟',
            alreadyHaveAccount: 'از قبل حساب کاربری دارید؟',
            loginSuccess: 'ورود با موفقیت انجام شد!',
            registerSuccess: 'ثبت‌نام با موفقیت انجام شد. لطفاً وارد شوید.',
            sessionExpired: 'نشست شما منقضی شده است. لطفاً دوباره وارد شوید.',
            networkError: 'خطای شبکه. لطفاً اتصال خود را بررسی کنید.',

            emailPlaceholder: 'آدرس ایمیل',
            passwordPlaceholder: 'رمز عبور',
            telegramLogin: 'ورود با تلگرام',
            telegramLoginProcessing: 'در حال پردازش ورود با تلگرام...',
            orSignInWith: 'یا وارد شوید با',

            fullNamePlaceholder: 'نام و نام خانوادگی',
            usernamePlaceholder: 'نام کاربری',
            telegramRegisterTitle: 'تکمیل ثبت‌نام با تلگرام',
            telegramRegisterButton: 'تکمیل و ورود',
            loginLink: 'وارد شوید',
        },

        // Header & User Menu
        header: {
            notifications: 'اعلانات',
        },

        // Proposal & Docs Pages
        proposalPage: {
            addNewSection: 'افزودن بخش جدید',
            teamIntroTitle: 'معرفی تیم پروژه',
            joinSectionTitle: 'علاقه‌مند به همکاری هستید؟',
            joinSectionDesc: 'ما همیشه به دنبال افراد بااستعداد برای پیوستن به تیم‌های هم‌قدم هستیم. اگر چشم‌انداز ما برای شما جذاب است، درخواست خود را ارسال کنید.',
            joinButton: 'به تیم ما بپیوندید',
            editContent: 'ویرایش محتوا',
            saveContent: 'ذخیره تغییرات',
        },

        // Team & Member Details
        teamPage: {
            membersTitle: 'اعضای کلیدی تیم',
            synergyMapTitle: 'نقشه هماهنگی تیم',
            synergyLead: 'مدیریت',
            synergyBackend: 'بک‌اند',
            synergyFrontend: 'فرانت‌اند',
            synergyBot: 'ربات',
            synergyDesign: 'طراحی',
        },
        memberModal: {
            responsibilities: 'حوزه مسئولیت‌ها:',
            confirmRole: 'تایید عضویت و پذیرش مسئولیت‌ها',
            roleConfirmed: 'عضویت تایید شده',
            waitingConfirm: 'در انتظار تایید',
            uploadAvatar: 'آپلود آواتار',
        },

        // Communication Page
        communicationPage: {
            messagePlaceholder: 'پیام خود را اینجا بنویسید...',
            selectConversation: 'یک گفتگو را برای شروع انتخاب کنید',
        },
    },
    en: {
        dir: 'ltr',
        // General UI
        appName: 'Ham-Qadam',
        appDescription: 'Your integrated platform for teamwork and project management.',
        loading: 'Loading...',
        error: 'An error occurred',
        save: 'Save',
        cancel: 'Cancel',
        close: 'Close',
        edit: 'Edit',
        delete: 'Delete',
        confirm: 'Confirm',
        profile: 'Profile',
        settings: 'Settings',

        // Theme & Language
        theme: {
            lightMode: 'Light Mode',
            darkMode: 'Dark Mode',
            toggleTheme: 'Toggle Theme',
        },
        language: {
            changeLanguage: 'Change Language',
            persian: 'فارسی',
            english: 'English',
            arabic: 'العربية',
        },

        // Context Switcher
        context: {
            myworkspace: 'My Workspace',
            project: 'Projects',
            team: 'Teams',
            organizations: 'Organizations',
            selectContext: 'Select a context...',
        },

        // Sidebar Navigation
        sidebar: {
            home: 'Home',
            proposal: 'Proposal',
            team: 'Project Team',
            timeline: 'Timelines',
            board: 'Task Board',
            tasks: 'Task List',
            communication: 'Communication',
            events: 'Events',
            leaderboard: 'Leaderboard',
            reports: 'Reports',
            financials: 'Financials',
            partnerships: 'Partnerships',
            content: 'Content',
            docs: 'Docs',
            join: 'Join',
            analysis: 'Analysis',
            eventing: 'Eventing',
            expand: 'Expand Sidebar',
            collapse: 'Collapse Sidebar',

            projects: 'Projects',
            teams: 'Teams',
            profile: 'Profile',
            settings: 'Settings',

            collaborationHub: 'Collaboration',
            workflowHub: 'Workflow',
            you: 'You',
        },

        // Authentication Pages
        auth: {
            login: 'Login',
            loginTitle: 'Sign in to your account',
            loginButton: 'Enter Platform',
            register: 'Register',
            registerTitle: 'Create a new account',
            registerLink: 'Sign up',
            registerButton: 'Create Account',
            logout: 'Logout',
            forgotPassword: 'Forgot Password',
            resetPassword: 'Reset Password',
            email: 'Email',
            password: 'Password',
            fullName: 'Full Name',
            dontHaveAccount: "Don't have an account?",
            alreadyHaveAccount: 'Already have an account?',
            loginSuccess: 'Login successful!',
            registerSuccess: 'Registration successful. Please log in.',
            sessionExpired: 'Your session has expired. Please log in again.',
            networkError: 'Network error. Please check your connection.',

            emailPlaceholder: 'Email Address',
            passwordPlaceholder: 'Password',
            telegramLogin: 'Sign in with Telegram',
            telegramLoginProcessing: 'Processing Telegram login...',
            orSignInWith: 'Or sign in with',

            fullNamePlaceholder: 'Full Name',
            usernamePlaceholder: 'Username',
            telegramRegisterTitle: 'Complete Telegram Sign-up',
            telegramRegisterButton: 'Complete & Sign In',
            loginLink: 'Log in',
        },

        // Header & User Menu
        header: {
            notifications: 'Notifications',
        },

        // Proposal & Docs Pages
        proposalPage: {
            addNewSection: 'Add New Section',
            teamIntroTitle: 'Meet the Project Team',
            joinSectionTitle: 'Interested in Collaborating?',
            joinSectionDesc: "We're always looking for talented people to join the Ham-Qadam teams. If our vision resonates with you, submit your application.",
            joinButton: 'Join Our Team',
            editContent: 'Edit Content',
            saveContent: 'Save Changes',
        },

        // Team & Member Details
        teamPage: {
            membersTitle: 'Key Team Members',
            synergyMapTitle: 'Team Synergy Map',
            synergyLead: 'Leadership',
            synergyBackend: 'Backend',
            synergyFrontend: 'Frontend',
            synergyBot: 'Bot',
            synergyDesign: 'Design',
        },
        memberModal: {
            responsibilities: 'Areas of Responsibility:',
            confirmRole: 'Confirm Membership & Accept Responsibilities',
            roleConfirmed: 'Membership Confirmed',
            waitingConfirm: 'Waiting For Confirmation',
            uploadAvatar: 'Upload Avatar',
        },

        // Communication Page
        communicationPage: {
            messagePlaceholder: 'Write your message here...',
            selectConversation: 'Select a conversation to begin',
        },
    },
    ar: {
        dir: 'rtl',
        // General UI
        appName: 'هم‌قدم',
        appDescription: 'منصتك المتكاملة للعمل الجماعي وإدارة المشاريع',
        loading: 'جار التحميل...',
        error: 'حدث خطأ',
        save: 'حفظ',
        cancel: 'إلغاء',
        close: 'إغلاق',
        edit: 'تعديل',
        delete: 'حذف',
        confirm: 'تأكيد',
        profile: 'الملف الشخصي',
        settings: 'الإعدادات',

        // Theme & Language
        theme: {
            lightMode: 'الوضع الفاتح',
            darkMode: 'الوضع الداكن',
            toggleTheme: 'تبديل السمة',
        },
        language: {
            changeLanguage: 'تغيير اللغة',
            persian: 'فارسی',
            english: 'English',
            arabic: 'العربية',
        },

        // Context Switcher
        context: {
            myworkspace: 'مساحة العمل الخاصة بي',
            project: 'المشاريع',
            team: 'الفرق',
            organizations: 'المنظمات',
            selectContext: 'اختر مساحة...',
        },

        // Sidebar Navigation
        sidebar: {
            home: 'الرئيسية',
            proposal: 'الاقتراح',
            team: 'فريق المشروع',
            timeline: 'الجداول الزمنية',
            board: 'لوحة المهام',
            tasks: 'قائمة المهام',
            communication: 'التواصل',
            events: 'الأحداث',
            leaderboard: 'لوحة الصدارة',
            reports: 'التقارير',
            financials: 'المالية',
            partnerships: 'الشراكات',
            content: 'المحتوى',
            docs: 'المستندات',
            join: 'انضم',
            analysis: 'التحليل',
            eventing: 'الفعاليات',
            expand: 'توسيع الشريط الجانبي',
            collapse: 'طي الشريط الجانبي',

            projects: 'المشاريع',
            teams: 'الفِرَق',
            profile: 'الملف الشخصي',
            settings: 'الإعدادات',

            collaborationHub: 'التعاون',
            workflowHub: 'سير العمل',
            you: 'أنت',
        },

        // Authentication Pages
        auth: {
            login: 'تسجيل الدخول',
            loginTitle: 'سجل الدخول إلى حسابك',
            loginButton: 'الدخول إلى المنصة',
            register: 'تسجيل',
            registerTitle: 'إنشاء حساب جديد',
            registerLink: 'سجل الآن',
            registerButton: 'إنشاء حساب',
            logout: 'تسجيل الخروج',
            forgotPassword: 'هل نسيت كلمة المرور',
            resetPassword: 'إعادة تعيين كلمة المرور',
            email: 'البريد الإلكتروني',
            password: 'كلمة المرور',
            fullName: 'الاسم الكامل',
            dontHaveAccount: 'ليس لديك حساب؟',
            alreadyHaveAccount: 'هل لديك حساب بالفعل؟',
            loginSuccess: 'تم تسجيل الدخول بنجاح!',
            registerSuccess: 'تم التسجيل بنجاح. الرجاء تسجيل الدخول.',
            sessionExpired: 'انتهت صلاحية جلستك. الرجاء تسجيل الدخول مرة أخرى.',
            networkError: 'خطأ في الشبكة. يرجى التحقق من اتصالك.',

            emailPlaceholder: 'البريد الإلكتروني',
            passwordPlaceholder: 'كلمة المرور',
            telegramLogin: 'تسجيل الدخول عبر تليجرام',
            telegramLoginProcessing: 'جاري معالجة تسجيل الدخول عبر تليجرام...',
            orSignInWith: 'أو سجل الدخول باستخدام',

            fullNamePlaceholder: 'الاسم الكامل',
            usernamePlaceholder: 'اسم المستخدم',
            telegramRegisterTitle: 'إكمال التسجيل عبر تليجرام',
            telegramRegisterButton: 'إكمال وتسجيل الدخول',
            loginLink: 'تسجيل الدخول',
        },

        // Header & User Menu
        header: {
            notifications: 'الإشعارات',
        },

        // Proposal & Docs Pages
        proposalPage: {
            addNewSection: 'إضافة قسم جديد',
            teamIntroTitle: 'تعرف على فريق المشروع',
            joinSectionTitle: 'هل أنت مهتم بالتعاون؟',
            joinSectionDesc: 'نبحث دائمًا عن الموهوبين للانضمام إلى فرق هم‌قدم. إذا كانت رؤيتنا تروق لك، فقدم طلبك.',
            joinButton: 'انضم إلى فريقنا',
            editContent: 'تعديل المحتوى',
            saveContent: 'حفظ التغييرات',
        },

        // Team & Member Details
        teamPage: {
            membersTitle: 'أعضاء الفريق الرئيسيون',
            synergyMapTitle: 'خريطة تآزر الفريق',
            synergyLead: 'القيادة',
            synergyBackend: 'الخلفية',
            synergyFrontend: 'الواجهة الأمامية',
            synergyBot: 'البوت',
            synergyDesign: 'التصميم',
        },
        memberModal: {
            responsibilities: 'مجالات المسؤولية:',
            confirmRole: 'تأكيد العضوية وقبول المسؤوليات',
            roleConfirmed: 'تم تأكيد العضوية',
            waitingConfirm: 'في انتظار التأكيد',
            uploadAvatar: 'تحميل الصورة الرمزية',
        },

        // Communication Page
        communicationPage: {
            messagePlaceholder: 'اكتب رسالتك هنا...',
            selectConversation: 'اختر محادثة للبدء',
        },
    },
};