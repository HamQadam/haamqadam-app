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
        appName: 'همقدم',
        "appDescription": "همقدم یک اکوسیستم آنلاین است که افراد را برای کار روی پروژه‌های واقعی و معنادار گرد هم می‌آورد.",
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
        "theme": {
            "customizeTitle": "شخصی‌سازی تم",
            "customizeDescription": "تمی را انتخاب کنید که با استایل شما هماهنگ است. تغییرات به صورت زنده پیش‌نمایش داده می‌شوند.",
            "searchPlaceholder": "جستجوی تم...",
            "lightMode": "حالت روشن",
            "darkMode": "حالت تاریک",
            "customize": "شخصی‌سازی",
            noResultsFound: "هیچ نتیجه‌ای یافت نشد"
        },
        "themes": {
            "light": { "name": "روشن", "description": "یک تم تمیز و دلنشین، ایده‌آل برای استفاده در روز و خوانایی بالا." },
            "dark": { "name": "تاریک", "description": "یک تم زیبا و راحت برای چشم در محیط‌های کم‌نور." },
            "monochrome": { "name": "تک‌رنگ", "description": "یک تم کلاسیک سیاه و سفید برای ظاهری مینیمال و قوی." },
            "corporate": { "name": "شرکتی", "description": "یک تم حرفه‌ای و تمیز با تمرکز بر رنگ‌های آبی." },
            "slate": { "name": "سنگ لوح", "description": "یک تم خاکستری مدرن و سرد، حرفه‌ای و در عین حال شیک." },
            "cyberpunk": { "name": "سایبرپانک", "description": "فناوری پیشرفته و زندگی سطح پایین. نئون در پس‌زمینه‌ای تاریک و خشن." },
            "solarized": { "name": "سولارایزد", "description": "یک تم متعادل با کنتراست پایین که برای برنامه‌نویسی طراحی شده است." },
            "retroWave": { "name": "موج رترو", "description": "تمی با الهام از دهه ۸۰ میلادی با صورتی‌ها و فیروزه‌ای‌های درخشان." },
            "cottonCandy": { "name": "پشمک", "description": "یک تم نرم و شیرین با رنگ‌های پاستلی صورتی و آبی." },
            "nebula": { "name": "سحابی", "description": "رنگ‌های فضای عمیق با صورتی‌ها و آبی‌های گازی و درخشان." },
            "radioactive": { "name": "رادیواکتیو", "description": "یک تم کثیف و تاریک با سبزهای درخشان و زردهای خطر." },
            "candy": { "name": "آب‌نبات", "description": "یک تم شاد و شیرین با آبی‌های آدامسی و صورتی پاستلی." },
            "vinyl": { "name": "واینیل قدیمی", "description": "یک تم رترو با خاکستری‌های گرم، سبزآبی و نارنجی." },
            "forest": { "name": "نجوای جنگل", "description": "سبزهای عمیق و رنگ‌های خاکی، با الهام از یک جنگل ساکت." },
            "oceanic": { "name": "عمق اقیانوس", "description": "آبی‌های سرد و سفیدهای شنی، تداعی‌گر حس اقیانوس." },
            "desert": { "name": "تپه‌های شنی", "description": "رنگ‌های گرم و شنی با یک رنگ آبی خنک به عنوان لهجه." },
            "lavender": { "name": "دشت اسطوخودوس", "description": "بنفش‌های ملایم و سبزهای مریم‌گلی برای حسی آرام و معطر." },
            "autumn": { "name": "بیشه پاییزی", "description": "نارنجی‌های گرم، قهوه‌ای‌های عمیق و بژهای کرمی پاییز." },
            "winter": { "name": "سرمای زمستان", "description": "آبی‌های یخی و خاکستری‌های سرد که صبح یک روز زمستانی را تداعی می‌کند." },
            "volcano": { "name": "خاکستر آتشفشان", "description": "رنگ‌های تیره و خاکستری با یک لهجه نارنجی آتشین گدازه." },
            "roseGold": { "name": "رزگلد", "description": "یک تم زیبا و مدرن با رنگ صورتی متالیک." },
            "deepSea": { "name": "اعماق دریا", "description": "آبی‌های نیمه‌شب با سبزآبی‌ها و بنفش‌های شب‌تاب." },
            "sunset": { "name": "درخشش غروب", "description": "صورتی‌های درخشان، نارنجی‌ها و سرخابی‌های عمیق یک غروب." },
            "matcha": { "name": "سبز ماچا", "description": "یک تم آرامش‌بخش با رنگ‌های سبز ملایم چای ماچا." },
            "ghost": { "name": "شبح‌وار", "description": "یک تم اثیری با رنگ‌های کم‌رنگ و نیمه‌شفاف." },
            "coffee": { "name": "کافی‌شاپ", "description": "قهوه‌ای‌های گرم و غنی و رنگ‌های کرمی یک کافه دنج." },
            "strawberry": { "name": "کرم توت‌فرنگی", "description": "یک تم شیرین و سبک با رنگ‌های صورتی توت‌فرنگی." },
            "spooky": { "name": "ترسناک", "description": "یک تم هالووین با نارنجی کدوتنبل و بنفش‌های عمیق." },
            "festive": { "name": "جشنواره", "description": "یک تم کریسمس با قرمز بابا نوئل، سبز کاج و طلایی." },
            "clay": { "name": "سفالگری", "description": "رنگ‌های خاکی سفالی با یک لهجه آبی لعاب‌دار." },
            "jungle": { "name": "جنگل سرسبز", "description": "سبزهای عمیق جنگل با لهجه‌های گل‌های رنگارنگ و عجیب." },
            "arcticNight": { "name": "شب قطبی", "description": "آبی‌های شب قطبی با بنفش‌ها و فیروزه‌ای‌های درخشان شفق قطبی." },
            "sakura": { "name": "شکوفه ساکورا", "description": "یک تم سبک و لطیف با الهام از شکوفه‌های گیلاس." },
            "honeycomb": { "name": "کندوی عسل", "description": "یک تم تاریک با لهجه‌های طلایی عسل و کهربا." },
            "redwood": { "name": "جنگل ردوود", "description": "قهوه‌ای‌های مایل به قرمز عمیق و سبزهای خزه‌ای یک جنگل غول‌پیکر." },
            "blueberry": { "name": "پای بلوبری", "description": "یک تم آرامش‌بخش با آبی‌های عمیق و رنگ‌های خمیری کرمی." },
            "mintChoco": { "name": "شکلات نعنایی", "description": "قهوه‌ای‌های شکلات تلخ با یک لهجه سبز نعنایی باطراوت." },
            "peachy": { "name": "هلویی", "description": "یک تم نرم و گرم با رنگ‌های یک هلوی رسیده." },
            "lilac": { "name": "رویاهای یاسی", "description": "یک تم تاریک با یاسی ملایم و رویایی و بنفش‌های عمیق." },
            "emerald": { "name": "شهر زمرد", "description": "یک تم غنی و درخشان با سبزهای زمردی و طلایی." },
            "nautical": { "name": "دریانوردی", "description": "یک تم قوی با آبی سرمه‌ای، سفید و قرمز سیگنال." },
            "tropical": { "name": "بهشت استوایی", "description": "بژهای شنی، آب سبزآبی عمیق و صورتی گل ختمی." },
            "concrete": { "name": "جنگل بتنی", "description": "یک تم شهری و تاریک با خاکستری‌های بتنی و زرد احتیاط." },
            "graphite": { "name": "گرافیت", "description": "یک تم تاریک تک‌رنگ و سرد با سایه‌هایی از خاکستری." },
            "marble": { "name": "مجسمه مرمر", "description": "یک تم تمیز و زیبا با سفیدهای مات و رگه‌های خاکستری سرد." },
            "sepia": { "name": "سپیا", "description": "یک تم قدیمی با کاغذ رنگ‌پریده و جوهر قهوه‌ای تیره." },
            "retro": { "name": "رترو دهه ۷۰", "description": "یک تم باحال با سبز آووکادو، طلایی خرمن و نارنجی." },
            "pastel": { "name": "پاستلی", "description": "یک تم نرم و سبک با آبی‌های آسمانی، صورتی‌ها و زردهای ملایم." },
            "artDeco": { "name": "آرت دکو", "description": "یک تم زیبا با طلایی هندسی و آبی نیمه‌شب." },
            "impressionism": { "name": "امپرسیونیسم", "description": "یک تم نرم و مه‌آلود با رنگ‌های یک نقاشی از مونه." },
            "psychedelic": { "name": "روانگردان دهه ۶۰", "description": "یک تم شاد و درخشان با صورتی‌های الکتریکی و نارنجی‌ها." },
            "brutalism": { "name": "بروتالیسم", "description": "یک تم قوی و کاربردی با بتن خام و لبه‌های تیز." },
            "popArt": { "name": "پاپ آرت", "description": "یک تم جسورانه با کنتراست بالا با الهام از اندی وارهول." },
            "minimalistZen": { "name": "ذن مینیمالیستی", "description": "یک تم آرام و ساده با رنگ‌های شن، سنگ و بامبو." },
            "islamicGoldenAge": { "name": "عصر طلایی اسلام", "description": "شن‌های صحرا با لاجورد، فیروزه و خوشنویسی طلا." },
            "crusades": { "name": "جنگ‌های صلیبی", "description": "پوست‌نوشته فرسوده، فولاد زره زنجیری و قرمز صلیب تمپلارها." },
            "greekMythology": { "name": "اساطیر یونان", "description": "آسمان اژه، معابد مرمرین و طلای المپیک." },
            "ancientEgypt": { "name": "مصر باستان", "description": "شن جیزه، آبی رود نیل و طلای فرعون." },
            "vikingAge": { "name": "عصر وایکینگ‌ها", "description": "خاکستری آبدره، چوب کشتی و قرمز عقاب خونین." },
            "feudalJapan": { "name": "ژاپن فئودال", "description": "کاغذ برنج، سیاه مرکب سومی و قرمز دروازه توری." },
            "romanEmpire": { "name": "امپراتوری روم", "description": "سنگ تراورتن، قرمز امپراتوری و بنفش صور." },
            "manuscript": { "name": "نسخه خطی قدیمی", "description": "پوست‌نوشته کهنه، جوهر پریده‌رنگ و قرمز مهر و موم." },
            "steampunk": { "name": "استیم‌پانک", "description": "چوب تیره، کاغذ کهنه و برنج صیقلی." },
            "vampire": { "name": "خون‌آشام", "description": "سیاه‌های گوتیک و نقره‌ای مهتاب، با لهجه قرمز خون." },
            "sherlockHolmes": { "name": "شرلوک هلمز", "description": "چوب ماهون، زرد نور چراغ گازی و سبز زمردی." },
            "cosmicHorror": { "name": "وحشت کیهانی", "description": "فضاهای خالی ناشناخته، سبزهای بیمارگونه و بنفش‌های جنون‌آمیز." },
            "postApocalyptic": { "name": "پساآخرالزمانی", "description": "فلز زنگ‌زده، استخوان سفیدشده و سبز زیتونی نظامی." },
            "fairyTale": { "name": "افسانه پریان", "description": "تمی خیال‌انگیز با برگ‌های آفتاب‌خورده و صورتی گرد پریان." },
            "steampunkInventor": { "name": "مخترع استیم‌پانک", "description": "چوب ماهون روغنی، کاغذ نقشه و مس صیقلی." },
            "pirateCove": { "name": "خلیج دزدان دریایی", "description": "دریاهای طوفانی، نقشه‌های گنج و سکه‌های طلای اسپانیایی." },
            "wildWest": { "name": "غرب وحشی", "description": "چوب کاج کهنه، جین فرسوده و غبار رس قرمز." },
            "atlantis": { "name": "آتلانتیس", "description": "آب اعماق دریا، نور شب‌تاب و طلای اوریکالکوم." },
            "kingArthur": { "name": "دربار شاه آرتور", "description": "سنگ کملات، آبی سلطنتی و قرمز اژدها." },
            "peakyBlinders": { "name": "پیکی بلایندرز", "description": "رنگ‌های صنعتی کثیف با طلایی ویسکی و خاکستری فولادی." },
            "jediOrder": { "name": "فرقه جدای", "description": "سنگ معبد، ردای قهوه‌ای و شمشیرهای نوری آبی/سبز." },
            "sithEmpire": { "name": "امپراتوری سیث", "description": "سیاه ابسیدین، خاکستری امپراتوری و لهجه شمشیر نوری قرمز." },
            "interstellar": { "name": "میان‌ستاره‌ای", "description": "سیاه فضای عمیق با سفید نمایشگر و طلایی کرم‌چاله." },
            "bladeRunner": { "name": "بلید رانر ۲۰۴۹", "description": "یک شب دیستوپیایی با نارنجی هولوگرام و فیروزه‌ای جوی." },
            "duneArrakis": { "name": "تل‌ماسه: آراکیس", "description": "صخره صحرا، شن روشن و چشم‌های آبی ادویه." },
            "noir": { "name": "نوآر", "description": "یک تم سیاه و سفید با کنتراست بالا و رگه‌ای از قرمز." },
            "filmNoir": { "name": "فیلم نوآر", "description": "شب‌های بارانی، دود سیگار و بژ بارانی کارآگاه." },
            "madMax": { "name": "مکس دیوانه", "description": "یک طوفان شن صحرا با فلز زنگ‌زده و آتش جنگجویان." },
            "greatGatsby": { "name": "گتسبی بزرگ", "description": "شب‌های دهه ۲۰ با طلایی شامپاین و سفید آرت دکو." },
            "matrix": { "name": "ماتریکس", "description": "سیاه مطلق با کد سبز درخشان و آبشاری." },
            "eightBit": { "name": "آرکید ۸ بیتی", "description": "رنگ‌های تاریک آرکید با سرخابی، فیروزه‌ای و زرد." },
            "gtaViceCity": { "name": "جی‌تی‌ای: وایس سیتی", "description": "آسمان شب دهه ۸۰ با صورتی نئون و آبی الکتریکی." },
            "redDead": { "name": "رد دد", "description": "یک سالون پرگرد و غبار با چرم فرسوده و آبی فلز اسلحه." },
            "witcher3": { "name": "ویچر ۳", "description": "سنگ قلعه با آتش ایگنی و جادوی آرد." },
            "eldenRing": { "name": "الدن رینگ", "description": "خرابه‌های در حال فروپاشی با درخشش طلایی اردتری." },
            "zeldaHyrule": { "name": "زلدا: هایرول", "description": "دشت‌های هایرول، آبی شمشیر استاد و طلای تریفورس." },
            "gtaSanAndreas": { "name": "جی‌تی‌ای: سن آندریاس", "description": "سبز خیابان گروو، بنفش بالاس و حال و هوای دهه ۹۰." },
            "juventus": { "name": "یوونتوس", "description": "راه‌راه‌های کلاسیک سیاه و سفید بیانکونری." },
            "barcelona": { "name": "بارسلونا", "description": "آبی عمیق و اناری نمادین بلوگرانا." },
            "realMadrid": { "name": "رئال مادرید", "description": "سفید بی‌نقص لوس بلانکوس با طلایی و بنفش." },
            "liverpoolFc": { "name": "لیورپول", "description": "قرمز پرشور آنفیلد با لهجه‌های سفید و سبز." },
            "manCity": { "name": "منچستر سیتی", "description": "آبی آسمانی اتحاد با آبی تیره و شرابی." },
            "breakingBad": { "name": "بریکینگ بد", "description": "رنگ‌های صحرا، سبز ون و آبی نمادین مت 'آسمان آبی'." },
            "rapture": { "name": "رپچر", "description": "یک شهر آرت دکوی در حال پوسیدگی زیر دریا. برنج کدر و نئون." },
            "mobyDick": { "name": "موبی دیک", "description": "یک دریای طوفانی، عاج کهنه و نهنگ سفید گریزان." },
            "theGodfather": { "name": "پدرخوانده", "description": "اتاق‌های تاریک با تُن سپیا، قرمزهای عمیق و چوب غنی." },
            "titanic": { "name": "تایتانیک", "description": "اقیانوس اطلس سرد و عمیق، فلز زنگ‌زده و سفید کوه یخ." },
            "grandBudapest": { "name": "گرند بوداپست", "description": "رنگ‌های پاستلی عجیب مندل و بنفش زوبروکا." },
            "interstellarGargantua": { "name": "گارگانتوا", "description": "زیبایی وحشتناک دیسک برافزایشی یک سیاه‌چاله." },
            "hotelTransylvania": { "name": "هتل ترانسیلوانیا", "description": "یک تم گوتیک سرگرم‌کننده با فوشیای میویس و رنگ‌های هیولاها." },
            "spongebobSquarepants": { "name": "باب اسفنجی", "description": "یک تم حبابی و زیرآبی از بیکینی باتم." },
            "rickAndMorty": { "name": "ریک و مورتی", "description": "ماجراهای بین‌بعدی با سبز پورتال و پاستل‌های علمی-تخیلی." },
            "adventureTime": { "name": "وقت ماجراجویی", "description": "رنگ‌های ریاضیاتی سرزمین اوو." },
            "samuraiJack": { "name": "سامورایی جک", "description": "یک تم بسیار استایلیزه از نور، تاریکی و شرافت." },
            "spiderVerse": { "name": "دنیای عنکبوتی", "description": "یک سبک هنری کتاب کمیک گلیچ‌دار با رنگ‌های درخشان و آفست." },
            "futurama": { "name": "فیوچراما", "description": "دنیای رترو-فوتوریستی پلنت اکسپرس." },
            "spiritedAway": { "name": "شهر اشباح", "description": "دنیای مسحورکننده و مرموز حمام ارواح." },
            "akiraNeoTokyo": { "name": "آکیرا: نئو-توکیو", "description": "دنیای انفجاری و سایبرپانکی نئو-توکیو در شب." },
            "ghostInTheShell": { "name": "شبح درون پوسته", "description": "یک آینده سایبرنتیک غم‌انگیز با خاکستری‌های شهری و فیروزه‌ای." },
            "falloutVault": { "name": "پناهگاه فال‌اوت", "description": "آبی و زرد کاربردی یک پناهگاه والت-تک." },
            "darkSoulsFirelink": { "name": "دارک سولز: فایرلینک", "description": "اخگرهای در حال مرگ و سنگ فرسوده یک دنیای متروک." },
            "bloodborneYharnam": { "name": "بلادبورن: یارنام", "description": "خیابان‌های گوتیک و پر از هیولا زیر یک ماه رنگ‌پریده." },
            "starcraftProtoss": { "name": "استارکرفت: پروتاس", "description": "فناوری پیشرفته آیور با انرژی سایونیک." },
            "starcraftZerg": { "name": "استارکرفت: زِرگ", "description": "یک تم ارگانیک و در حال تکامل از سوآرم." },
            "tronLegacy": { "name": "ترون: میراث", "description": "یک مرز دیجیتال از موتورهای نوری درخشان روی یک شبکه تاریک." },
            "hadesUnderworld": { "name": "هادس: دنیای زیرین", "description": "یک برداشت شیک و کمیک‌بوکی از دنیای زیرین یونان." },
            "stardewValley": { "name": "دره استاردیو", "description": "جذابیت گرم و روستایی یک زندگی کشاورزی آرام." },
            "controlFbc": { "name": "کنترل: FBC", "description": "معماری بروتالیستی و خشک قدیمی‌ترین خانه." },
            "deathStranding": { "name": "دث استرندینگ", "description": "یک دنیای متروک و زیبا از سبز، خاکستری و فناوری." },
            "portalAperture": { "name": "پورتال: اپرچر", "description": "آزمایشگاه‌های تمیز، استریل و خطرناک اپرچر ساینس." },
            "finalFantasyViiMidgar": { "name": "فاینال فانتزی ۷: میدگار", "description": "یک شهر تاریک و صنعتی که با انرژی درخشان ماکو کار می‌کند." },
            "animalCrossing": { "name": "انیمال کراسینگ", "description": "یک تم دوستانه و ملایم برای یک زندگی جزیره‌ای آرام." },
            "eldenRingCaelid": { "name": "الدن رینگ: کیلید", "description": "یک منظره فاسد و خطرناک که توسط پوسیدگی اسکارلت بلعیده شده." },
            "wowHorde": { "name": "وارکرفت: هورد", "description": "قدرت وحشی و شرافت هورد. لوک'تار اوگار!" },
            "wowAlliance": { "name": "وارکرفت: آ라이언س", "description": "سنت اصیل و غرور آ라이언س. برای استورم‌ویند!" },
            "houseStark": { "name": "خاندان استارک", "description": "شمال سرد و شرافتمند. زمستان در راه است." },
            "houseLannister": { "name": "خاندان لنیستر", "description": "زرشکی و طلای غنی. یک لنیستر همیشه قرضش را ادا می‌کند." },
            "houseTargaryen": { "name": "خاندان تارگرین", "description": "سیاه و قرمز اژدها. آتش و خون." },
            "nineteenEightyFourIngsoc": { "name": "۱۹۸۴: اینگساک", "description": "یک تم سرکوبگر و بروتالیستی. برادر بزرگ تو را می‌بیند." },
            "duneFremen": { "name": "تل‌ماسه: فرمن", "description": "صحرای عمیق، استیل‌سوت‌ها و چشم‌های آبی ایباد." },
            "rivendell": { "name": "ریوندل", "description": "زیبایی اثیری و پاییزی پناهگاه الف‌ها." },
            "mordor": { "name": "موردور", "description": "سرزمین تاریک و خاکستری سایه و آتش. کسی نمی‌تواند به سادگی وارد آنجا شود." },
            "renaissancePainting": { "name": "نقاشی رنسانس", "description": "رنگ‌های غنی و عمیق یک شاهکار رنگ روغن." },
            "sovietConstructivism": { "name": "کانستراکتیویسم شوروی", "description": "یک تم جسورانه و هندسی از قرمز، بژ و سیاه." },
            "victorianGaslight": { "name": "نور چراغ گازی ویکتوریایی", "description": "اتمسفر دودی و مرموز یک خیابان لندنی با چراغ‌های گازی." },
            "ageOfEnlightenment": { "name": "عصر روشنگری", "description": "ظرافت منطقی علم و فلسفه." },
            "shogunEdo": { "name": "شوگون: دوره ادو", "description": "ظرافت منظم لاک، ابریشم و فولاد." },
            "aztecEmpire": { "name": "امپراتوری آزتک", "description": "فیروزه، یشم و طلای درخشان از دنیای مزوآمریکا." },
            "ageOfSail": { "name": "عصر دریانوردی", "description": "ماجراجویی در دریاهای آزاد با آبی سرمه‌ای و برنج." },
            "bauhaus": { "name": "باهاوس", "description": "یک تم کاربردی و هندسی از رنگ‌های اصلی." },
            "ukiyoE": { "name": "اوکی‌یوئه", "description": "دنیای شناور چاپ‌های چوبی ژاپنی." },
            "artNouveau": { "name": "آرت نوو", "description": "خطوط ارگانیک و روان با سبز، طلایی و یاسی." },
            "suprematism": { "name": "سوپره‌ماتیسم", "description": "یک تم قوی و هندسی از احساس هنری خالص." },
            "acidJazz": { "name": "اسید جز", "description": "یک تم باحال و جذاب با نارنجی‌ها، بنفش‌ها و سبزآبی‌های ملایم." },
            "lofiBeats": { "name": "لو-فای بیتس", "description": "یک تم دنج و آرام برای مطالعه، خواب یا استراحت." },
            "blackMetal": { "name": "بلک متال", "description": "یک تم خام با کنتراست بالا از سیاه و سفید یخ‌زده." },
            "synthwave84": { "name": "سینث‌ویو ۸۴", "description": "یک تم غرق در نئون از موسیقی الکترونیک دهه ۸۰." },
            "wabiSabi": { "name": "وابی-سابی", "description": "یک تم آرام که زیبایی نقص را جشن می‌گیرد." },
            "goldenRatio": { "name": "نسبت طلایی", "description": "یک تم هماهنگ بر اساس نسبت الهی." },
            "artDecoDark": { "name": "آرت دکو تاریک", "description": "هندسه زیبای آرت دکو برای یک محیط تاریک." },
            "hamQadamLight": { "name": "همقدم روشن", "description": "یک تم گرم و دعوت‌کننده که نماد همراهی است." },
            "hamQadamDark": { "name": "همقدم تاریک", "description": "یک تم عمیق و آرامش‌بخش برای یک همسفر قابل اعتماد." },
            "massEffectCerberus": { "name": "مس افکت: سربروس", "description": "زیبایی‌شناسی شیک و فناورانه سازمان طرفدار انسان." },
            "warhammer40kImperium": { "name": "وارهمر ۴۰k: امپریوم", "description": "تاریکی گریم و گوتیک آینده دور." },
            "solarpunk": { "name": "سولارپانک", "description": "یک آینده خوش‌بینانه از فناوری سبز، برنج و طبیعت." },
            "lunarpunk": { "name": "لونارپانک", "description": "یک آینده تاریک و عرفانی با نورهای زیستی و نقره." },
            "glassmorphism": { "name": "شیشه‌گرایی", "description": "یک تم مدرن و نیمه‌شفاف که شبیه شیشه مات است." },
            "claymorphism": { "name": "خاک‌گرایی", "description": "یک تم سه‌بعدی نرم و دوستانه با عناصر پفکی و خاکی." },
            "darkMatterEngine": { "name": "موتور ماده تاریک", "description": "یک تم آینده‌نگرانه که با انرژی عجیب و فیزیک ناشناخته کار می‌کند." },
            "holographicInterface": { "name": "رابط هولوگرافیک", "description": "یک تم نیمه‌شفاف با عناصر درخشان و آینده‌نگرانه." },
            "brutalistWeb": { "name": "وب بروتالیستی", "description": "یک تم خام و بدون استایل با تمرکز بر عملکرد خالص." },
            "chaosTheory": { "name": "نظریه آشوب", "description": "یک تم غیرقابل پیش‌بینی که در آن نظم از دل بی‌نظمی بیرون می‌آید." },
            "tesseract": { "name": "تسراکت", "description": "یک تم ذهن‌خراش با الهام از ابعاد بالاتر." },
            "thunderstorm": { "name": "توفان تندری", "description": "ابرهای تاریک و طوفانی با جرقه‌های صاعقه." },
            "firstSnow": { "name": "اولین برف", "description": "یک تم تمیز و ساکت که آرامش یک بارش برف را به تصویر می‌کشد." },
            "denseFog": { "name": "مه غلیظ", "description": "یک تم با کنتراست پایین و مرموز که در آن اشکال پنهان شده‌اند." },
            "serenity": { "name": "آرامش", "description": "یک تم آرام و صلح‌آمیز با رنگ‌های نرم و مات." },
            "melancholy": { "name": "مالیخولیا", "description": "یک تم ساکت و غمگین برای یک روز بارانی و تفکر." },
            "blacklightParty": { "name": "مهمانی بلک‌لایت", "description": "یک تم تاریک با لهجه‌های نئون فلورسنت و درخشان." },
            "oldLibrary": { "name": "کتابخانه قدیمی", "description": "اتمسفر دنج و ساکت کتاب‌های چرمی و کاغذ کهنه." },
            "quantumFoam": { "name": "کف کوانتومی", "description": "یک تم تاریک و پرنویز با ذرات درخشان و گذرا." },
            "flowState": { "name": "حالت غرقگی", "description": "یک تم عمیق و متمرکز برای بهره‌وری و تمرکز." },
            "sushiNigiri": { "name": "سوشی نیگیری", "description": "یک تم تمیز و تازه با الهام از رنگ‌های سوشی." },
            "absinthe": { "name": "آبسنث", "description": "دنیای مرموز و بوهمی پری سبز." },
            "myceliumNetwork": { "name": "شبکه میسلیوم", "description": "یک تم ارگانیک و تاریک با خطوط درخشان و متصل." },
            "espressoDoppio": { "name": "اسپرسو دوبل", "description": "تجربه غنی و شدید یک شات اسپرسوی عالی." },
            "auroraBorealis": { "name": "شفق قطبی", "description": "آسمان تاریکی که با پرده‌های نورانی و رقصان روشن شده است." },
            "canyonlands": { "name": "سرزمین دره‌ها", "description": "صخره‌های قرمز لایه‌لایه و آسمان آبی وسیع صحرا." },
            "geodeCrystal": { "name": "بلور ژئود", "description": "زیبایی بلورین آمتیست، کوارتز و عقیق." },
            "autumnEquinox": { "name": "اعتدال پاییزی", "description": "یک تم متعادل از رنگ‌های گرم پاییزی و آبی‌های سرد آسمان." },
            "deepRainforest": { "name": "جنگل بارانی عمیق", "description": "یک تم تاریک و سرسبز با گیاهان درخشان و رازهای پنهان." },
            "skiLodge": { "name": "کلبه اسکی", "description": "گرمای دنج یک کلبه چوبی در منظره‌ای برفی." },
            "savannahSunset": { "name": "غروب ساوانا", "description": "نارنجی‌های آتشین و بنفش‌های عمیق یک غروب آفریقایی." },
            "neapolitan": { "name": "ناپلی", "description": "ترکیبی خوشمزه از شکلات، وانیل و توت‌فرنگی." },
            "cognitiveDissonance": { "name": "ناهماهنگی شناختی", "description": "یک تم بصری ناآرام با رنگ‌های متضاد و در عین حال عمدی." },
            "lucidDream": { "name": "رویای شفاف", "description": "یک تم اثیری و سورئال با رنگ‌های پاستلی متغیر." },
            "nostalgia": { "name": "نوستالژی", "description": "یک تم گرم و رنگ‌پریده مانند خاطره‌ای از یک بعد از ظهر تابستانی." },
            "zenith": { "name": "اوج", "description": "یک تم روشن و دلنشین که نمایانگر بالاترین نقطه خورشید است." },
            "nadir": { "name": "حضیض", "description": "یک تم عمیق و تاریک که نمایانگر پایین‌ترین نقطه مغاک است." },
            "chiaroscuro": { "name": "کیاروسکورو", "description": "یک تم دراماتیک و با کنتراست بالا از سایه‌های عمیق و نور متمرکز." },
            "dystopianMetropolis": { "name": "کلان‌شهر دیستوپیایی", "description": "یک تم کثیف و نئونی برای آینده‌ای بارانی و سرکوبگر." },
            "bloodMoon": { "name": "ماه خونین", "description": "یک تم شوم و تاریک زیر نور وهم‌آور یک ماه سرخ." },
            "steampunkAirship": { "name": "کشتی هوایی استیم‌پانک", "description": "تمی از برنج، چوب ماهون و پارچه کرباس که در میان ابرها سفر می‌کند." },
            "cybernetics": { "name": "سایبرنتیک", "description": "تمی از کروم صیقلی، فیبر کربن و سیم‌های LED درخشان." },
            "fairyGrotto": { "name": "غار پریان", "description": "یک غار جادویی و پنهان با قارچ‌های درخشان و برکه‌های مهتابی." },
            "scorchingSun": { "name": "خورشید سوزان", "description": "یک تم روشن و رنگ‌پریده که شدت آفتاب صحرا را تداعی می‌کند." },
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
            course: 'دوره‌ها',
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
            profile: 'رزومه',
            settings: 'تنظیمات',

            collaborationHub: 'همکاری',
            workflowHub: 'جریان کار',
            you: 'شما',

            "personal": "شخصی",
            management: "مدیریت",
            focus: "تمرکز",

            "lock": "قفل کردن نوار کناری",
            "unlock": "باز کردن قفل نوار کناری",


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



            forgotPasswordLink: "رمز عبور را فراموش کرده‌اید؟",
            orSignUpWith: "یا ثبت نام با",
            signInWith: "ورود با",
            rememberedPassword: "رمز عبور خود را به یاد آوردید؟",
            backToLogin: "بازگشت به صفحه ورود",
            sendResetLink: "ارسال لینک بازیابی",
            emailSentTitle: "ایمیل ارسال شد!",
            emailSentDescription: "اگر ایمیل وارد شده صحیح باشد، لینک بازیابی رمز عبور برای شما ارسال خواهد شد.",
            resetPasswordInstruction: "رمز عبور جدید خود را وارد کنید.",
            newPasswordPlaceholder: "رمز عبور جدید",
            confirmPasswordPlaceholder: "تکرار رمز عبور جدید",
            resetPasswordButton: "تغییر رمز عبور",
            resetPasswordSuccessTitle: "رمز عبور تغییر کرد!",
            resetPasswordSuccessDesc: "رمز عبور شما با موفقیت تغییر یافت. اکنون می‌توانید با رمز جدید وارد شوید.",
            telegramRegisterInfo: "برای تکمیل ثبت نام از طریق تلگرام، لطفا فیلدهای زیر را پر کنید.",
            resetPasswordSuccess: "رمز عبور با موفقیت بازنشانی شد.",
            // --- Errors ---
            errors: {
                noResetToken: "توکن بازیابی در آدرس یافت نشد.",
                passwordsDoNotMatch: "رمزهای عبور با یکدیگر مطابقت ندارند.",
                invalidResetToken: "توکن بازیابی نامعتبر است یا منقضی شده.",
                genericResetError: "خطایی در بازیابی رمز عبور رخ داد.",
                oauthFailed: 'احراز هویت از طریق سرویس بیرونی ناموفق بود. لطفاً دوباره تلاش کنید.', // For fa

                "telegramConnectFailed": "اتصال حساب تلگرام ناموفق بود. ممکن است توکن نامعتبر یا منقضی شده باشد. لطفاً دوباره تلاش کنید.",
                "invalidCredentials": "ایمیل یا رمز عبور نامعتبر است.",
                "registrationFailed": "ثبت‌نام ناموفق بود. لطفاً بعداً تلاش کنید.",
            },

            forgotPasswordInstruction: "ایمیل حساب کاربری خود را وارد کنید.",
            joinSuccessTitle: "درخواست ارسال شد!",
            joinSuccessDescription: "درخواست شما با موفقیت ثبت شد. پس از بررسی با شما تماس گرفته خواهد شد.",
            backToHome: "بازگشت به صفحه اصلی",


            "connectTelegramTitle": "برای اتصال تلگرام، وارد شوید",
            "telegramConnectSuccess": "حساب تلگرام با موفقیت متصل شد!",

            "pleaseLogin": "لطفاً برای ادامه وارد شوید."

        },

        // Header & User Menu
        header: {
            openMenu: "باز کردن منوی کناری",
            notifications: "مشاهده اعلان‌ها",
        },

        // Proposal & Docs Pages
        proposalPage: {
            addNewSection: 'افزودن بخش جدید',
            teamIntroTitle: 'معرفی تیم پروژه',
            joinSectionTitle: 'علاقه‌مند به همکاری هستید؟',
            joinSectionDesc: 'ما همیشه به دنبال افراد بااستعداد برای پیوستن به تیم‌های همقدم هستیم. اگر چشم‌انداز ما برای شما جذاب است، درخواست خود را ارسال کنید.',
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

            "description": "مرکز اصلی شما برای گفتگوها، اعلانات و نظرسنجی‌ها.",
            "loadingConversations": "در حال بارگذاری گفتگوها...",
            "conversationsTitle": "گفتگوها",
            "newConversation": "گفتگوی جدید",
            "selectConversationHint": "برای شروع پیام‌رسانی، یک گفتگو از لیست انتخاب کنید.",
            "recording": "در حال ضبط صدا...",
        },

        errors: {
            '404': {
                title: "صفحه مورد نظر یافت نشد",
                description: "متاسفانه صفحه‌ای که به دنبال آن بودید پیدا نشد.",
                ctaButton: "بازگشت به داشبورد"
            },
            "fetchDashboardFailed": "بارگذاری اطلاعات داشبورد با مشکل مواجه شد. لطفاً بعداً تلاش کنید.",
            "fetchTasksFailed": "خطا در دریافت تسک‌ها.",
            "fieldRequired": "این فیلد الزامی است.",
            "formSubmitFailed": "خطا در ارسال فرم. لطفا دوباره تلاش کنید.",

            "handleTaken": "این نام قبلاً گرفته شده است.",
            "missingReservationToken": "توکن رزرو سفر یافت نشد. لطفاً به مرحله قبل بازگردید.",

            "passwordTooShort": "رمز عبور باید حداقل ۸ کاراکتر باشه"
        },

        joinPage: {
            formTitle: "به تیم ما بپیوندید",
            fullName: "نام و نام خانوادگی",
            contactInfo: "اطلاعات تماس (ایمیل یا آیدی تلگرام)",
            skillsPlaceholder: "مهارت‌های شما (مثال: React, Node.js, Figma)",
            yourMessage: "پیام شما (اختیاری)",
            submitRequest: "ارسال درخواست"
        },


        "workflow": {
            "newTask": "تسک جدید",
            "myTasks": "وظایف من",
            "futureTasks": "وظایف آینده",
            "pastTasks": "وظایف انجام‌شده",
            "noTasksForPeriod": "هیچ وظیفه‌ای برای این بازه زمانی یافت نشد.",
            "pastAchievements": "دستاوردهای گذشته",
            "noItemsForDay": "هیچ آیتمی برای این روز وجود ندارد.",
            "noItemsForPeriod": "هیچ آیتمی برای این بازه زمانی وجود ندارد.",
            "daily": "روزانه",
            "weekly": "هفتگی",
            "monthly": "ماهانه",
            "goToToday": "برو به امروز",
            "weekEndingOn": "هفته منتهی به {date}",

            "description": "در زمان سفر کنید و وظایف و دستاوردهای خود را در یک نگاه ببینید.",



            "hubSubtitle": "تمام وظایف، پروژه‌ها و زمان‌بندی‌ها را در یک مکان مدیریت کنید.",
            "view": {
                "board": "بورد",
                "list": "لیست",
                "timeline": "تایم‌لاین",
                "gantt": "گانت",
                "travel": "سفر در زمان"
            },
            "timeTravel": "سفر در زمان"
        },
        "collaboration": {
            "hubSubtitle": "نبض تیم خود را حس کنید و در جریان آخرین فعالیت‌ها قرار بگیرید.",
            "feed": {
                "newMemberJoined": "{user} به تیم «{teamName}» پیوست.",
                "welcome": "خوش آمدید!",
                "newPostBy": "پست جدیدی توسط {user} منتشر شد.",
                "newKudos": "{giver} به {receiver} امتیاز مثبت داد!",
                "sections": {
                    "teamActivities": "فعالیت‌های تیم",
                    "projectNews": "اخبار پروژه"
                }
            },

            "creator": {
                "placeholder": "چه خبر، همقدم؟...",
                "addImage": "افزودن تصویر",
                "addPoll": "ایجاد نظرسنجی",
                "mentionTeam": "منشن کردن تیم",
            },
            "filters": {
                "title": "فیلترها",
                "all": "همه فعالیت‌ها",
                "myTeam": "تیم من",
                "mentions": "منشن‌های من",
                "posts": "پست‌ها و اسناد"
            },
            "events": {
                "title": "رویدادهای پیش‌رو"
            },
        },
        "placeholders": {
            "underConstructionTitle": "این فضا در حال ساخت است",
            "collaborationHubDesc": "اینجا مرکز تعاملات، رویدادها و فعالیت‌های اجتماعی شما خواهد بود.",
            "workflowHubDesc": "به زودی در اینجا می‌توانید در زمان سفر کرده و تمام جریان‌های کاری خود را مدیریت کنید."
        },

        "actions": {
            "cancel": "انصراف",
            "save": "ذخیره تغییرات",
            "edit": "ویرایش",
            "view": "مشاهده",
            "updatePassword": "به‌روزرسانی رمز عبور",
            "viewDetails": "مشاهده جزئیات",
            "viewAll": "مشاهده همه",

            "createProject": "ایجاد پروژه",
            "submitExpense": "ثبت هزینه",
            "sendProposal": "ارسال پیشنهاد",
            "createTeam": "ایجاد تیم",
            "search": "جستجو...",

            "post": "ارسال",
        },
        "profilePage": {
            "noLinks": "هیچ لینکی ثبت نشده است.",
            "addLink": "افزودن لینک",
            "publicProfile": "پروفایل عمومی",
            "accountSettings": "تنظیمات حساب",
            "dangerZone": "ناحیه خطر",
            "bio": "بیوگرافی",
            "noBio": "بیوگرافی ثبت نشده است.",
            "skills": "مهارت‌ها",
            "noSkills": "مهارتی ثبت نشده است.",
            "addSkillPlaceholder": "مهارت را وارد کرده و Enter بزنید...",
            "socialLinks": "لینک‌های اجتماعی",
            "linkPlaceholder": "لینک",
            "notSet": "ثبت نشده",
            "accountSettingsDesc": "جزئیات خصوصی و امنیتی حساب خود را مدیریت کنید.",
            "dangerZoneDesc": "مراقب باشید، این اقدامات دائمی و غیرقابل بازگشت هستند.",
            "deleteAccount": "حذف حساب کاربری من",
            "updateSuccess": "پروفایل با موفقیت به‌روزرسانی شد!",
            "updateError": "خطا در به‌روزرسانی پروفایل.",
            "description": "اطلاعات پروفایل، حساب کاربری و تنظیمات حریم خصوصی خود را مدیریت کنید.",


            "bioPlaceholder": "کمی درباره خودتان بنویسید...",
            "avatarUpdateSuccess": "آواتار با موفقیت به‌روزرسانی شد!",
            "stats": {
                "tasksCompleted": "تسک‌های انجام شده",
                "projectContributions": "مشارکت در پروژه‌ها",
                "kudosPoints": "امتیاز Kudos"
            }


        },
        "entity": {
            "user": "کاربر",
            "project": "پروژه",
            "team": "تیم",
            "task": "وظیفه",
            "organization": "سازمان"
        },

        "events": {
            "createNew": "ایجاد رویداد جدید",
            "today": "امروز",
            "allDay": "تمام روز",
            "previous": "قبلی",
            "next": "بعدی",
            "date": "تاریخ",
            "time": "زمان",
            "event": "رویداد",
            "noEventsInRange": "هیچ رویدادی در این بازه زمانی وجود ندارد.",
            "view": {
                "month": "ماه",
                "week": "هفته",
                "day": "روز",
                "agenda": "برنامه"
            },
            "mock": {
                "sprintPlanning": "جلسه برنامه‌ریزی اسپرینت",
                "weeklyDemo": "دموی هفتگی به مشتری",
                "alphaDeadline": "ددلاین انتشار نسخه آلفا",
                "clientMeeting": "جلسه با مشتری",
            },
        },

        "analysis": {
            "completedTasks": "تسک‌های انجام شده",
            "activeTasks": "تسک‌های در حال انجام",
            "budgetUsed": "بودجه مصرف شده",
            "teamSatisfaction": "رضایت تیم",
            "loading": "در حال بارگذاری داده‌های تحلیلی...",
            "teamPerformance": "عملکرد کلی تیم",
            "tasksByStatus": "وضعیت کلی تسک‌ها"
        },
        "users": {
            "sara": "سارا",
            "ali": "علی",
            "maryam": "مریم",
            "reza": "رضا"
        },
        "tasks": {
            "status": {
                "todo": "برای انجام",
                "inProgress": "در حال انجام",
                "done": "انجام شده",
                "backlog": "بک‌لاگ"
            },

            "titleLabel": "عنوان تسک",
            "titlePlaceholder": "مثلاً: طراحی صفحه اصلی...",
            "assigneeLabel": "مسئول",
            "noAssignee": "بدون مسئول",
            "unassign": "حذف مسئول",
            "priorityLabel": "اولویت",
            "createTask": "ایجاد تسک",
            "statusLabel": "وضعیت",
            "all": "همه",
            "actionsLabel": "اقدامات"
        },

        "board": {
            "newTask": "تسک جدید",
            "loading": "در حال بارگذاری تسک‌ها...",
            "unassigned": "بدون مسئول",
            "noDueDate": "بدون تاریخ",
            "status": {
                "TODO": "برای انجام",
                "IN_PROGRESS": "در حال انجام",
                "IN_REVIEW": "در حال بازبینی",
                "DONE": "انجام شده",
            },
            "priority": {
                "HIGH": "بالا",
                "MEDIUM": "متوسط",
                "LOW": "پایین",
            },
        },

        "timelines": {
            "new": "تایم‌لاین جدید",
            "visibleTimelines": "تایم‌لاین‌های قابل مشاهده",
            "zoom": {
                "day": "روز",
                "week": "هفته",
                "month": "ماه",
                "year": "سال"
            }
        },


        "settingsPage": {
            "tabs": {
                "profile": "پروفایل عمومی",
                "account": "حساب کاربری",
                "dangerZone": "ناحیه خطر",
            },
            "profile": {
                "title": "اطلاعات عمومی",
                "description": "این اطلاعات در پروفایل شما به صورت عمومی نمایش داده خواهد شد."
            },
            "account": {
                "changePassword": {
                    "title": "تغییر رمز عبور",
                    "description": "برای امنیت بیشتر، توصیه می‌شود رمز عبور خود را به صورت دوره‌ای تغییر دهید.",
                    "current": "رمز عبور فعلی",
                    "new": "رمز عبور جدید",
                    "confirm": "تایید رمز عبور جدید",
                },
                "preferences": {
                    "description": "زبان و ظاهر پلتفرم را مطابق سلیقه خود تغییر دهید.",
                    "title": "ترجیحات",
                    "language": "زبان برنامه",
                    "theme": "تم برنامه"
                },

                "sectionTitle": "حساب کاربری",
                "profileDescription": "اطلاعات عمومی، مهارت‌ها و بیوگرافی خود را مدیریت کنید.",
                "manageProfileButton": "مدیریت پروفایل"

            },
            "danger": {
                "title": "ناحیه خطر",
                "description": "اقدامات موجود در این بخش غیرقابل بازگشت هستند. لطفا با احتیاط کامل عمل کنید.",
                "deleteButton": "من حساب کاربری خود را برای همیشه حذف می‌کنم",
                "confirmationPrompt": "برای تایید، لطفاً ایمیل خود را",
                "confirmationPrompt2": "در کادر زیر وارد کنید.",
            },

            "description": "تجربه کاربری خود را سفارشی کنید، اعلان‌ها را مدیریت کنید و بیشتر.",
            "appearance": {
                "sectionTitle": "ظاهر برنامه"
            },
            "theme": {
                "title": "پوسته",
                "description": "بین پوسته روشن، تیره یا پیش‌فرض سیستم انتخاب کنید.",
                "customizeTitle": "شخصی‌سازی پوسته",
                "customizeDescription": "پالت رنگی خود را برای تطابق با سبک خود تنظیم کنید.",
                "customizeButton": "شخصی‌سازی"
            },
            "language": {
                "sectionTitle": "زبان و منطقه",
                "title": "زبان رابط کاربری",
                "description": "زبان مورد نظر خود را برای برنامه انتخاب کنید."
            },
            "notifications": {
                "sectionTitle": "اعلان‌ها",
                "emailTitle": "اعلان‌های ایمیلی",
                "emailDescription": "خلاصه‌ها و به‌روزرسانی‌های مهم را از طریق ایمیل دریافت کنید.",
                "inAppTitle": "اعلان‌های داخل برنامه",
                "inAppDescription": "هشدارهای لحظه‌ای را در پلتفرم همقدم دریافت کنید."
            },
        },

        "dashboard": {
            "projectSummary": {
                "title": "خلاصه پروژه‌ها",
                "noProjects": "پروژه فعالی یافت نشد."
            },
            "greetings": {
                "morning": "صبح بخیر،",
                "afternoon": "عصر بخیر،",
                "evening": "شب بخیر،"
            },
            "tagline": "به کاکپیت شخصی خود خوش آمدید. کار خود را با تمرکز شروع کنید.",
            "quickAccess": {
                "newTask": "تسک جدید",
                "newPost": "پست جدید",
                "timelines": "مشاهده تایم‌لاین"
            },
            "myDay": {
                "title": "روز من",
                "tasks": "تسک‌های پیش رو",
                "events": "رویدادهای امروز",
                "noTasks": "هیچ وظیفه‌ای برای امروز ندارید. لذت ببرید!",
                "noEvents": "رویدادی برای امروز برنامه‌ریزی نشده است."
            },
            "activityFeed": {
                "title": "فید فعالیت‌ها",
                "placeholder": "آخرین فعالیت‌های تیم در اینجا نمایش داده می‌شود.",
                "teamActivity": "فعالیت‌های تیم"

            },

            "actionItems": {
                "title": "در انتظار اقدام شما",
                "noItems": "موردی برای اقدام شما وجود ندارد. همه چیز به‌روز است!"
            },
            "myActivity": {
                "title": "فعالیت‌های اخیر من",
                "noActivity": "فعالیت اخیری برای نمایش وجود ندارد."
            },

            "notifications": {
                "title": "آخرین اعلان‌ها",
                "noNotifications": "شما اعلان خوانده نشده‌ای ندارید. همه چیز به‌روز است!"
            }
        },

        // Inside the 'fa' object:
        partnerships: {
            title: 'مشارکت‌ها',
            description: 'توافق‌نامه‌ها و سرمایه‌گذاری‌های مشترک خود را مدیریت کنید.',
            status: 'وضعیت',
            venture: 'پروژه مشترک',
            equity: 'سهم',
            viewDetails: 'مشاهده جزئیات',
            accept: 'پذیرفتن',
            reject: 'رد کردن',
            noPartnerships: 'هیچ مشارکتی یافت نشد.',
            statusValues: {
                PENDING: 'در انتظار تایید',
                ACTIVE: 'فعال',
                COMPLETED: 'تکمیل شده',
                REJECTED: 'رد شده'
            },

            "newPartnershipTitle": "ایجاد مشارکت جدید",
            "partnerNameLabel": "نام شریک (تیم یا پروژه)",
            "partnerNamePlaceholder": "مثلاً: تیم گاما",
            "proposalLabel": "متن پیشنهاد (اختیاری)",
            "proposalPlaceholder": "شرح مختصری از اهداف این مشارکت...",
            "createButton": "ایجاد مشارکت",
            "partner": "شریک",
        },

        legal_privacy: {
            title: 'سیاست حفظ حریم خصوصی',
            last_updated: 'آخرین بروزرسانی: ۲۵ آگوست ۲۰۲۵',
            introduction: 'به همقدم خوش آمدید! این سیاست حفظ حریم خصوصی توضیح می‌دهد که چگونه ما اطلاعات شما را هنگام استفاده از پلتفرم مدیریت کار مشارکتی ما ("سرویس") جمع‌آوری، استفاده و افشا می‌کنیم.',
            sections: {
                1: {
                    title: '۱. اطلاعاتی که جمع‌آوری می‌کنیم',
                    content: `ما اطلاعاتی را که شما مستقیماً به ما ارائه می‌دهید، اطلاعاتی از اشخاص ثالث و اطلاعاتی که به طور خودکار جمع‌آوری می‌کنیم را ذخیره می‌نماییم.
            <br/><br/><strong>الف. اطلاعاتی که شما ارائه می‌دهید:</strong><br/>
            - <strong>اطلاعات حساب کاربری:</strong> هنگام ثبت‌نام، نام کامل، آدرس ایمیل و رمز عبور شما را جمع‌آوری می‌کنیم.<br/>
            - <strong>اطلاعات پروفایل:</strong> شما می‌توانید اطلاعات بیشتری مانند بیوگرافی، تصویر پروفایل و لیست مهارت‌های خود را ارائه دهید.<br/>
            - <strong>محتوای تولید شده توسط کاربر:</strong> ما محتوایی را که شما در سرویس ایجاد می‌کنید، از جمله پروژه‌ها، وظایف، پست‌ها، نظرات و پیام‌ها، جمع‌آوری می‌کنیم.<br/>
            - [cite_start]<strong>اطلاعات مالی:</strong> در صورت استفاده از ویژگی‌های مالی، اطلاعاتی در مورد بودجه‌ها و هزینه‌ها جمع‌آوری می‌شود [cite: 531-532].<br/>
            - [cite_start]<strong>بازخورد و گزارش‌دهی:</strong> اطلاعاتی که از طریق گزارش کار روزانه (WorkLog) و نظرسنجی تیم (TeamPulse) ارائه می‌دهید [cite: 544-545].<br/>
            - <strong>ارتباطات:</strong> اگر مستقیماً با ما تماس بگیرید، ممکن است اطلاعات بیشتری دریافت کنیم.<br/><br/>
            <strong>ب. اطلاعات از اشخاص ثالث:</strong><br/>
            - <strong>ورود از طریق شبکه‌های اجتماعی:</strong> اگر از طریق سرویس‌های دیگر (مانند گوگل یا گیت‌هاب) وارد شوید، اطلاعاتی مانند نام و ایمیل شما را از آن سرویس دریافت می‌کنیم.<br/><br/>
            <strong>ج. اطلاعاتی که به طور خودکار جمع‌آوری می‌شود:</strong><br/>
            - <strong>اطلاعات استفاده و لاگ‌ها:</strong> ما اطلاعاتی در مورد نحوه استفاده شما از سرویس، از جمله آدرس IP، نوع مرورگر و صفحات بازدید شده را جمع‌آوری می‌کنیم.<br/>
            - <strong>کوکی‌ها:</strong> ما از کوکی‌ها برای بهبود عملکرد و تجربه شما در سرویس استفاده می‌کنیم.`
                },
                2: {
                    title: '۲. چگونه از اطلاعات شما استفاده می‌کنیم',
                    content: 'ما از اطلاعات جمع‌آوری شده برای ارائه، نگهداری و بهبود سرویس، مدیریت حساب شما، ارتباط با شما، شخصی‌سازی تجربه شما و جلوگیری از فعالیت‌های غیرقانونی استفاده می‌کنیم.'
                },
                3: {
                    title: '۳. چگونه اطلاعات شما را به اشتراک می‌گذاریم',
                    content: 'اطلاعات شما ممکن است با سایر کاربران (در فضاهای کاری مشترک)، ارائه‌دهندگان خدمات شخص ثالث (مانند میزبان‌های ابری)، در صورت الزامات قانونی یا در حین انتقال کسب‌وکار به اشتراک گذاشته شود.'
                },
                4: {
                    title: '۴. امنیت داده‌ها',
                    content: 'ما از تدابیر امنیتی معقول برای محافظت از اطلاعات شما استفاده می‌کنیم. با این حال، هیچ سیستم امنیتی نفوذناپذیر نیست.'
                },
                5: {
                    title: '۵. حقوق و انتخاب‌های شما',
                    content: 'شما ممکن است حقوقی مانند دسترسی، اصلاح یا حذف اطلاعات شخصی خود را داشته باشید. شما می‌توانید اطلاعات پروفایل خود را از بخش تنظیمات مدیریت کنید.'
                },
                6: {
                    title: '۶. تماس با ما',
                    content: 'اگر در مورد این سیاست حفظ حریم خصوصی سؤالی دارید، لطفاً با ما در [ایمیل تماس] تماس بگیرید.'
                }
            }
        },
        legal_terms: {
            title: 'شرایط استفاده از خدمات',
            last_updated: 'آخرین بروزرسانی: ۲۵ آگوست ۲۰۲۵',
            introduction: 'لطفاً این شرایط استفاده از خدمات ("شرایط") را قبل از استفاده از پلتفرم همقدم ("سرویس") به دقت بخوانید. دسترسی و استفاده شما از سرویس منوط به پذیرش و رعایت این شرایط است.',
            sections: {
                1: {
                    title: '۱. حساب‌های کاربری',
                    content: 'هنگام ایجاد حساب کاربری، شما تضمین می‌کنید که اطلاعات ارائه شده دقیق، کامل و به‌روز است. شما مسئول حفاظت از رمز عبور و تمام فعالیت‌های انجام شده تحت حساب خود هستید.'
                },
                2: {
                    title: '۲. محتوای تولید شده توسط کاربر',
                    content: 'شما مالکیت تمام محتوایی که در سرویس ایجاد می‌کنید ("محتوای کاربر") را حفظ می‌کنید. با ارائه محتوای کاربر، شما به ما یک مجوز جهانی و غیرانحصاری برای میزبانی، ذخیره و نمایش آن محتوا به منظور ارائه و بهبود سرویس اعطا می‌کنید. شما مسئول محتوای خود هستید و نباید محتوای غیرقانونی یا ناقض حقوق دیگران را ارسال کنید.'
                },
                3: {
                    title: '۳. استفاده قابل قبول',
                    content: 'شما موافقت می‌کنید که از سرویس برای نقض قوانین، نقض حقوق مالکیت معنوی دیگران، یا بارگذاری ویروس‌های نرم‌افزاری استفاده نکنید.'
                },
                4: {
                    title: '۴. مالکیت معنوی',
                    content: 'سرویس و محتوای اصلی آن (به استثنای محتوای کاربر)، ویژگی‌ها و عملکرد آن، ملک انحصاری ما و مجوزدهندگان ما باقی خواهد ماند.'
                },
                5: {
                    title: '۵. خاتمه',
                    content: 'ما ممکن است حساب شما را به هر دلیلی، از جمله نقض شرایط، فوراً و بدون اطلاع قبلی مسدود یا خاتمه دهیم.'
                },
                6: {
                    title: '۶. سلب مسئولیت و محدودیت تعهدات',
                    content: 'سرویس "همانطور که هست" و "همانطور که در دسترس است" ارائه می‌شود. ما تضمین نمی‌کنیم که سرویس بدون وقفه یا بدون خطا باشد. ما در قبال هیچ‌گونه خسارت غیرمستقیم، اتفاقی یا تبعی ناشی از استفاده شما از سرویس مسئولیتی نخواهیم داشت.'
                },
                7: {
                    title: '۷. تغییرات در شرایط',
                    content: 'ما حق داریم این شرایط را در هر زمان تغییر دهیم. در صورت ایجاد تغییرات اساسی، حداقل ۳۰ روز قبل از اعمال شرایط جدید به شما اطلاع خواهیم داد.'
                },
                8: {
                    title: '۸. تماس با ما',
                    content: 'اگر در مورد این شرایط سؤالی دارید، لطفاً با ما در [ایمیل تماس] تماس بگیرید.'
                }
            }
        },

        "time": {
            "days": "روز",
            "hours": "ساعت",
            "minutes": "دقیقه",
            "seconds": "ثانیه"
        },
        "forms": {
            "registration_title": "فرم ثبت‌نام دوره هم‌آغاز",
            "registration_desc": "برای شروع ماجراجویی خود در دوره هم‌آغاز ثبت‌نام کنید.",
            "professionals_title": "فرم درخواست متخصصین همقدم",
            "professionals_desc": "برای پیوستن به شبکه متخصصین ما، فرم زیر را تکمیل کنید.",
            "feedback_title": "فرم بازخورد",
            "feedback_desc": "نظرات شما به ما در بهبود پلتفرم همقدم کمک می‌کند.",
            "fullName": "نام و نام خانوادگی",
            "email": "ایمیل",
            "phoneNumber": "شماره تماس",
            "areaOfExpertise": "حوزه تخصص",
            "yearsOfExperience": "سال‌های تجربه",
            "portfolioLink": "لینک نمونه کار (اختیاری)",
            "feedbackType": "نوع بازخورد",
            "feedbackMessage": "پیام شما",
            "submit": "ارسال فرم",
            "submitSuccess": "فرم شما با موفقیت ارسال شد!",
            "feedbackType_bug": "گزارش خطا",
            "feedbackType_suggestion": "پیشنهاد",
            "feedbackType_general": "عمومی",
            "admin_title": "نتایج فرم‌ها",
            "admin_select": "یک فرم را برای مشاهده نتایج انتخاب کنید",
            "admin_noSubmissions": "هیچ پاسخی برای این فرم ثبت نشده است.",
            "admin_submittedBy": "ارسال توسط",
            "admin_anonymous": "ناشناس",
            "admin_date": "تاریخ ارسال",
            "back_to_course_page": "بازگشت به صفحه دوره",
            "what_is_ham_aghaz": "دوره هم‌آغاز چیست؟",
            "registration_not_started_title": "ثبت‌نام هنوز شروع نشده است",
            "registration_not_started_desc": "زمان باقی‌مانده تا شروع ثبت‌نام:",

            "password": "رمز عبور",


            "chooseInterests": "علاقه‌مندی‌هات رو انتخاب کن",
            "chooseInterests_desc": "می‌خوای بیشتر روی کدوم زمینه‌ها تمرکز کنی؟",
            "fillInfo": "اطلاعات تماس",
            "fillInfo_desc": "برای ادامه ثبت‌نام اطلاعاتت رو وارد کن. شماره تماس اختیاریه، ولی یه راه ارتباط نیاز داریم.",
            "optional": "اختیاری",
            "interest_frontend": "فرانت‌اند",
            "interest_backend": "بک‌اند",
            "interest_ml": "یادگیری ماشین",
            "interest_infra": "زیرساخت"
        },
        "ham_aghaz": {
            "title": "هم‌آغاز: دروازه ورود به هم‌قدم",
            "subtitle": "این برنامه، دوره فصلی فعلی و اولین قدم برای ورود به اکوسیستم <a href='/ham-qadam' class='text-primary'>هم‌قدم</a> است. در اینجا، شما از طریق دوره‌های عملی و ماژولار که توسط متخصصان در صنعت هدایت می‌شود، مهارت‌های ضروری برای پروژه‌های دنیای واقعی را کسب خواهید کرد.",
            "cta_register": "ثبت‌نام در دوره‌ها",
            "cta_professionals": "همکاری به عنوان متخصص",
            "learning_paths": {
                "title": "دوره‌های این فصل",
                "items": {
                    "ai": {
                        "title": "مقدمه‌ای بر یادگیری ماشین",
                        "icon": "BrainCircuit",
                        "description": "مدرسین: مهرشاد اسدی، امید امینی",
                        "courses": {
                            "0": { "title": "یادگیری نظارت‌شده (Supervised) با Scikit-Learn", "details": "طبقه‌بندی، رگرسیون، تنظیم دقیق، پیش‌پردازش و پایپ‌لاین‌ها." },
                            "1": { "title": "یادگیری بدون نظارت (Unsupervised)", "details": "خوشه‌بندی داده‌ها (از K-Means تا الگوریتم‌های پیشرفته)، کاهش ابعاد (از PCA تا t-SNE)." },
                            "2": { "title": "یادگیری نیمه‌نظارتی (Semi-Supervised)", "details": "متد Wrapper، پیش‌پردازش بدون نظارت و متدهای مبتنی بر خوشه‌بندی." },
                            "3": { "title": "یادگیری عمیق (Deep Learning) با تمرکز بر شبکه‌های عصبی", "details": "مبانی شبکه‌های عصبی مصنوعی، معماری‌های کلیدی (MLP, CNN, RNN) و بهینه‌سازی." },
                            "4": { "title": "یادگیری تقویتی (Reinforcement Learning) با Gymnasium", "details": "یادگیری مبتنی بر مدل، بدون مدل و استراتژی‌های پیشرفته در RL بدون مدل." },
                            "5": { "title": "یادگیری ماشین در دنیای واقعی", "details": "کاربردها در بانکداری (تشخیص تقلب)، پزشکی (تشخیص بیماری) و کسب‌وکار (سیستم‌های پیشنهادگر)." }
                        }
                    },
                    "devops": {
                        "title": "مفاهیم سیستم‌عامل و ورود به دنیای لینوکس (LPIC-1)",
                        "icon": "Container",
                        "description": "مدرسین: امیرمحمد شاهمرادی، عرفان صفری",
                        "courses": {
                            "0": { "title": "مفاهیم اصلی سیستم‌عامل", "details": "درک اصول بنیادینی که تمام محاسبات مدرن را قدرت می‌بخشد." },
                            "1": { "title": "مهارت‌های عملی لینوکس", "details": "ورود عمیق به محیط لینوکس، پوشش کامل سرفصل‌های LPIC-1 و فراتر از آن." }
                        }
                    },
                    "web": {
                        "title": "توسعه وب (Full-Stack)",
                        "icon": "Globe",
                        "description": "مدرس: مهدی قربانی",
                        "courses": {
                            "0": { "title": "آشنایی با ابزارهای توسعه وب (DevTools)", "details": "تسلط بر ابزارهای مرورگر برای توسعه و دیباگ کارآمد." },
                            "1": { "title": "درک فریم‌ورک‌های مدرن وب", "details": "بررسی معماری و مزایای فریم‌ورک‌های مدرن فرانت‌اند و بک‌اند." },
                            "2": { "title": "طراحی و پیاده‌سازی API", "details": "یادگیری طراحی، ساخت و استفاده از API‌های RESTful و GraphQL." },
                            "3": { "title": "کار با دیتابیس‌ها و مدل‌سازی داده", "details": "مهارت‌های عملی برای طراحی دیتابیس، کوئری‌نویسی و استفاده از ORM." }
                        }
                    },
                    "software_engineering": {
                        "title": "مهندسی نرم‌افزار و سیستم",
                        "icon": "Server",
                        "description": "مدرس: مهدیار امیدمقدمی",
                        "courses": {
                            "0": { "title": "اصول طراحی سیستم‌های مقیاس‌پذیر", "details": "یادگیری مفاهیم اصلی پشت طراحی سیستم‌های نرم‌افزاری قوی و مقیاس‌پذیر." }
                        }
                    },
                    "data": {
                        "title": "مهندسی و تحلیل داده",
                        "icon": "Database",
                        "description": "مدرس: امیر فکاری | جزئیات دوره به‌زودی اعلام می‌شود...",
                        "courses": {}
                    },
                    "product": {
                        "title": "مدیریت محصول",
                        "icon": "SquareKanban",
                        "description": "مدرس: حسین نادری | جزئیات دوره به‌زودی اعلام می‌شود...",
                        "courses": {}
                    },
                    "iot": {
                        "title": "رباتیک و اینترنت اشیا (IoT)",
                        "icon": "Bot",
                        "description": "مدرس: پارسا مترجم‌زاده | جزئیات دوره به‌زودی اعلام می‌شود...",
                        "courses": {}
                    }
                }
            },
            "instructors": {
                "title": "مدرسین و منتورها",
                "profiles": {
                    "0": { "name": "مهرشاد اسدی", "imageUrl": "https://ui-avatars.com/api/?name=mehrshad&background=8b5cf6&color=fff&bold=true" },
                    "1": { "name": "امید امینی", "imageUrl": "https://ui-avatars.com/api/?name=omid&background=8b5cf6&color=fff&bold=true" },
                    "2": { "name": "امیرمحمد شاهمرادی", "imageUrl": "https://ui-avatars.com/api/?name=amirmohammad&background=8b5cf6&color=fff&bold=true" },
                    "3": { "name": "عرفان صفری", "imageUrl": "https://ui-avatars.com/api/?name=erfan&background=8b5cf6&color=fff&bold=true" },
                    "4": { "name": "مهدی قربانی", "imageUrl": "https://ui-avatars.com/api/?name=mahdi&background=8b5cf6&color=fff&bold=true" },
                    "5": { "name": "مهدیار امیدمقدمی", "imageUrl": "https://ui-avatars.com/api/?name=mahdiyar&background=8b5cf6&color=fff&bold=true" },
                    "6": { "name": "امیر فکاری", "imageUrl": "https://ui-avatars.com/api/?name=amir+fakari&background=8b5cf6&color=fff&bold=true" },
                    "7": { "name": "حسین نادری", "imageUrl": "https://ui-avatars.com/api/?name=hossein&background=8b5cf6&color=fff&bold=true" },
                    "8": { "name": "پارسا مترجم‌زاده", "imageUrl": "https://ui-avatars.com/api/?name=parsa&background=8b5cf6&color=fff&bold=true" }
                }
            },
            "faq": {
                "title": "سوالات متداول",
                "items": {
                    "0": { "q": "جلسات چگونه برگزار می‌شوند؟", "a": "دوره‌ها به صورت مجازی و آنلاین (عمدتاً در Google Meet) برگزار شده و ممکن است ضبط شوند. در صورت امکان، جلسات و دیدارهای حضوری نیز ترتیب خواهیم داد." },
                    "1": { "q": "هر ماژول دوره چقدر طول می‌کشد؟", "a": "مدت زمان هر ماژول متفاوت است. بسته به موضوع، یک جلسه می‌تواند از ۴۵ دقیقه تا ۳ ساعت طول بکشد." },
                    "2": { "q": "آیا مدرکی ارائه می‌شود؟", "a": "ما مدرک رسمی ارائه نمی‌دهیم. هدف اصلی کسب مهارت‌های عملی و ساخت یک رزومه واقعی است. ممکن است گواهی شرکت در دوره به صورت نمادین به شرکت‌کنندگان فعال اهدا شود." },
                    "3": { "q": "آیا پس از این برنامه می‌توانم به تیم‌های پروژه هم‌قدم بپیوندم؟", "a": "بله! برنامه هم‌آغاز مسیر اصلی برای پیوستن به تیم‌های مختلف پروژه در پلتفرم <a href='/ham-qadam' class='text-primary'>هم‌قدم</a> است. از افراد فعال و ماهر برای همکاری در پروژه‌های واقعی دعوت خواهد شد." },
                    "4": { "q": "پشتیبانی چگونه ارائه می‌شود؟", "a": "پشتیبانی از طریق ارتباط مستقیم با مدرسین و منتورها و همچنین از طریق امکانات کامیونیتی در پلتفرم اصلی <a href='/ham-qadam' class='text-primary'>هم‌قدم</a> ارائه خواهد شد." }
                }
            }
        },
        "ham_qadam": {
            "title": "هم‌قدم: بستری برای رشد و همکاری",
            "subtitle": "مسیرت رو تنها پیش نرو،\nهمقدم در کشف، ساخت و حرکت در مسیر تخصصی.",
            "vision": {
                "title": "هم‌قدم چیست؟",
                "description": "ما در هم‌قدم با طراحی و پیشبرد مسیرهای یادگیری در حوزه‌هایی چون Front-end، Back-end، DevOps، Machine Learning و Robotics به رشد تدریجی و کاربردی همدیگه کمک می‌کنیم. اینجا یک اکوسیستم آنلاین است که افراد را برای کار روی پروژه‌های واقعی و معنادار گرد هم می‌آورد، زیرا باور داریم بهترین راه یادگیری، ساختن است."
            },
            "programs": {
                "title": "برنامه‌های ما",
                "items": {
                    "0": {
                        "icon": "🔹",
                        "title": "دوره‌های فصلی (حضوری و آنلاین)",
                        "description": "هر فصل، دوره‌هایی با ساختار ماژولار و موضوعات مفهومی برگزار می‌کنیم که مسیرهای تخصصی و مهارتی را شکل می‌دهند."
                    },
                    "1": {
                        "icon": "🔹",
                        "title": "پروژه‌های واقعی با استک‌های متنوع",
                        "description": "پروژه‌هایی با تکنولوژی‌ها و ایده‌های مختلف تعریف می‌کنیم تا شرکت‌کنندگان تجربه عملی و تیمی کسب کنند."
                    },
                    "2": {
                        "icon": "🔹",
                        "title": "زیرساخت و ابزار برای تیم‌ها",
                        "description": "امکان مدیریت پروژه، تیم‌سازی و پیگیری مسیر شخصی از طریق ابزارها و اپلیکیشن اختصاصی هم‌قدم فراهم است."
                    }
                }
            },
            "cta": {
                "title": "آماده پیوستن به ما هستی؟",
                "description": "بهترین نقطه شروع برای ماجراجویی تو در هم‌قدم، شرکت در برنامه فصلی فعلی ما یعنی «هم‌آغاز» است.",
                "button": "مشاهده برنامه فعلی"
            }
        },
        "landing_page": {
            "headline": "پلتفرم یکپارچه مدیریت و توسعه پروژه",
            "description": "از ایده‌پردازی تا اجرا، تیم خود را هماهنگ نگه دارید و پروژه‌های خود را به بهترین شکل به سرانجام برسانید.",
            "cta_start": "رایگان شروع کنید",
            "cta_features": "مشاهده امکانات",

            "features_title": "امکاناتی که شما را در مسیر نگه می‌دارند",

            "feature1_title": "امنیت داده‌ها",
            "feature1_desc": "ما با استفاده از جدیدترین پروتکل‌ها، امنیت اطلاعات شما و تیمتان را تضمین می‌کنیم.",

            "feature2_title": "مدیریت گانت چارت",
            "feature2_desc": "برنامه‌ریزی بصری و زمان‌بندی دقیق با ابزارهای قدرتمند گانت چارت.",

            "feature3_title": "ارتباطات بی‌درنگ",
            "feature3_desc": "سیستم چت داخلی با قابلیت اشتراک‌گذاری فایل و مدیریت اعلان‌ها.",

            "feature4_title": "داشبورد شخصی‌سازی شده",
            "feature4_desc": "نمایی کلی و سریع از وضعیت پروژه‌ها، وظایف و تیم شما.",

            "how_it_works_title": "داستان یکپارچگی پروژه",
            "how_it_works_description": "ما مسیر کار شما را از آشفتگی ایده تا تحقق نهایی، در یک فضا ساده و شفاف کرده‌ایم.",

            "final_cta_title": "آینده پروژه‌های خود را هم‌اکنون بسازید",
            "final_cta_description": "به هزاران تیمی بپیوندید که مسیر موفقیت را با Ham-Qadam ساده کرده‌اند.",

            "pre_launch_title": "پلتفرم به زودی راه‌اندازی می‌شود!",
            "auth_disabled_note": "پلتفرم در حال حاضر در مراحل پایانی توسعه قرار دارد. قابلیت ورود و ثبت‌نام همزمان با عرضه عمومی فعال خواهد شد."
        },




        "common": {
            "close": "بستن",
            "from": "از طرف",
            "back": "بازگشت",
            "continue": "ادامه",
        },

        "userMenu": {
            "openMenu": "باز کردن منوی کاربری",
            "userAvatarAlt": "آواتار کاربر",
            "profile": "پروفایل شما",
            "settings": "تنظیمات حساب"
        },
        "projects": {
            "newProjectTitle": "ایجاد پروژه جدید",
            "projectNameLabel": "نام پروژه",
            "projectNamePlaceholder": "مثلاً: پروژه آلفا",
            "descriptionLabel": "توضیحات (اختیاری)",
            "descriptionPlaceholder": "توضیح مختصری درباره اهداف این پروژه...",
            "selectProject": "ورود به پروژه",
            "newProject": "پروژه جدید"
        },
        "teams": {
            "newTeamTitle": "ایجاد تیم جدید",
            "teamNameLabel": "نام تیم",
            "teamNamePlaceholder": "مثلاً: تیم طراحی",
            "descriptionLabel": "توضیحات (اختیاری)",
            "descriptionPlaceholder": "هدف اصلی این تیم چیست؟",
            "inviteLabel": "دعوت اعضای اولیه",
            "newTeam": "تیم جدید"
        },
        "financials": {
            "newExpenseTitle": "ثبت هزینه جدید",
            "newExpense": "هزینه جدید",
            "descriptionLabel": "شرح هزینه",
            "descriptionPlaceholder": "مثلاً: هزینه خرید لایسنس...",
            "amountLabel": "مبلغ (تومان)",
            "amountPlaceholder": "مثلاً: 1,200,000",
            "status": {
                "pending": "در انتظار",
                "approved": "تایید شده",
                "rejected": "رد شده"
            },
            "totalBudget": "بودجه کل",
            "totalSpent": "هزینه‌کرد",
            "remaining": "باقیمانده",
            "table": {
                "description": "شرح",
                "amount": "مبلغ",
                "status": "وضعیت",
                "actions": "اقدامات"
            }
        },
        "feed": {
            "joinedTeam": "به تیم «{teamName}» پیوست.",
            "welcomeMessage": "بهشون خوش‌آمد بگید!",
            "newPostBy": "پست جدیدی توسط {authorName} منتشر شد.",
            "gaveKudos": "{giverName} از {receiverName} قدردانی کرد!",
            "taskCompletedBy": "{assigneeName} تسک زیر را تکمیل کرد:"
        },
        "leaderboard": {
            "description": "جایگاه خود و هم‌تیمی‌هایتان را در رقابت سالم مشاهده کنید.",
            "badges": {
                "pioneer": "پیشگام",
                "contributor": "مشارکت‌کننده برتر",
                "bugSlayer": "اشکال‌زدا"
            }
        },

        "content": {
            "newPost": "پست جدید",
            "draft": "پیش‌نویس",
            "published": "منتشر شده",
            "statusLabel": "وضعیت",
            "titlePlaceholder": "عنوان پست...",
            "saveChanges": "ذخیره تغییرات",
            "createPost": "ایجاد پست",
            "publishStatus": "وضعیت انتشار",
            "featuredImage": "تصویر شاخص",
            "postTheme": "تم پست",
            "table": {
                "title": "عنوان",
                "author": "نویسنده",
                "status": "وضعیت",
                "actions": "اقدامات"
            }
        },
        "docsPage": {
            "addNewSection": "افزودن بخش جدید"
        },


        "focus": {
            "title": "هاب تمرکز",
            "subtitle": "یک ابزار مدیریتی را برای شروع کار عمیق انتخاب کنید.",
            "focusedOn": "در حال تمرکز بر",
            "changeFocus": "تغییر حالت تمرکز",
            "modules": {
                "analysis": {
                    "title": "تحلیل و گزارش‌ها",
                    "description": "عملکرد تیم و پیشرفت پروژه را با نمودارهای پویا بررسی کنید."
                },
                "financials": {
                    "title": "مدیریت مالی",
                    "description": "بودجه‌ها را تعریف کرده، هزینه‌ها را ثبت و جریان مالی را مدیریت کنید."
                },
                "content": {
                    "title": "مدیریت محتوا",
                    "description": "پست‌های بلاگ، اسناد و مقالات دانش‌بنیان را ایجاد و ویرایش کنید."
                },
                "teams": {
                    "title": "مدیریت اعضا",
                    "description": "تیم‌های جدید بسازید، اعضا را دعوت کرده و عملکرد کلی آن‌ها را مشاهده کنید."
                },
                "partnerships": {
                    "title": "مدیریت مشارکت‌ها",
                    "description": "قراردادهای رسمی و همکاری‌های تجاری را پیشنهاد داده و مدیریت کنید."
                },
                "customers": {
                    "title": "مدیریت مشتریان",
                    "description": "درباره مشتریان خود بینش پیدا کنید و برنامه‌های خود را مدیریت کنید."
                },
                "infrastructure": {
                    "title": "مدیریت زیرساخت",
                    "description": "زیرساخت، دامنه‌ها و منابع را مشاهده و مدیریت کنید."
                },
                "staffs": {
                    "title": "مدیریت اعضا",
                    "description": "دسترسی‌ها، مجوزها و کارکنان را مدیریت کنید."
                },
                "planning": {
                    "title": "برنامه‌ریزی",
                    "description": "تسک‌ها، جریان کار، دغدغه‌ها،‌ دست آوردها، فازها و اسپرینت‌ها رو مدیریت کنید."
                },
                "product": {
                    "title": "مدیریت محصول",
                    "description": "سناریوها، فیچرها، قابلیت های محصول خود را تحلیل و طراحی کنید."
                },
            }
        },




        "courses": {
            name: "دوره‌ها",
            "title": "دوره‌ها و رویدادها",
            "subtitle": "دوره‌های آموزشی و رویدادهای همقدم را مرور کنید. برای شرکت، روی دوره کلیک کنید.",
            "register": "شرکت میکنم",
            "deregister": "خروج از دوره",
            "participants": "شرکت‌کنندگان: {count}",
            "viewDetails": "مشاهده جزئیات",
            "byInstructors": "مدرس: {instructors}",
            "coursePaths": {
                "title": "مسیرهای تخصصی",
                "all": "همه مسیرها",
                "frontend": "فرانت‌اند",
                "backend": "بک‌اند",
                "ml": "یادگیری ماشین",
                "infra": "زیرساخت"
            },
            "card": {
                "details": "جزئیات برگزاری",
                "introText": "متن معرفی",
                "instructorLabel": "مدرس",
                "dateLabel": "تاریخ",
                "locationLabel": "محل برگزاری",
                "filesLabel": "فایل‌ها و پیوست‌ها",
                "participants": "شرکت کنندگان"
            },
            "registerForm": {
                "title": "ثبت‌نام در دوره",
                "subtitle": "برای شرکت در این دوره، اطلاعات خود را ثبت کنید.",
                "submitSuccess": "شما با موفقیت در دوره ثبت‌نام کردید!",
                "alreadyRegistered": "شما قبلاً در این دوره ثبت‌نام کرده‌اید."
            },
            "courseForm": {
                "title": "فرم ثبت دوره جدید",
                "subtitle": "برای ثبت یک دوره جدید، اطلاعات زیر را وارد کنید.",
                "courseName": "عنوان دوره",
                "courseNamePlaceholder": "مثال: مقدمه‌ای بر Next.js",
                "coursePath": "مسیر دوره",
                "courseDate": "تاریخ و زمان برگزاری",
                "courseDatePlaceholder": "مثال: پنجشنبه، ۲۵ شهریور ۱۴۰۴، ساعت ۱۸:۰۰",
                "courseLocation": "محل برگزاری",
                "courseLocationPlaceholder": "مثال: آنلاین (گوگل میت)",
                "introText": "متن معرفی دوره",
                "introVideo": "ویدئو یا پوستر معرفی",
                "submit": "افزودن جلسه"
            }
        },



        "roadmaps_page_title": "نقشه‌های راه",
        "roadmaps_page_name": "نقشه",
        "roadmaps_page_description": "راهنماهای تصویری و مسیرهای یادگیری برای توسعه‌دهندگان.",
        "roadmap_frontend": "فرانت‌اند",
        "roadmap_backend": "بک‌اند",
        "roadmap_devops": "دواپس",
        "roadmap_full_stack": "فول استک",
        "roadmap_software_architect": "معمار نرم‌افزار",
        "roadmap_cyber_security": "امنیت سایبری",
        "roadmap_ai_agents": "مهندس عامل هوشمند",
        "roadmap_machine_learning": "یادگیری ماشین",
        "roadmap_javascript": "جاوااسکریپت",
        "roadmap_python": "پایتون",
        "roadmap_go": "گو",
        "roadmap_java": "جاوا",
        "roadmap_rust": "راست",
        "roadmap_react": "ری‌اکت",
        "roadmap_nodejs": "نود.جی‌اس",
        "roadmap_vue": "ویو",
        "roadmap_angular": "انگولار",
        "roadmap_spring_boot": "اسپرینگ بوت",
        "roadmap_game_developer": "توسعه‌دهنده بازی",
        "roadmap_blockchain": "بلاکچین",







        "onboarding": {
            "hubReservedNotification": "نام مرکز شما رزرو شد! پس از یک بررسی کوتاه، برای عموم قابل دسترس خواهد بود.",
            "step1": {
                // "title": "آغاز ماجراجویی",
                "subtitle": "چند قدم تا شروع یک مسیر تازه برای خلق کردن و رشد.",
                // "cta": "آغاز",


                "title": "سفر خود را آغاز کنید",
                "cta": "شروع ماجراجویی"
            },
            "step2": {
                // "title": "نقش شما چیست؟",
                "title": "شما در این سفر چه نقشی دارید؟"

            },
            "identities": {
                "builder": {
                    "title": "سازنده",
                    "desc": "خلق ایده‌ها و جان بخشیدن به آنها."
                },
                "solver": {
                    "title": "حلّالِ مسئله",
                    "desc": "لذت بردن از حل چالش‌های پیچیده."
                },
                "explorer": {
                    "title": "کاوشگر",
                    "desc": "یادگیری مداوم و کشف دنیاهای نو."
                },
                "designer": {
                    "title": "طراح",
                    "desc": "خلق تجربه‌های زیبا و کاربردی."
                },
                "writer": {
                    "title": "نویسنده",
                    "desc": "تنیدن کلمات برای روایت داستان‌ها."
                },

            },
            "step3": {
                // "title": "مسیر خود را انتخاب کنید"
                "title": "کدام مسیر را برای پیشرفت انتخاب می‌کنید؟"
            },
            "paths": {
                "github": {
                    "title": "مسیر گیت‌هاب",
                    "desc": "داستان پیشرفت در دنیای کدنویسی."
                },
                "chess": {
                    "title": "مسیر شطرنج",
                    "desc": "تحلیل رشد و استراتژی در صفحه نبرد."
                },
                "duolingo": {
                    "title": "مسیر دولینگو",
                    "desc": "نمایش بصری سفر یادگیری زبان."
                },
                "product": {
                    "title": "مسیر خلق محصول",
                    // "desc": "از ایده تا واقعیت. یاد بگیرید چطور یک محصول دیجیتال را از صفر بسازید و به دنیا عرضه کنید."
                    "desc": "ساختن یک محصول از ایده تا عرضه نهایی."
                },
                "data": {
                    "title": "مسیر تحلیل داده",
                    // "desc": "قدرت پنهان در داده‌ها را کشف کنید. یاد بگیرید چطور الگوها را پیدا کرده و داستان‌ها را از دل اعداد بیرون بکشید."
                    "desc": "کشف بینش‌ها و داستان‌های نهفته در داده‌ها."
                },
                "growth": {
                    "title": "مسیر رشد فردی",
                    // "desc": "عادت‌های جدید بسازید، مهارت‌های تازه بیاموزید و بهترین نسخه خود را خلق کنید."
                    "desc": "تمرکز بر یادگیری یک مهارت یا عادت جدید."
                },

                "book": {
                    "title": "مسیر نوشتن کتاب",
                    "desc": "سفر نوشتن، از اولین کلمه تا انتشار."
                },
            },
            "step4": {
                "title": "نام مرکز پیشرفت شما",
                // "subtitle": "این نام، آدرس منحصر به فرد شما خواهد بود. یک نام کوتاه و به یاد ماندنی انتخاب کنید.",
                "subtitle": "یک نام منحصر به فرد و به‌یادماندنی برای خانه سفر خود انتخاب کنید.",

                "cta": "رزرو و ادامه",
                "explanation": "این نام یک صفحه وب عمومی برای سفر شما ایجاد می‌کند، مانند یک وب‌سایت کوچک. برای مثال: safar.cityscape.ir"

            },
            "step5": {
                "title": "آخرین قدم",
                "subtitle": "برای تکمیل ثبت نام، اطلاعات خود را وارد کنید.",
                "cta": "آغاز مأموریت"
            },

            "handleAvailable": "این نام در دسترس است!",
        },


        "pwa": {
            "install_title": "اپلیکیشن همقدم رو نصب کن",
            "install_description": "برای تجربه بهتر و دسترسی سریع‌تر، اپلیکیشن ما رو به صفحه اصلی اضافه کن.",
            "install_button": "نصب",
            "dismiss_button": "بستن"
        },

    },
    en: {
        dir: 'ltr',
        // General UI
        appName: 'Ham-Qadam',
        "appDescription": "Ham-Qadam is an online ecosystem that brings people together to work on real and meaningful projects.",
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
        "theme": {
            "customizeTitle": "Customize Theme",
            "customizeDescription": "Select a theme that suits your style. Changes are previewed live.",
            "searchPlaceholder": "Search for a theme...",
            "lightMode": "Light Mode",
            "darkMode": "Dark Mode",
            "customize": "Customize",

            noResultsFound: "No results found",
        },
        "themes": {
            "light": { "name": "Light", "description": "A clean and airy theme, perfect for daytime use and readability." },
            "dark": { "name": "Dark", "description": "An elegant, eye-friendly theme for low-light environments." },
            "monochrome": { "name": "Monochrome", "description": "A classic black and white theme for a sharp, minimalist look." },
            "corporate": { "name": "Corporate", "description": "A professional and clean theme with a focus on blue tones." },
            "slate": { "name": "Slate", "description": "A modern and cool gray theme, professional yet stylish." },
            "cyberpunk": { "name": "Cyberpunk", "description": "High-tech and low-life. Neon on a dark, gritty background." },
            "solarized": { "name": "Solarized", "description": "A balanced theme with low contrast, designed for programming." },
            "retroWave": { "name": "Retro Wave", "description": "An 80s inspired theme with vibrant pinks and cyans." },
            "cottonCandy": { "name": "Cotton Candy", "description": "A soft and sweet theme with pastel pinks and blues." },
            "nebula": { "name": "Nebula", "description": "Deep space colors with vibrant, gaseous pinks and blues." },
            "radioactive": { "name": "Radioactive", "description": "A grimy, dark theme with glowing greens and hazard yellows." },
            "candy": { "name": "Candy", "description": "A playful and sweet theme with bubblegum blues and pastel pinks." },
            "vinyl": { "name": "Vintage Vinyl", "description": "A retro theme with warm grays, teal, and orange." },
            "forest": { "name": "Forest Whisper", "description": "Deep greens and earthy tones, inspired by a quiet forest." },
            "oceanic": { "name": "Oceanic Depth", "description": "Cool blues and sandy whites, capturing the feel of the ocean." },
            "desert": { "name": "Desert Dunes", "description": "Warm, sandy tones with a cool oasis blue accent." },
            "lavender": { "name": "Lavender Field", "description": "Soft purples and sage greens for a calm, aromatic feel." },
            "autumn": { "name": "Autumn Grove", "description": "Warm oranges, deep browns, and creamy beiges of autumn." },
            "winter": { "name": "Winter Frost", "description": "Icy blues and cool grays evoke a crisp winter morning." },
            "volcano": { "name": "Volcanic Ash", "description": "Dark, ashen tones with a fiery lava orange accent." },
            "roseGold": { "name": "Rose Gold", "description": "An elegant and modern theme with a metallic pink hue." },
            "deepSea": { "name": "Deep Sea", "description": "Midnight blues with bioluminescent teals and purples." },
            "sunset": { "name": "Sunset Glow", "description": "Vibrant pinks, oranges, and deep magentas of a sunset." },
            "matcha": { "name": "Matcha Green", "description": "A calming theme with the soft green tones of matcha tea." },
            "ghost": { "name": "Ghostly", "description": "An ethereal theme with pale, translucent colors." },
            "coffee": { "name": "Coffee House", "description": "Warm, rich browns and creamy tones of a cozy cafe." },
            "strawberry": { "name": "Strawberry Cream", "description": "A sweet and light theme with strawberry pinks." },
            "spooky": { "name": "Spooky", "description": "A Halloween theme with pumpkin orange and deep purples." },
            "festive": { "name": "Festive", "description": "A Christmas theme with Santa red, pine green, and gold." },
            "clay": { "name": "Clay Pottery", "description": "Earthy terracotta tones with a glazed blue accent." },
            "jungle": { "name": "Verdant Jungle", "description": "Deep jungle greens with exotic, colorful flower accents." },
            "arcticNight": { "name": "Arctic Night", "description": "Polar night blues with glowing aurora violets and cyans." },
            "sakura": { "name": "Sakura Blossom", "description": "A light and delicate theme inspired by cherry blossoms." },
            "honeycomb": { "name": "Honeycomb", "description": "A dark theme with golden honey and amber accents." },
            "redwood": { "name": "Redwood Forest", "description": "Deep reddish-browns and mossy greens of a giant forest." },
            "blueberry": { "name": "Blueberry Pie", "description": "A comforting theme with deep blues and creamy crust tones." },
            "mintChoco": { "name": "Mint Chocolate", "description": "Dark chocolate browns with a refreshing mint green accent." },
            "peachy": { "name": "Peachy Keen", "description": "A soft and warm theme with the colors of a ripe peach." },
            "lilac": { "name": "Lilac Dreams", "description": "A dark theme with soft, dreamy lilac and deep purples." },
            "emerald": { "name": "Emerald City", "description": "A rich and vibrant theme with emerald greens and gold." },
            "nautical": { "name": "Nautical", "description": "A crisp theme with navy blue, white, and signal red." },
            "tropical": { "name": "Tropical Paradise", "description": "Sandy beiges, deep teal water, and hibiscus pink." },
            "concrete": { "name": "Concrete Jungle", "description": "A dark, urban theme with concrete grays and caution yellow." },
            "graphite": { "name": "Graphite", "description": "A cool, monochromatic dark theme with shades of gray." },
            "marble": { "name": "Marble Statue", "description": "A clean, elegant theme with off-whites and cool gray veins." },
            "sepia": { "name": "Sepia Tone", "description": "A vintage theme with faded paper and dark brown ink." },
            "retro": { "name": "Retro '70s", "description": "A groovy theme with avocado green, harvest gold, and orange." },
            "pastel": { "name": "Pastel", "description": "A soft, light theme with baby blues, pinks, and yellows." },
            "artDeco": { "name": "Art Deco", "description": "An elegant theme with geometric gold and midnight blue." },
            "impressionism": { "name": "Impressionism", "description": "A soft, hazy theme with the colors of a Monet painting." },
            "psychedelic": { "name": "Psychedelic '60s", "description": "A groovy, vibrant theme with electric pinks and oranges." },
            "brutalism": { "name": "Brutalism", "description": "A stark, functional theme with raw concrete and sharp edges." },
            "popArt": { "name": "Pop Art", "description": "A bold, high-contrast theme inspired by Andy Warhol." },
            "minimalistZen": { "name": "Minimalist Zen", "description": "A calm, simple theme with sand, stone, and bamboo tones." },
            "islamicGoldenAge": { "name": "Islamic Golden Age", "description": "Desert sands with lapis lazuli, turquoise, and gold calligraphy." },
            "crusades": { "name": "The Crusades", "description": "Worn parchment, chainmail steel, and Templar cross red." },
            "greekMythology": { "name": "Greek Mythology", "description": "Aegean sky, marble temples, and Olympic gold." },
            "ancientEgypt": { "name": "Ancient Egypt", "description": "Giza sand, Nile river blue, and Pharaoh's gold." },
            "vikingAge": { "name": "Viking Age", "description": "Fjord water gray, longship wood, and blood eagle red." },
            "feudalJapan": { "name": "Feudal Japan", "description": "Rice paper, sumi ink black, and torii gate red." },
            "romanEmpire": { "name": "Roman Empire", "description": "Travertine stone, imperial red, and Tyrian purple." },
            "manuscript": { "name": "Old Manuscript", "description": "Aged parchment, faded ink, and a wax seal red." },
            "steampunk": { "name": "Steampunk", "description": "Dark wood, aged paper, and polished brass." },
            "vampire": { "name": "Vampire", "description": "Gothic blacks and moonlight silver, with a blood red accent." },
            "sherlockHolmes": { "name": "Sherlock Holmes", "description": "Mahogany wood, gaslight yellow, and emerald green." },
            "cosmicHorror": { "name": "Cosmic Horror", "description": "Unknowable voids, sickly greens, and maddening purples." },
            "postApocalyptic": { "name": "Post-Apocalyptic", "description": "Rusted metal, bleached bone, and military olive drab." },
            "fairyTale": { "name": "Fairy Tale", "description": "A whimsical theme with sun-dappled leaves and pixie dust pink." },
            "steampunkInventor": { "name": "Steampunk Inventor", "description": "Oiled mahogany, blueprint paper, and polished copper." },
            "pirateCove": { "name": "Pirate's Cove", "description": "Stormy seas, treasure maps, and gold doubloons." },
            "wildWest": { "name": "Wild West", "description": "Aged pinewood, worn denim, and red clay dust." },
            "atlantis": { "name": "Atlantis", "description": "Deep sea water, bioluminescent light, and orichalcum gold." },
            "kingArthur": { "name": "King Arthur's Court", "description": "Camelot stone, royal blue, and dragon red." },
            "peakyBlinders": { "name": "Peaky Blinders", "description": "Grimy industrial tones with whiskey gold and steel gray." },
            "jediOrder": { "name": "Jedi Order", "description": "Temple stone, brown robes, and blue/green lightsabers." },
            "sithEmpire": { "name": "Sith Empire", "description": "Obsidian black, imperial gray, and a red lightsaber accent." },
            "interstellar": { "name": "Interstellar", "description": "Deep space black with HUD white and wormhole gold." },
            "bladeRunner": { "name": "Blade Runner 2049", "description": "A dystopian night with hologram orange and Joi's cyan." },
            "duneArrakis": { "name": "Dune: Arrakis", "description": "Desert rock, bright sand, and the blue eyes of Spice." },
            "noir": { "name": "Noir", "description": "A high-contrast black and white theme with a splash of red." },
            "filmNoir": { "name": "Film Noir", "description": "Rainy nights, cigarette smoke, and a trench coat beige." },
            "madMax": { "name": "Mad Max", "description": "A desert sandstorm with rusted metal and war boy fire." },
            "greatGatsby": { "name": "The Great Gatsby", "description": "Roaring '20s nights with champagne gold and art deco white." },
            "matrix": { "name": "The Matrix", "description": "Pitch black with cascading, bright green code." },
            "eightBit": { "name": "8-Bit Arcade", "description": "Dark arcade colors with magenta, cyan, and yellow." },
            "gtaViceCity": { "name": "GTA: Vice City", "description": "An '80s night sky with neon pink and electric blue." },
            "redDead": { "name": "Red Dead", "description": "A dusty saloon with worn leather and gunmetal blue." },
            "witcher3": { "name": "The Witcher 3", "description": "Fortress stone with Igni fire and Aard magic signs." },
            "eldenRing": { "name": "Elden Ring", "description": "Crumbling ruins with the golden glow of the Erdtree." },
            "zeldaHyrule": { "name": "Zelda: Hyrule", "description": "Hyrule fields, the Master Sword's blue, and Triforce gold." },
            "gtaSanAndreas": { "name": "GTA: San Andreas", "description": "Grove Street green, Ballas purple, and a '90s vibe." },
            "juventus": { "name": "Juventus FC", "description": "The classic black and white stripes of the Bianconeri." },
            "barcelona": { "name": "FC Barcelona", "description": "The iconic deep blue and garnet of the Blaugrana." },
            "realMadrid": { "name": "Real Madrid CF", "description": "The pristine white of Los Blancos with gold and purple." },
            "liverpoolFc": { "name": "Liverpool FC", "description": "The passionate red of Anfield with white and green accents." },
            "manCity": { "name": "Manchester City FC", "description": "The sky blue of the Etihad with dark blue and maroon." },
            "breakingBad": { "name": "Breaking Bad", "description": "Desert tones, RV green, and the iconic 'Blue Sky' meth." },
            "rapture": { "name": "Rapture", "description": "A decaying Art Deco city under the sea. Tarnished brass and neon." },
            "mobyDick": { "name": "Moby Dick", "description": "A stormy sea, aged ivory, and the elusive white whale." },
            "theGodfather": { "name": "The Godfather", "description": "Dark, sepia-toned rooms with deep reds and rich wood." },
            "titanic": { "name": "Titanic", "description": "The deep, cold Atlantic, rusted metal, and iceberg white." },
            "grandBudapest": { "name": "Grand Budapest", "description": "The whimsical pastels of Mendl's and Zubrowka's purple." },
            "interstellarGargantua": { "name": "Gargantua", "description": "The terrifying beauty of a black hole's accretion disk." },
            "hotelTransylvania": { "name": "Hotel Transylvania", "description": "A fun, gothic theme with Mavis's fuchsia and monster tones." },
            "spongebobSquarepants": { "name": "SpongeBob", "description": "A bubbly, underwater theme from Bikini Bottom." },
            "rickAndMorty": { "name": "Rick and Morty", "description": "Interdimensional adventures with portal green and sci-fi pastels." },
            "adventureTime": { "name": "Adventure Time", "description": "The mathematical colors of the Land of Ooo." },
            "samuraiJack": { "name": "Samurai Jack", "description": "A highly stylized theme of light, darkness, and honor." },
            "spiderVerse": { "name": "Spider-Verse", "description": "A glitchy, comic book art style with vibrant, offset colors." },
            "futurama": { "name": "Futurama", "description": "The retro-futuristic world of Planet Express." },
            "spiritedAway": { "name": "Spirited Away", "description": "The enchanting and mysterious world of the spirit bathhouse." },
            "akiraNeoTokyo": { "name": "Akira: Neo-Tokyo", "description": "The explosive, cyberpunk world of Neo-Tokyo at night." },
            "ghostInTheShell": { "name": "Ghost in the Shell", "description": "A melancholic, cybernetic future of urban grays and cyans." },
            "falloutVault": { "name": "Fallout Vault", "description": "The utilitarian blue and yellow of a Vault-Tec bunker." },
            "darkSoulsFirelink": { "name": "Dark Souls: Firelink", "description": "The dying embers and faded stone of a desolate world." },
            "bloodborneYharnam": { "name": "Bloodborne: Yharnam", "description": "The gothic, beast-ridden streets under a paleblood moon." },
            "starcraftProtoss": { "name": "Starcraft: Protoss", "description": "The advanced technology of Aiur with psionic energy." },
            "starcraftZerg": { "name": "Starcraft: Zerg", "description": "An organic, evolving theme of the Swarm." },
            "tronLegacy": { "name": "Tron: Legacy", "description": "A digital frontier of glowing light cycles on a dark grid." },
            "hadesUnderworld": { "name": "Hades: Underworld", "description": "A stylish, comic-book rendition of the Greek underworld." },
            "stardewValley": { "name": "Stardew Valley", "description": "The warm, rustic charm of a peaceful farming life." },
            "controlFbc": { "name": "Control: FBC", "description": "The stark, brutalist architecture of the Oldest House." },
            "deathStranding": { "name": "Death Stranding", "description": "A desolate, beautiful world of green, gray, and tech." },
            "portalAperture": { "name": "Portal: Aperture", "description": "The clean, sterile, and dangerous labs of Aperture Science." },
            "finalFantasyViiMidgar": { "name": "FFVII: Midgar", "description": "A dark, industrial city powered by glowing Mako energy." },
            "animalCrossing": { "name": "Animal Crossing", "description": "A friendly, gentle theme for a peaceful island life." },
            "eldenRingCaelid": { "name": "Elden Ring: Caelid", "description": "A blighted, dangerous landscape consumed by Scarlet Rot." },
            "wowHorde": { "name": "World of Warcraft: Horde", "description": "The savage strength and honor of the Horde. Lok'tar ogar!" },
            "wowAlliance": { "name": "World of Warcraft: Alliance", "description": "The noble tradition and pride of the Alliance. For Stormwind!" },
            "houseStark": { "name": "House Stark", "description": "The cold, honorable North. Winter is Coming." },
            "houseLannister": { "name": "House Lannister", "description": "Rich crimson and gold. A Lannister always pays his debts." },
            "houseTargaryen": { "name": "House Targaryen", "description": "The black and red of the dragon. Fire and Blood." },
            "nineteenEightyFourIngsoc": { "name": "1984: Ingsoc", "description": "An oppressive, brutalist theme. Big Brother is watching." },
            "duneFremen": { "name": "Dune: Fremen", "description": "The deep desert, stillsuits, and the blue eyes of Ibad." },
            "rivendell": { "name": "Rivendell", "description": "The ethereal, autumnal beauty of the Elven sanctuary." },
            "mordor": { "name": "Mordor", "description": "The dark, ashen land of shadow and fire. One does not simply walk in." },
            "renaissancePainting": { "name": "Renaissance Painting", "description": "The rich, deep colors of an oil masterpiece." },
            "sovietConstructivism": { "name": "Soviet Constructivism", "description": "A bold, geometric theme of red, beige, and black." },
            "victorianGaslight": { "name": "Victorian Gaslight", "description": "The sooty, mysterious atmosphere of a gaslit London street." },
            "ageOfEnlightenment": { "name": "Age of Enlightenment", "description": "The rational elegance of science and philosophy." },
            "shogunEdo": { "name": "Shogun: Edo Period", "description": "The disciplined elegance of lacquer, silk, and steel." },
            "aztecEmpire": { "name": "Aztec Empire", "description": "Vibrant turquoise, jade, and gold from a Mesoamerican world." },
            "ageOfSail": { "name": "Age of Sail", "description": "The adventure of the high seas with navy blue and brass." },
            "bauhaus": { "name": "Bauhaus", "description": "A functional, geometric theme of primary colors." },
            "ukiyoE": { "name": "Ukiyo-e", "description": "The floating world of Japanese woodblock prints." },
            "artNouveau": { "name": "Art Nouveau", "description": "Organic, flowing lines with sage, gold, and lilac." },
            "suprematism": { "name": "Suprematism", "description": "A stark, geometric theme of pure artistic feeling." },
            "acidJazz": { "name": "Acid Jazz", "description": "A funky, cool theme with smooth oranges, purples, and teals." },
            "lofiBeats": { "name": "Lofi Beats", "description": "A cozy, relaxed theme for studying, sleeping, or chilling." },
            "blackMetal": { "name": "Black Metal", "description": "A raw, high-contrast theme of frostbitten black and white." },
            "synthwave84": { "name": "Synthwave '84", "description": "A neon-drenched theme of '80s electronic music." },
            "wabiSabi": { "name": "Wabi-Sabi", "description": "A quiet theme celebrating the beauty of imperfection." },
            "goldenRatio": { "name": "Golden Ratio", "description": "A harmonious theme based on the divine proportion." },
            "artDecoDark": { "name": "Art Deco Dark", "description": "The elegant geometry of Art Deco for a dark environment." },
            "hamQadamLight": { "name": "Ham-Qadam Light", "description": "A warm, inviting theme symbolizing companionship." },
            "hamQadamDark": { "name": "Ham-Qadam Dark", "description": "A deep, comforting theme for a trusted fellow traveler." },
            "massEffectCerberus": { "name": "Mass Effect: Cerberus", "description": "The sleek, high-tech aesthetic of the pro-human organization." },
            "warhammer40kImperium": { "name": "Warhammer 40k: Imperium", "description": "The grim, gothic darkness of the far future." },
            "solarpunk": { "name": "Solarpunk", "description": "An optimistic future of green tech, brass, and nature." },
            "lunarpunk": { "name": "Lunarpunk", "description": "A dark, mystical future with bioluminescence and silver." },
            "glassmorphism": { "name": "Glassmorphism", "description": "A modern, translucent theme that mimics frosted glass." },
            "claymorphism": { "name": "Claymorphism", "description": "A soft, friendly 3D theme with fluffy, clay-like elements." },
            "darkMatterEngine": { "name": "Dark Matter Engine", "description": "A futuristic theme powered by exotic energy and unknown physics." },
            "holographicInterface": { "name": "Holographic Interface", "description": "A semi-transparent theme with glowing, futuristic elements." },
            "brutalistWeb": { "name": "Brutalist Web", "description": "A raw, unstyled theme focused on pure function." },
            "chaosTheory": { "name": "Chaos Theory", "description": "An unpredictable theme where order emerges from chaos." },
            "tesseract": { "name": "Tesseract", "description": "A mind-bending theme inspired by higher dimensions." },
            "thunderstorm": { "name": "Thunderstorm", "description": "Dark, stormy clouds with flashes of lightning." },
            "firstSnow": { "name": "First Snow", "description": "A clean, quiet theme capturing the peace of a snowfall." },
            "denseFog": { "name": "Dense Fog", "description": "A low-contrast, mysterious theme where shapes are obscured." },
            "serenity": { "name": "Serenity", "description": "A calm and peaceful theme with soft, muted colors." },
            "melancholy": { "name": "Melancholy", "description": "A quiet, somber theme for a rainy day of reflection." },
            "blacklightParty": { "name": "Blacklight Party", "description": "A dark theme with vibrant, fluorescent neon accents." },
            "oldLibrary": { "name": "Old Library", "description": "The cozy, quiet atmosphere of leather books and aged paper." },
            "quantumFoam": { "name": "Quantum Foam", "description": "A dark, noisy theme with fleeting, vibrant particles." },
            "flowState": { "name": "Flow State", "description": "A deep, focused theme for productivity and concentration." },
            "sushiNigiri": { "name": "Sushi Nigiri", "description": "A clean, fresh theme inspired by the colors of sushi." },
            "absinthe": { "name": "Absinthe", "description": "The mysterious, bohemian world of the Green Fairy." },
            "myceliumNetwork": { "name": "Mycelium Network", "description": "An organic, dark theme with glowing, interconnected lines." },
            "espressoDoppio": { "name": "Espresso Doppio", "description": "The rich, intense experience of a perfect shot of espresso." },
            "auroraBorealis": { "name": "Aurora Borealis", "description": "A dark sky illuminated by shimmering curtains of light." },
            "canyonlands": { "name": "Canyonlands", "description": "The layered red rock and vast blue sky of the desert." },
            "geodeCrystal": { "name": "Geode Crystal", "description": "The crystalline beauty of amethyst, quartz, and agate." },
            "autumnEquinox": { "name": "Autumn Equinox", "description": "A balanced theme of warm autumn colors and cool sky blues." },
            "deepRainforest": { "name": "Deep Rainforest", "description": "A dark, lush theme with vibrant flora and hidden secrets." },
            "skiLodge": { "name": "Ski Lodge", "description": "The cozy warmth of a wooden lodge in a snowy landscape." },
            "savannahSunset": { "name": "Savannah Sunset", "description": "The fiery oranges and deep purples of an African sunset." },
            "neapolitan": { "name": "Neapolitan", "description": "A delicious combination of chocolate, vanilla, and strawberry." },
            "cognitiveDissonance": { "name": "Cognitive Dissonance", "description": "A visually unsettling theme with clashing, yet deliberate, colors." },
            "lucidDream": { "name": "Lucid Dream", "description": "An ethereal, surreal theme with shifting pastel colors." },
            "nostalgia": { "name": "Nostalgia", "description": "A warm, faded theme like a memory from a summer afternoon." },
            "zenith": { "name": "Zenith", "description": "A bright, airy theme representing the highest point of the sun." },
            "nadir": { "name": "Nadir", "description": "A deep, dark theme representing the lowest point of the abyss." },
            "chiaroscuro": { "name": "Chiaroscuro", "description": "A dramatic, high-contrast theme of deep shadows and focused light." },
            "dystopianMetropolis": { "name": "Dystopian Metropolis", "description": "A grimy, neon-lit theme for a rainy, oppressive future." },
            "bloodMoon": { "name": "Blood Moon", "description": "An ominous, dark theme under the eerie light of a crimson moon." },
            "steampunkAirship": { "name": "Steampunk Airship", "description": "A theme of brass, mahogany, and canvas sailing through the clouds." },
            "cybernetics": { "name": "Cybernetics", "description": "A theme of polished chrome, carbon fiber, and glowing LED wires." },
            "fairyGrotto": { "name": "Fairy Grotto", "description": "A magical, hidden cave with glowing mushrooms and moonlit pools." },
            "scorchingSun": { "name": "Scorching Sun", "description": "A bright, bleached-out theme evoking the intensity of a desert sun." }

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
            course: 'Courses',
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

            "personal": "Personal",
            management: "Management",
            focus: "Focus",

            "lock": "Lock sidebar",
            "unlock": "Unlock sidebar",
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


            forgotPasswordLink: "Forgot password?",
            orSignUpWith: "Or sign up with",
            signInWith: "Sign in with", // e.g., "Sign in with Google"
            rememberedPassword: "Remember your password?",
            backToLogin: "Back to Log In",
            sendResetLink: "Send Reset Link",
            emailSentTitle: "Email Sent!",
            emailSentDescription: "If the email is correct, a password reset link has been sent to your inbox.",
            resetPasswordInstruction: "Enter your new password below.",
            newPasswordPlaceholder: "New Password",
            confirmPasswordPlaceholder: "Confirm New Password",
            resetPasswordButton: "Change Password",
            resetPasswordSuccessTitle: "Password Changed!",
            resetPasswordSuccessDesc: "Your password has been changed successfully. You can now log in with your new password.",
            telegramRegisterInfo: "To complete your registration via Telegram, please fill out the fields below.",
            resetPasswordSuccess: "Password has been successfully reset.",
            // --- Errors ---
            errors: {
                noResetToken: "Reset token was not found in the URL.",
                passwordsDoNotMatch: "Passwords do not match.",
                invalidResetToken: "The reset token is invalid or has expired.",
                genericResetError: "An error occurred while resetting the password.",
                oauthFailed: 'Authentication via external service failed. Please try again.', // For en

                "telegramConnectFailed": "Failed to connect Telegram account. The token might be invalid or expired. Please try again.",
                "invalidCredentials": "Invalid email or password.",
                "registrationFailed": "Registration failed. Please try again later.",
            },

            forgotPasswordInstruction: "Enter your account's email address.",
            joinSuccessTitle: "Request Sent!",
            joinSuccessDescription: "Your application has been submitted successfully. We will contact you after reviewing it.",
            backToHome: "Back to Home Page",

            "connectTelegramTitle": "Login to Connect Your Telegram",
            "telegramConnectSuccess": "Telegram account connected successfully!",

            "pleaseLogin": "Please log in to continue."
        },

        // Header & User Menu
        header: {
            openMenu: "Open sidebar menu",
            notifications: "View notifications"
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


            "description": "Your central hub for chats, announcements, and polls.",
            "loadingConversations": "Loading conversations...",
            "conversationsTitle": "Conversations",
            "newConversation": "New Conversation",
            "selectConversationHint": "Choose a conversation from the list to start messaging.",
            "recording": "Recording audio...",
        },

        errors: {
            '404': {
                title: "Page Not Found",
                description: "Sorry, we couldn’t find the page you’re looking for.",
                ctaButton: "Go back to Dashboard"
            },
            "fetchDashboardFailed": "Could not load dashboard data. Please try again later.",
            "fetchTasksFailed": "Failed to fetch tasks.",

            "fieldRequired": "This field is required",
            "handleTaken": "This name is already taken.",
            "missingReservationToken": "Journey reservation token is missing. Please go back.",
            "formSubmitFailed": "Form submission failed. Please try again.",
            "passwordTooShort": "Password must be at least 8 characters"

        },


        joinPage: {
            formTitle: "Join Our Team",
            fullName: "Full Name",
            contactInfo: "Contact Info (Email or Telegram ID)",
            skillsPlaceholder: "Your Skills (e.g., React, Node.js, Figma)",
            yourMessage: "Your Message (Optional)",
            submitRequest: "Submit Request"
        },


        "workflow": {
            "newTask": "New Task",
            "myTasks": "My Tasks",
            "futureTasks": "Future Tasks",
            "pastTasks": "Past Tasks",
            "noTasksForPeriod": "No tasks found for this period.",
            "pastAchievements": "Past Achievements",
            "noItemsForDay": "No items for this day.",
            "noItemsForPeriod": "No items for this time period.",
            "daily": "Daily",
            "weekly": "Weekly",
            "monthly": "Monthly",
            "goToToday": "Go to Today",
            "weekEndingOn": "Week ending on {date}",

            "description": "Time-travel through your tasks and achievements at a glance.",



            "hubSubtitle": "Manage all your tasks, projects, and timelines in one place.",
            "view": {
                "board": "Board",
                "list": "List",
                "timeline": "Timeline",
                "gantt": "Gantt",
                "travel": "Time Travel"
            },
            "timeTravel": "Time Travel"

        },
        "collaboration": {
            "hubSubtitle": "Feel the pulse of your team and stay updated with the latest activities.",
            "feed": {
                "newMemberJoined": "{user} joined the «{teamName}» team.",
                "welcome": "Welcome!",
                "newPostBy": "A new post was published by {user}.",
                "newKudos": "{giver} gave kudos to {receiver}!",
                "sections": {
                    "teamActivities": "Team Activities",
                    "projectNews": "Project News"
                }
            },

            "creator": {
                "placeholder": "What's on your mind, Ham-Qadam?",
                "addImage": "Add Image",
                "addPoll": "Create Poll",
                "mentionTeam": "Mention Team"
            },
            "filters": {
                "title": "Filters",
                "all": "All Activities",
                "myTeam": "My Team",
                "mentions": "My Mentions",
                "posts": "Posts & Docs"
            },
            "events": {
                "title": "Upcoming Events"
            },

        },
        "placeholders": {
            "underConstructionTitle": "This space is under construction",
            "collaborationHubDesc": "This will be the center for your interactions, events, and social activities.",
            "workflowHubDesc": "Soon you will be able to travel through time here and manage all your workflows."
        },
        "actions": {
            "cancel": "Cancel",
            "save": "Save Changes",
            "edit": "Edit",
            "view": "View",
            "updatePassword": "Update Password",
            "viewDetails": "View details",
            "viewAll": "View All",


            "createProject": "Create Project",
            "submitExpense": "Submit Expense",
            "sendProposal": "Send Proposal",
            "createTeam": "Create Team",
            "search": "Search...",

            "post": "Post"

        },
        "profilePage": {
            "noLinks": "No links have been added.",
            "addLink": "Add Link",
            "publicProfile": "Public Profile",
            "accountSettings": "Account Settings",
            "dangerZone": "Danger Zone",
            "bio": "Biography",
            "noBio": "No biography has been set.",
            "skills": "Skills",
            "noSkills": "No skills have been added.",
            "addSkillPlaceholder": "Add a skill and press Enter...",
            "socialLinks": "Social Links",
            "linkPlaceholder": "Link to your",
            "notSet": "Not set",
            "accountSettingsDesc": "Manage your private account details and security.",
            "dangerZoneDesc": "Be careful, these actions are permanent and cannot be undone.",
            "deleteAccount": "Delete My Account",
            "updateSuccess": "Profile updated successfully!",
            "updateError": "Failed to update profile.",



            "description": "Manage your public profile, account, and privacy settings.",


            "bioPlaceholder": "Tell us a little about yourself...",
            "avatarUpdateSuccess": "Avatar updated!",
            "stats": {
                "tasksCompleted": "Tasks Completed",
                "projectContributions": "Project Contributions",
                "kudosPoints": "Kudos Points"
            }
        },
        "entity": {
            "user": "User",
            "project": "Project",
            "team": "Team",
            "task": "Task",
            "organization": "Organization"
        },
        "events": {
            "createNew": "Create New Event",
            "today": "Today",
            "allDay": "All Day",
            "previous": "Previous",
            "next": "Next",
            "date": "Date",
            "time": "Time",
            "event": "Event",
            "noEventsInRange": "There are no events in this range.",
            "view": {
                "month": "Month",
                "week": "Week",
                "day": "Day",
                "agenda": "Agenda"
            },
            "mock": {
                "sprintPlanning": "Sprint Planning Meeting",
                "weeklyDemo": "Weekly Demo to Client",
                "alphaDeadline": "Alpha Version Release Deadline",
                "clientMeeting": "Client Meeting"
            },
        },

        "analysis": {
            "completedTasks": "Completed Tasks",
            "activeTasks": "Active Tasks",
            "budgetUsed": "Budget Used",
            "teamSatisfaction": "Team Satisfaction",
            "loading": "Loading analytics data...",
            "teamPerformance": "Team Performance Overview",
            "tasksByStatus": "Tasks by Status"
        },
        "users": {
            "sara": "Sara",
            "ali": "Ali",
            "maryam": "Maryam",
            "reza": "Reza"
        },
        "tasks": {
            "status": {
                "todo": "To Do",
                "inProgress": "In Progress",
                "done": "Done",
                "backlog": "Backlog"
            },


            "titleLabel": "Task Title",
            "titlePlaceholder": "e.g., Design the main page...",
            "assigneeLabel": "Assignee",
            "noAssignee": "Unassigned",
            "unassign": "Unassign",
            "priorityLabel": "Priority",
            "createTask": "Create Task",
            "statusLabel": "Status",
            "all": "All",
            "actionsLabel": "Actions"
        },
        "board": {
            "newTask": "New Task",
            "loading": "Loading tasks...",
            "unassigned": "Unassigned",
            "noDueDate": "No due date",
            "status": {
                "TODO": "To Do",
                "IN_PROGRESS": "In Progress",
                "IN_REVIEW": "In Review",
                "DONE": "Done"
            },
            "priority": {
                "HIGH": "High",
                "MEDIUM": "Medium",
                "LOW": "Low"
            },

        },
        "timelines": {
            "new": "New Timeline",
            "visibleTimelines": "Visible Timelines",
            "zoom": {
                "day": "Day",
                "week": "Week",
                "month": "Month",
                "year": "Year"
            }
        },


        "settingsPage": {
            "tabs": {
                "profile": "Public Profile",
                "account": "Account",
                "dangerZone": "Danger Zone"
            },
            "profile": {
                "title": "Public Information",
                "description": "This information will be displayed publicly on your profile."
            },
            "account": {
                "changePassword": {
                    "title": "Change Password",
                    "description": "For better security, it is recommended to change your password periodically.",
                    "current": "Current Password",
                    "new": "New Password",
                    "confirm": "Confirm New Password",
                },
                "preferences": {
                    "title": "Preferences",
                    "description": "Change the language and appearance of the platform to your liking.",
                    "language": "Language",
                    "theme": "Theme",
                },

                "sectionTitle": "Account",
                "profileDescription": "Manage your public presence, skills, and bio.",
                "manageProfileButton": "Manage Profile"
            },
            "danger": {
                "title": "Danger Zone",
                "description": "Actions in this section are irreversible. Please proceed with extreme caution.",
                "confirmationPrompt": "To confirm, please type your username",
                "confirmationPrompt2": "in the box below.",
                "deleteButton": "I permanently delete my account",
            },



            "description": "Customize your experience, manage notifications, and more.",
            "appearance": {
                "sectionTitle": "Appearance"
            },
            "theme": {
                "title": "Theme",
                "description": "Choose between light, dark, or system default.",
                "customizeTitle": "Customize Theme",
                "customizeDescription": "Fine-tune your color scheme to match your style.",
                "customizeButton": "Customize"
            },
            "language": {
                "sectionTitle": "Language & Region",
                "title": "Interface Language",
                "description": "Select your preferred language for the application."
            },
            "notifications": {
                "sectionTitle": "Notifications",
                "emailTitle": "Email Notifications",
                "emailDescription": "Receive summaries and important updates via email.",
                "inAppTitle": "In-App Notifications",
                "inAppDescription": "Get real-time alerts within the HamQdam platform."
            },
        },
        "dashboard": {
            "projectSummary": {
                "title": "Project Summary",
                "noProjects": "No active projects found."
            },
            "greetings": {
                "morning": "Good morning,",
                "afternoon": "Good afternoon,",
                "evening": "Good evening,"
            },
            "tagline": "Welcome to your personal cockpit. Start your day with focus.",
            "myDay": {
                "title": "My Day",
                "tasks": "Today's Tasks",
                "events": "Today's Events",
                "noTasks": "No tasks for today. Enjoy!",
                "noEvents": "No events scheduled for today."
            },
            "quickAccess": {
                "newTask": "New Task",
                "newPost": "New Post",
                "timelines": "View Timelines"
            },
            "activityFeed": {
                "title": "Activity Feed",
                "placeholder": "The latest team activities will be displayed here.",
                "teamActivity": "Team Activities"

            },

            "actionItems": {
                "title": "Awaiting Your Action",
                "noItems": "No items require your action. You're all caught up!"
            },
            "myActivity": {
                "title": "My Recent Activity",
                "noActivity": "You have no recent activity to show."
            },
            "notifications": {
                "title": "Latest Notifications",
                "noNotifications": "You're all caught up. No unread notifications!"
            }
        },

        // Inside the 'en' object:
        partnerships: {
            title: 'Partnerships',
            description: 'Manage your formal agreements and joint ventures.',
            createButton: 'New Partnership',
            status: 'Status',
            partner: 'Partner',
            venture: 'Venture',
            equity: 'Equity',
            viewDetails: 'View Details',
            accept: 'Accept',
            reject: 'Reject',
            noPartnerships: 'No partnerships found.',
            statusValues: {
                PENDING: 'Pending',
                ACTIVE: 'Active',
                COMPLETED: 'Completed',
                REJECTED: 'Rejected'
            },



            "newPartnershipTitle": "Propose New Partnership",
            "partnerNameLabel": "Partner Name (Team or Project)",
            "partnerNamePlaceholder": "e.g., Gamma Team",
            "proposalLabel": "Proposal Text (Optional)",
            "proposalPlaceholder": "A brief description of the partnership goals...",

        },


        // Inside the 'en' object:
        legal_privacy: {
            title: 'Privacy Policy',
            last_updated: 'Last Updated: August 25, 2025',
            introduction: 'Welcome to Ham-Qadam! This Privacy Policy explains how we collect, use, and disclose information about you when you access or use our collaborative work management platform (the "Service").',
            sections: {
                1: {
                    title: '1. Information We Collect',
                    content: `We collect information you provide directly to us, information from third parties, and information we collect automatically.
            <br/><br/><strong>a. Information You Provide to Us:</strong><br/>
            - <strong>Account Information:</strong> When you register, we collect your full name, email address, and password.<br/>
            - <strong>Profile Information:</strong> You may choose to provide additional information for your profile, such as a biography, a profile picture, and a list of your skills.<br/>
            - <strong>User-Generated Content:</strong> We collect the content you create and manage within the Service, including projects, tasks, posts, comments, and messages.<br/>
            - [cite_start]<strong>Financial Information:</strong> If you use our financial features, we collect information about budgets and expenses [cite: 531-532].<br/>
            - [cite_start]<strong>Feedback and Reporting:</strong> We collect information you provide through WorkLogs and TeamPulse [cite: 544-545].<br/>
            - <strong>Communications:</strong> If you contact us directly, we may receive additional information.<br/><br/>
            <strong>b. Information from Third Parties:</strong><br/>
            - <strong>Social Logins:</strong> If you log in using a third-party service (like Google or GitHub), we will receive information such as your name and email from that service.<br/><br/>
            <strong>c. Information We Collect Automatically:</strong><br/>
            - <strong>Log and Usage Data:</strong> We collect information about how you use the Service, including your IP address, browser type, and pages viewed.<br/>
            - <strong>Cookies:</strong> We use cookies to operate and improve your experience on the Service.`
                },
                2: {
                    title: '2. How We Use Your Information',
                    content: 'We use the information we collect to provide, maintain, and improve the Service, manage your account, communicate with you, personalize your experience, and prevent illegal activity.'
                },
                3: {
                    title: '3. How We Share Your Information',
                    content: 'Your information may be shared with other users (in shared workspaces), third-party service providers (like cloud hosts), if required by law, or during a business transfer.'
                },
                4: {
                    title: '4. Data Security',
                    content: 'We implement reasonable security measures to protect your information. However, no security system is impenetrable.'
                },
                5: {
                    title: '5. Your Rights and Choices',
                    content: 'You may have rights such as accessing, correcting, or deleting your personal data. You can manage your profile information from your account settings.'
                },
                6: {
                    title: '6. Contact Us',
                    content: 'If you have any questions about this Privacy Policy, please contact us at [Contact Email].'
                }
            }
        },
        legal_terms: {
            title: 'Terms of Service',
            last_updated: 'Last Updated: August 25, 2025',
            introduction: 'Please read these Terms of Service ("Terms") carefully before using the Ham-Qadam platform (the "Service"). Your access to and use of the Service is conditioned upon your acceptance of and compliance with these Terms.',
            sections: {
                1: {
                    title: '1. Accounts',
                    content: 'When you create an account, you guarantee that the information you provide is accurate, complete, and current. You are responsible for safeguarding your password and all activities under your account.'
                },
                2: {
                    title: '2. User-Generated Content',
                    content: 'You retain ownership of all content you create on the Service ("User Content"). By providing User Content, you grant us a worldwide, non-exclusive license to host, store, and display it for the purpose of operating and improving the Service. You are responsible for your content and must not post illegal or infringing material.'
                },
                3: {
                    title: '3. Acceptable Use',
                    content: 'You agree not to use the Service to violate any laws, infringe upon the intellectual property rights of others, or upload software viruses.'
                },
                4: {
                    title: '4. Intellectual Property',
                    content: 'The Service and its original content (excluding User Content), features, and functionality are and will remain the exclusive property of us and our licensors.'
                },
                5: {
                    title: '5. Termination',
                    content: 'We may terminate or suspend your account for any reason, including a breach of these Terms, without prior notice.'
                },
                6: {
                    title: '6. Disclaimer and Limitation of Liability',
                    content: 'The Service is provided "AS IS" and "AS AVAILABLE". We do not warrant that it will be uninterrupted or error-free. We shall not be liable for any indirect, incidental, or consequential damages arising from your use of the Service.'
                },
                7: {
                    title: '7. Changes to Terms',
                    content: 'We reserve the right to modify these Terms at any time. We will provide at least 30 days\' notice of any material changes.'
                },
                8: {
                    title: '8. Contact Us',
                    content: 'If you have any questions about these Terms, please contact us at [Contact Email].'
                }
            }
        },


        "time": {
            "days": "Days",
            "hours": "Hours",
            "minutes": "Minutes",
            "seconds": "Seconds"
        },
        "forms": {
            "registration_title": "Ham-Aghaz Registration Form",
            "registration_desc": "Register to start your adventure in the Ham-Aghaz course.",
            "professionals_title": "Ham-Qadam Professionals Application",
            "professionals_desc": "Complete the form below to join our network of professionals.",
            "feedback_title": "Feedback Form",
            "feedback_desc": "Your feedback helps us improve the Ham-Qadam platform.",
            "fullName": "Full Name",
            "email": "Email Address",
            "phoneNumber": "Phone Number",
            "areaOfExpertise": "Area of Expertise",
            "yearsOfExperience": "Years of Experience",
            "portfolioLink": "Portfolio Link (Optional)",
            "feedbackType": "Feedback Type",
            "feedbackMessage": "Your Message",
            "submit": "Submit Form",
            "submitSuccess": "Your form has been submitted successfully!",
            "feedbackType_bug": "Bug Report",
            "feedbackType_suggestion": "Suggestion",
            "feedbackType_general": "General Feedback",
            "admin_title": "Form Submissions",
            "admin_select": "Select a form to view its submissions",
            "admin_noSubmissions": "No submissions have been recorded for this form yet.",
            "admin_submittedBy": "Submitted by",
            "admin_anonymous": "Anonymous",
            "admin_date": "Submission Date",
            "back_to_course_page": "Back to Course Page",
            "what_is_ham_aghaz": "What is the Ham-Aghaz course?",
            "registration_not_started_title": "Registration Has Not Started Yet",
            "registration_not_started_desc": "Time remaining until registration opens:",
            "password": "Password",


            "chooseInterests": "Choose Your Interests",
            "chooseInterests_desc": "Which areas are you more interested in?",
            "fillInfo": "Contact Information",
            "fillInfo_desc": "To complete your registration, we need some basic info. Phone number is optional but a way to reach you is important.",
            "optional": "Optional",
            "interest_frontend": "Frontend Development",
            "interest_backend": "Backend Development",
            "interest_ml": "Machine Learning",
            "interest_infra": "Infrastructure"
        },
        "ham_aghaz": {
            "title": "Ham-Aghaz: The Gateway to Ham-Qadam",
            "subtitle": "This is the current seasonal program and the first step to joining the <a href='/ham-qadam' class='text-primary'>Ham-Qadam</a> ecosystem. Here, you'll gain the essential skills for real-world projects through hands-on, modular courses led by industry experts.",
            "cta_register": "Register for Courses",
            "cta_professionals": "Collaborate as a Professional",
            "learning_paths": {
                "title": "Current Season's Courses",
                "items": {
                    "ai": {
                        "title": "Introduction to Machine Learning",
                        "icon": "BrainCircuit",
                        "description": "Instructors: Mehrshad Asadi, Omid Amini",
                        "courses": {
                            "0": { "title": "Supervised Learning with Scikit-Learn", "details": "Classification, Regression, Fine-Tuning, Preprocessing, and Pipelines." },
                            "1": { "title": "Unsupervised Learning", "details": "Data Clustering (K-Means to advanced), Dimensionality Reduction (PCA to t-SNE)." },
                            "2": { "title": "Semi-Supervised Learning", "details": "Wrapper Method, Unsupervised Preprocessing, and Clustering-Based Methods." },
                            "3": { "title": "Deep Learning with a Focus on Neural Networks", "details": "Fundamentals of ANNs, key architectures (MLP, CNN, RNN), and optimization." },
                            "4": { "title": "Reinforcement Learning with Gymnasium", "details": "Model-Based, Model-Free, and advanced strategies in Model-Free RL." },
                            "5": { "title": "Machine Learning in the Real World", "details": "Applications in banking (fraud detection), medicine (diagnosis), and business (recommender systems)." }
                        }
                    },
                    "devops": {
                        "title": "Operating System Concepts & The World of Linux (LPIC-1)",
                        "icon": "Container",
                        "description": "Instructors: Amirmohammad Shahmoradi, Erfan Safari",
                        "courses": {
                            "0": { "title": "Core Operating System Concepts", "details": "Understanding the fundamentals that power all modern computing." },
                            "1": { "title": "Practical Linux Skills", "details": "A deep dive into the Linux environment, covering the full LPIC-1 curriculum and beyond." }
                        }
                    },
                    "web": {
                        "title": "Web Development (Full-Stack)",
                        "icon": "Globe",
                        "description": "Instructor: Mahdi Ghorbani",
                        "courses": {
                            "0": { "title": "Intro to Web Development Tools (DevTools)", "details": "Mastering browser tools for efficient development and debugging." },
                            "1": { "title": "Understanding Modern Web Frameworks", "details": "Exploring the architecture and benefits of modern frontend and backend frameworks." },
                            "2": { "title": "API Design and Implementation", "details": "Learning to design, build, and consume RESTful and GraphQL APIs." },
                            "3": { "title": "Working with Databases and Data Modeling", "details": "Practical skills for database design, querying, and ORM usage." }
                        }
                    },
                    "software_engineering": {
                        "title": "Software & System Engineering",
                        "icon": "Server",
                        "description": "Instructor: Mahdiyar Omidmoghadami",
                        "courses": {
                            "0": { "title": "Principles of Scalable System Design", "details": "Learn the core concepts behind designing robust and scalable software systems." }
                        }
                    },
                    "data": {
                        "title": "Data Engineering & Analytics",
                        "icon": "Database",
                        "description": "Instructor: Amir Fakari | Course details coming soon...",
                        "courses": {}
                    },
                    "product": {
                        "title": "Product Management",
                        "icon": "SquareKanban",
                        "description": "Instructor: Hossein Naderi | Course details coming soon...",
                        "courses": {}
                    },
                    "iot": {
                        "title": "Robotics & Internet of Things (IoT)",
                        "icon": "Bot",
                        "description": "Instructor: Parsa Motarjemzadeh | Course details coming soon...",
                        "courses": {}
                    }
                }
            },
            "instructors": {
                "title": "Instructors & Mentors",
                "profiles": {
                    "0": { "name": "Mehrshad Asadi", "imageUrl": "https://ui-avatars.com/api/?name=mehrshad&background=8b5cf6&color=fff&bold=true" },
                    "1": { "name": "Omid Amini", "imageUrl": "https://ui-avatars.com/api/?name=omid&background=8b5cf6&color=fff&bold=true" },
                    "2": { "name": "Amirmohammad Shahmoradi", "imageUrl": "https://ui-avatars.com/api/?name=amirmohammad&background=8b5cf6&color=fff&bold=true" },
                    "3": { "name": "Erfan Safari", "imageUrl": "https://ui-avatars.com/api/?name=erfan&background=8b5cf6&color=fff&bold=true" },
                    "4": { "name": "Mahdi Ghorbani", "imageUrl": "https://ui-avatars.com/api/?name=mahdi&background=8b5cf6&color=fff&bold=true" },
                    "5": { "name": "Mahdiyar Omidmoghadami", "imageUrl": "https://ui-avatars.com/api/?name=mahdiyar&background=8b5cf6&color=fff&bold=true" },
                    "6": { "name": "Amir Fakari", "imageUrl": "https://ui-avatars.com/api/?name=amir+fakari&background=8b5cf6&color=fff&bold=true" },
                    "7": { "name": "Hossein Naderi", "imageUrl": "https://ui-avatars.com/api/?name=hossein&background=8b5cf6&color=fff&bold=true" },
                    "8": { "name": "Parsa Motarjemzadeh", "imageUrl": "https://ui-avatars.com/api/?name=parsa&background=8b5cf6&color=fff&bold=true" }
                }
            },
            "faq": {
                "title": "Frequently Asked Questions",
                "items": {
                    "0": { "q": "How are the sessions conducted?", "a": "Courses are held virtually and online (mostly on Google Meet) and may be recorded. Whenever possible, we will also organize in-person meetups and sessions." },
                    "1": { "q": "How long is each course module?", "a": "The duration of each module varies. Depending on the topic, a session can last from 45 minutes to 3 hours." },
                    "2": { "q": "Is a certificate provided?", "a": "We do not provide an official certificate. The main goal is to gain practical skills and build a real portfolio for your resume. A symbolic certificate of participation may be awarded to active attendees." },
                    "3": { "q": "Can I join the Ham-Qadam project teams after this program?", "a": "Yes! The Ham-Aghaz program is the primary pathway to joining the various project teams on the <a href='/ham-qadam' class='text-primary'>Ham-Qadam</a> platform. Active and skilled individuals will be invited to collaborate on real projects." },
                    "4": { "q": "How is support provided?", "a": "Support is provided through direct communication with instructors and mentors, as well as through the community features on the main <a href='/ham-qadam' class='text-primary'>Ham-Qadam</a> platform." }
                }
            }
        },
        "ham_qadam": {
            "title": "Ham-Qadam: Platform for Growth & Collaboration",
            "subtitle": "A space to learn, build, and grow together. Ham-Qadam is a community for professionals and enthusiasts in the tech field.",
            "what_is_it": {
                "title": "What is Ham-Qadam?",
                "description": "Ham-Qadam is an online ecosystem that brings people together to work on real and meaningful projects. We believe the best way to learn is by building. Here, various teams work on diverse projects, share their knowledge, and help new members grow through programs like 'Ham-Aghaz'. Ham-Qadam is a platform for project management, conducting training courses, and creating a powerful professional network."
            },
            "features": {
                "title": "What can you do on Ham-Qadam?",
                "items": {
                    "0": {
                        "icon": "School",
                        "title": "Participate in Educational Programs",
                        "description": "Join workshops and programs like 'Ham-Aghaz' to learn new skills and prepare to join our teams."
                    },
                    "1": {
                        "icon": "Briefcase",
                        "title": "Join Project Teams",
                        "description": "Join our active teams and participate in the development of real projects to gain valuable work experience."
                    },
                    "2": {
                        "icon": "Lightbulb",
                        "title": "Collaborate and Share Knowledge",
                        "description": "As a mentor, instructor, or expert, share your knowledge and experience with others and contribute to the community's growth."
                    },
                    "3": {
                        "icon": "Network",
                        "title": "Networking and Connections",
                        "description": "Meet and connect with professionals in various fields and learn from each other."
                    }
                }
            },
            "cta": {
                "title": "Join Us",
                "description": "The best starting point for your adventure on Ham-Qadam is participating in the 'Ham-Aghaz' program. Are you ready?",
                "button": "View the Ham-Aghaz Program"
            }
        },







        "landing_page": {
            "headline": "The Integrated Platform for Project Management and Development",
            "description": "From ideation to execution, keep your team in sync and bring your projects to completion successfully.",
            "cta_start": "Get Started",
            "cta_features": "Explore Features",
            "pre_launch_title": "The Platform is Launching Soon!",
            "auth_disabled_note": "The platform is currently in the final stages of development. Login and registration will be enabled upon public launch."
        },






        "courses": {
            name: "Courses",
            "title": "Courses & Events",
            "subtitle": "Browse Ham-Qadam courses and events. Click to participate.",
            "register": "Register for Course",
            "deregister": "Deregister",
            "participants": "Participants: {count}",
            "viewDetails": "View Details",
            "byInstructors": "Instructor: {instructors}",
            "coursePaths": {
                "title": "Specialty Paths",
                "all": "All Paths",
                "frontend": "Front-end",
                "backend": "Back-end",
                "ml": "Machine Learning",
                "infra": "Infrastructure"
            },
            "card": {
                "details": "Event Details",
                "introText": "Introduction Text",
                "instructorLabel": "Instructor",
                "dateLabel": "Date",
                "locationLabel": "Location",
                "filesLabel": "Files & Attachments",
                "participants": "Participants"
            },
            "registerForm": {
                "title": "Course Registration",
                "subtitle": "Register for this course by submitting your information.",
                "submitSuccess": "You have successfully registered for the course!",
                "alreadyRegistered": "You are already registered for this course."
            },
            "courseForm": {
                "title": "New Course Submission",
                "subtitle": "Please enter the details to submit a new course.",
                "courseName": "Course Title",
                "courseNamePlaceholder": "Example: Introduction to Next.js",
                "coursePath": "Course Path",
                "courseDate": "Date & Time",
                "courseDatePlaceholder": "Example: Thursday, Sep 16, 2024, 18:00",
                "courseLocation": "Location",
                "courseLocationPlaceholder": "Example: Online (Google Meet)",
                "introText": "Course Introduction Text",
                "introVideo": "Introductory Video or Poster",
                "submit": "Submit Course"
            }
        },




        "common": {
            "close": "Close",
            "from": "From",
            "back": "Back",
            "continue": "Continue",
        },


        "userMenu": {
            "openMenu": "Open user menu",
            "userAvatarAlt": "User avatar",
            "profile": "Your Profile",
            "settings": "Account Settings"
        },

        "projects": {
            "newProjectTitle": "Create New Project",
            "projectNameLabel": "Project Name",
            "projectNamePlaceholder": "e.g., Project Alpha",
            "descriptionLabel": "Description (Optional)",
            "descriptionPlaceholder": "A brief description of this project's goals...",
            "selectProject": "Enter Project",
            "newProject": "New Project"
        },
        "teams": {
            "newTeamTitle": "Create New Team",
            "teamNameLabel": "Team Name",
            "teamNamePlaceholder": "e.g., Design Team",
            "descriptionLabel": "Description (Optional)",
            "descriptionPlaceholder": "What is the main purpose of this team?",
            "inviteLabel": "Invite initial members",
            "newTeam": "New Team"
        },
        "financials": {
            "newExpenseTitle": "Submit New Expense",
            "newExpense": "New Expense",
            "descriptionLabel": "Expense Description",
            "descriptionPlaceholder": "e.g., Software license cost...",
            "amountLabel": "Amount (USD)",
            "amountPlaceholder": "e.g., 1,200.00",
            "status": {
                "pending": "Pending",
                "approved": "Approved",
                "rejected": "Rejected"
            },
            "totalBudget": "Total Budget",
            "totalSpent": "Total Spent",
            "remaining": "Remaining",
            "table": {
                "description": "Description",
                "amount": "Amount",
                "status": "Status",
                "actions": "Actions"
            }
        },
        "feed": {
            "joinedTeam": "joined the team \"{teamName}\".",
            "welcomeMessage": "Say welcome to them!",
            "newPostBy": "A new post was published by {authorName}.",
            "gaveKudos": "{giverName} gave kudos to {receiverName}!",
            "taskCompletedBy": "{assigneeName} completed the task:"
        },

        "leaderboard": {
            "description": "See where you and your teammates stand in a friendly competition.",
            "badges": {
                "pioneer": "Pioneer",
                "contributor": "Top Contributor",
                "bugSlayer": "Bug Slayer"
            }
        },

        "content": {
            "newPost": "New Post",
            "draft": "Draft",
            "published": "Published",
            "statusLabel": "Status",
            "titlePlaceholder": "Post Title...",
            "saveChanges": "Save Changes",
            "createPost": "Create Post",
            "publishStatus": "Publish Status",
            "featuredImage": "Featured Image",
            "postTheme": "Post Theme",
            "table": {
                "title": "Title",
                "author": "Author",
                "status": "Status",
                "actions": "Actions"
            }
        },
        "docsPage": {
            "addNewSection": "Add New Section"
        },

        "focus": {
            "title": "Focus Hub",
            "subtitle": "Select a management tool to begin a deep work session.",
            "focusedOn": "Focused on",
            "changeFocus": "Change Focus",
            "modules": {
                "analysis": {
                    "title": "Analysis & Reports",
                    "description": "Review team performance and project progress with dynamic charts."
                },
                "financials": {
                    "title": "Financials",
                    "description": "Define budgets, submit expenses, and manage financial flows."
                },
                "content": {
                    "title": "Content Management",
                    "description": "Create and edit blog posts, documentation, and knowledge-base articles."
                },
                "teams": {
                    "title": "Teams Management",
                    "description": "Build new teams, invite members, and view their overall performance."
                },
                "partnerships": {
                    "title": "Partnerships",
                    "description": "Propose and manage formal agreements and business ventures."
                }
            }
        },


        "roadmaps_page_title": "Roadmaps",
        "roadmaps_page_name": "Roadmaps",
        "roadmaps_page_description": "Visual guides and learning paths for developers.",
        "roadmap_frontend": "Frontend",
        "roadmap_backend": "Backend",
        "roadmap_devops": "DevOps",
        "roadmap_full_stack": "Full Stack",
        "roadmap_software_architect": "Software Architect",
        "roadmap_cyber_security": "Cyber Security",
        "roadmap_ai_agents": "AI Agents Engineer",
        "roadmap_machine_learning": "Machine Learning",
        "roadmap_javascript": "JavaScript",
        "roadmap_python": "Python",
        "roadmap_go": "Go",
        "roadmap_java": "Java",
        "roadmap_rust": "Rust",
        "roadmap_react": "React",
        "roadmap_nodejs": "Node.js",
        "roadmap_vue": "Vue",
        "roadmap_angular": "Angular",
        "roadmap_spring_boot": "Spring Boot",
        "roadmap_game_developer": "Game Developer",
        "roadmap_blockchain": "Blockchain",




        "onboarding": {
            "hubReservedNotification": "Your hub name is secured! It will be made public for everyone after a quick review.",
            "step3": {
                "title": "Choose a Path for Progress",
            },
            "paths": {
                "product": {
                    "title": "The Product Creation Path",
                    "desc": "From idea to reality. Learn how to build a digital product from scratch and launch it to the world."
                },
                "data": {
                    "title": "The Data Analysis Path",
                    "desc": "Discover the hidden power in data. Learn how to find patterns and tell stories with numbers."
                },
                "growth": {
                    "title": "The Personal Growth Path",
                    "desc": "Build new habits, learn new skills, and create the best version of yourself."
                },

                "book": {
                    "title": "Book Writing",
                    "desc": "The journey of writing, from the first word to publication."
                },

                // "product": {
                //     "title": "Product Creation",
                //     "description": "Build a product from idea to launch."
                // },
                // "data": {
                //     "title": "Data Analysis",
                //     "description": "Uncover insights and stories from data."
                // },
                // "growth": {
                //     "title": "Personal Growth",
                //     "description": "Focus on learning a new skill or habit."
                // }
            },
            "step4": {
                "title": "Name Your Progress Hub",
                "subtitle": "Choose a unique, memorable name for your journey's home.",
                // "cta": "Continue",
                "cta": "Reserve & Continue",
                "explanation": "This creates a public web page for your journey, like a mini-website. For example: my-journey.cityscape.ir"
            },





            "step1": {
                "title": "Embark on Your Journey",
                "subtitle": "Let's begin a new chapter together. Tell us what you want to build.",
                "cta": "Start the Adventure"
            },
            "step2": {
                "title": "Who are you on this journey?"
            },
            "identities": {
                "builder": {
                    "title": "Builder",
                    "desc": "You love to create, build, and bring ideas to life."
                },
                "solver": {
                    "title": "Problem Solver",
                    "desc": "You enjoy tackling challenges and finding unique solutions."
                },
                "explorer": {
                    "title": "Explorer",
                    "desc": "You are driven by curiosity and the thrill of discovery."
                },

                "designer": {
                    "title": "Designer",
                    "desc": "You craft beautiful and functional experiences."
                },
                "writer": {
                    "title": "Writer",
                    "desc": "You weave words to tell compelling stories."
                },
            },

            "handleAvailable": "This name is available!",
            "step5": {
                "title": "Just a few more details",
                "subtitle": "Create your account to save your journey and get started.",
                "cta": "Complete Registration & Begin"
            }
        },


        "pwa": {
            "install_title": "Install the Ham-Qadam App",
            "install_description": "Add our app to your home screen for a better experience and quick access.",
            "install_button": "Install",
            "dismiss_button": "Dismiss"
        }
    },
    ar: {
        dir: 'rtl',
        // General UI
        appName: 'همقدم',
        "appDescription": "همقدم هو نظام بيئي عبر الإنترنت يجمع الناس للعمل على مشاريع حقيقية وذات معنى.",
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
        "theme": {
            "customizeTitle": "تخصيص السمة",
            "customizeDescription": "اختر السمة التي تناسب أسلوبك. تتم معاينة التغييرات مباشرة.",
            "searchPlaceholder": "ابحث عن سمة...",
            "lightMode": "الوضع الفاتح",
            "darkMode": "الوضع الداكن",
            "customize": "تخصيص",
            noResultsFound: "لم يتم العثور على أي نتائج"
        },
        "themes": {
            "light": { "name": "فاتح", "description": "مظهر نظيف ومتجدد الهواء، مثالي للاستخدام النهاري وسهولة القراءة." },
            "dark": { "name": "داكن", "description": "مظهر أنيق ومريح للعين للبيئات ذات الإضاءة المنخفضة." },
            "monochrome": { "name": "أحادي اللون", "description": "مظهر كلاسيكي بالأبيض والأسود لإطلالة حادة وبسيطة." },
            "corporate": { "name": "شركات", "description": "مظهر احترافي ونظيف مع التركيز على درجات اللون الأزرق." },
            "slate": { "name": "أردوازي", "description": "مظهر رمادي عصري ورائع، احترافي وأنيق في نفس الوقت." },
            "cyberpunk": { "name": "سايبربانك", "description": "تقنية عالية وحياة متدنية. نيون على خلفية داكنة وقاسية." },
            "solarized": { "name": "سولارايزد", "description": "مظهر متوازن بتباين منخفض، مصمم للبرمجة." },
            "retroWave": { "name": "موجة الريترو", "description": "مظهر مستوحى من الثمانينيات بألوان وردية وسماوية نابضة بالحياة." },
            "cottonCandy": { "name": "غزل البنات", "description": "مظهر ناعم وحلو بألوان الباستيل الوردية والزرقاء." },
            "nebula": { "name": "سديم", "description": "ألوان الفضاء السحيق مع ألوان وردية وزرقاء غازية ونابضة بالحياة." },
            "radioactive": { "name": "مشع", "description": "مظهر داكن وقذر مع ألوان خضراء متوهجة وصفراء خطرة." },
            "candy": { "name": "حلوى", "description": "مظهر مرح وحلو بألوان زرقاء تشبه العلكة ووردية باستيل." },
            "vinyl": { "name": "فينيل عتيق", "description": "مظهر ريترو بألوان رمادية دافئة، وأزرق مخضر، وبرتقالي." },
            "forest": { "name": "همس الغابة", "description": "ألوان خضراء عميقة وترابية، مستوحاة من غابة هادئة." },
            "oceanic": { "name": "عمق المحيط", "description": "ألوان زرقاء باردة وبيضاء رملية، تجسد إحساس المحيط." },
            "desert": { "name": "كثبان الصحراء", "description": "درجات ألوان رملية دافئة مع لمسة زرقاء باردة من الواحة." },
            "lavender": { "name": "حقل الخزامى", "description": "ألوان بنفسجية ناعمة وخضراء مريمية لإحساس هادئ وعطري." },
            "autumn": { "name": "بستان الخريف", "description": "ألوان برتقالية دافئة، وبنية عميقة، وبيج كريمي من الخريف." },
            "winter": { "name": "صقيع الشتاء", "description": "ألوان زرقاء جليدية ورمادية باردة تستحضر صباح شتوي نقي." },
            "volcano": { "name": "رماد بركاني", "description": "درجات ألوان داكنة ورمادية مع لمسة برتقالية نارية من الحمم البركانية." },
            "roseGold": { "name": "الذهب الوردي", "description": "مظهر أنيق وعصري بلون وردي معدني." },
            "deepSea": { "name": "أعماق البحر", "description": "ألوان زرقاء ليلية مع ألوان سماوية وبنفسجية مضيئة بيولوجيًا." },
            "sunset": { "name": "وهج الغروب", "description": "ألوان وردية نابضة بالحياة، وبرتقالية، وأرجوانية عميقة لغروب الشمس." },
            "matcha": { "name": "ماتشا أخضر", "description": "مظهر هادئ بدرجات اللون الأخضر الناعم لشاي الماتشا." },
            "ghost": { "name": "شبحي", "description": "مظهر أثيري بألوان باهتة وشبه شفافة." },
            "coffee": { "name": "مقهى", "description": "ألوان بنية دافئة وغنية ودرجات كريمية لمقهى مريح." },
            "strawberry": { "name": "كريمة الفراولة", "description": "مظهر حلو وخفيف بألوان وردية فراولة." },
            "spooky": { "name": "مخيف", "description": "مظهر الهالوين مع برتقالي اليقطين وألوان بنفسجية عميقة." },
            "festive": { "name": "احتفالي", "description": "مظهر عيد الميلاد مع أحمر سانتا، وأخضر الصنوبر، والذهبي." },
            "clay": { "name": "فخار طيني", "description": "درجات ألوان التيراكوتا الترابية مع لمسة زرقاء مزججة." },
            "jungle": { "name": "غابة خضراء", "description": "ألوان خضراء عميقة من الغابة مع لمسات من الزهور الغريبة الملونة." },
            "arcticNight": { "name": "ليل القطب الشمالي", "description": "ألوان زرقاء ليلية قطبية مع بنفسجي وسماوي متوهج من الشفق القطبي." },
            "sakura": { "name": "زهر الساكورا", "description": "مظهر خفيف ورقيق مستوحى من أزهار الكرز." },
            "honeycomb": { "name": "قرص العسل", "description": "مظهر داكن مع لمسات ذهبية من العسل والكهرمان." },
            "redwood": { "name": "غابة الخشب الأحمر", "description": "ألوان بنية محمرة عميقة وخضراء طحلبية لغابة عملاقة." },
            "blueberry": { "name": "فطيرة التوت الأزرق", "description": "مظهر مريح بألوان زرقاء عميقة ودرجات قشرة كريمية." },
            "mintChoco": { "name": "شوكولاتة بالنعناع", "description": "ألوان بنية من الشوكولاتة الداكنة مع لمسة خضراء نعناعية منعشة." },
            "peachy": { "name": "خوخي", "description": "مظهر ناعم ودافئ بألوان الخوخ الناضج." },
            "lilac": { "name": "أحلام الليلك", "description": "مظهر داكن مع لون أرجواني ناعم وحالم وألوان بنفسجية عميقة." },
            "emerald": { "name": "مدينة الزمرد", "description": "مظهر غني ونابض بالحياة بألوان خضراء زمردية وذهبية." },
            "nautical": { "name": "بحري", "description": "مظهر نقي بألوان كحلية، وبيضاء، وحمراء كإشارة." },
            "tropical": { "name": "جنة استوائية", "description": "ألوان بيج رملية، ومياه زرقاء مخضرة عميقة، ووردية زهرة الكركديه." },
            "concrete": { "name": "غابة خرسانية", "description": "مظهر حضري داكن بألوان رمادية خرسانية وأصفر تحذيري." },
            "graphite": { "name": "غرافيت", "description": "مظهر داكن أحادي اللون وبارد بدرجات من الرمادي." },
            "marble": { "name": "تمثال رخامي", "description": "مظهر نظيف وأنيق بألوان بيضاء معرقة بالرمادي البارد." },
            "sepia": { "name": "سيبيا", "description": "مظهر عتيق بورق باهت وحبر بني داكن." },
            "retro": { "name": "ريترو السبعينيات", "description": "مظهر رائع بألوان خضراء أفوكادو، وذهبية الحصاد، وبرتقالية." },
            "pastel": { "name": "باستيل", "description": "مظهر ناعم وخفيف بألوان زرقاء سماوية، ووردية، وصفراء." },
            "artDeco": { "name": "آرت ديكو", "description": "مظهر أنيق بألوان ذهبية هندسية وزرقاء ليلية." },
            "impressionism": { "name": "الانطباعية", "description": "مظهر ناعم وضبابي بألوان لوحة لمونيه." },
            "psychedelic": { "name": "مخدر الستينيات", "description": "مظهر رائع ونابض بالحياة بألوان وردية وبرتقالية كهربائية." },
            "brutalism": { "name": "الوحشية", "description": "مظهر صارم وعملي بخرسانة خام وحواف حادة." },
            "popArt": { "name": "فن البوب", "description": "مظهر جريء وعالي التباين مستوحى من آندي وارهول." },
            "minimalistZen": { "name": "زن البسيط", "description": "مظهر هادئ وبسيط بدرجات ألوان الرمل والحجر والخيزران." },
            "islamicGoldenAge": { "name": "العصر الذهبي للإسلام", "description": "رمال الصحراء مع اللازورد والفيروز والخط الذهبي." },
            "crusades": { "name": "الحملات الصليبية", "description": "رق بالٍ، وفولاذ الدروع، وأحمر صليب فرسان الهيكل." },
            "greekMythology": { "name": "الأساطير اليونانية", "description": "سماء إيجة، ومعابد رخامية، وذهب أوليمبي." },
            "ancientEgypt": { "name": "مصر القديمة", "description": "رمال الجيزة، وأزرق نهر النيل، وذهب الفرعون." },
            "vikingAge": { "name": "عصر الفايكنج", "description": "رمادي مياه الخور، وخشب السفن، وأحمر النسر الدموي." },
            "feudalJapan": { "name": "اليابان الإقطاعية", "description": "ورق الأرز، وأسود حبر السومي، وأحمر بوابة التوري." },
            "romanEmpire": { "name": "الإمبراطورية الرومانية", "description": "حجر الترافرتين، وأحمر إمبراطوري، وأرجواني صوري." },
            "manuscript": { "name": "مخطوطة قديمة", "description": "رق قديم، وحبر باهت، وأحمر ختم الشمع." },
            "steampunk": { "name": "ستيم بانك", "description": "خشب داكن، وورق قديم، ونحاس مصقول." },
            "vampire": { "name": "مصاص دماء", "description": "أسود قوطي وفضي قمري، مع لمسة حمراء دموية." },
            "sherlockHolmes": { "name": "شرلوك هولمز", "description": "خشب الماهوجني، وأصفر ضوء الغاز، وأخضر زمردي." },
            "cosmicHorror": { "name": "رعب كوني", "description": "فراغات مجهولة، وأخضر مريض، وبنفسجي مجنون." },
            "postApocalyptic": { "name": "ما بعد الكارثة", "description": "معدن صدئ، وعظام مبيضة، وأخضر زيتوني عسكري." },
            "fairyTale": { "name": "حكاية خرافية", "description": "مظهر خيالي بأوراق تتخللها أشعة الشمس ووردي غبار الجنيات." },
            "steampunkInventor": { "name": "مخترع ستيم بانك", "description": "خشب ماهوجني مزيت، وورق مخططات، ونحاس مصقول." },
            "pirateCove": { "name": "كهف القراصنة", "description": "بحار عاصفة، وخرائط كنز، ودبلونات ذهبية." },
            "wildWest": { "name": "الغرب المتوحش", "description": "خشب صنوبر قديم، ودنيم بالٍ، وغبار طيني أحمر." },
            "atlantis": { "name": "أتلانتس", "description": "مياه بحر عميقة، وضوء بيولوجي، وذهب الأوريكالكوم." },
            "kingArthur": { "name": "بلاط الملك آرثر", "description": "حجر كاميلوت، وأزرق ملكي، وأحمر التنين." },
            "peakyBlinders": { "name": "بيكي بلايندرز", "description": "درجات ألوان صناعية قذرة مع ذهب الويسكي ورمادي الفولاذ." },
            "jediOrder": { "name": "نظام الجيداي", "description": "حجر المعبد، وأرواب بنية، وسيوف ضوئية زرقاء/خضراء." },
            "sithEmpire": { "name": "إمبراطورية السيث", "description": "أسود سبجي، ورمادي إمبراطوري، ولمسة سيف ضوئي أحمر." },
            "interstellar": { "name": "بين النجوم", "description": "أسود الفضاء السحيق مع أبيض شاشة العرض وذهب الثقب الدودي." },
            "bladeRunner": { "name": "بليد رانر 2049", "description": "ليلة ديستوبية مع برتقالي الهولوغرام وسماوي جوي." },
            "duneArrakis": { "name": "كثيب: أراكيس", "description": "صخور صحراوية، ورمال ساطعة، وعيون التوابل الزرقاء." },
            "noir": { "name": "نوآر", "description": "مظهر أبيض وأسود عالي التباين مع لمسة من الأحمر." },
            "filmNoir": { "name": "فيلم نوآر", "description": "ليالي ممطرة، ودخان سجائر، وبيج معطف المطر." },
            "madMax": { "name": "ماكس المجنون", "description": "عاصفة رملية صحراوية مع معدن صدئ ونار فتيان الحرب." },
            "greatGatsby": { "name": "غاتسبي العظيم", "description": "ليالي العشرينات الصاخبة مع ذهب الشمبانيا وأبيض الآرت ديكو." },
            "matrix": { "name": "الماتريكس", "description": "أسود حالك مع شفرة خضراء ساطعة ومتساقطة." },
            "eightBit": { "name": "آركيد 8 بت", "description": "ألوان آركيد داكنة مع أرجواني، وسماوي، وأصفر." },
            "gtaViceCity": { "name": "جي تي إيه: فايس سيتي", "description": "سماء ليلية من الثمانينيات مع وردي نيون وأزرق كهربائي." },
            "redDead": { "name": "ريد ديد", "description": "صالون مغبر بجلد بالٍ وأزرق معدني للمسدس." },
            "witcher3": { "name": "ذا ويتشر 3", "description": "حجر القلعة مع نار إغني وسحر آرد." },
            "eldenRing": { "name": "إلدن رينج", "description": "أطلال متداعية مع وهج ذهبي من شجرة الإردتري." },
            "zeldaHyrule": { "name": "زلدا: هيرول", "description": "حقول هيرول، وأزرق السيف الرئيسي، وذهب الترايفورس." },
            "gtaSanAndreas": { "name": "جي تي إيه: سان أندرياس", "description": "أخضر جروف ستريت، وبنفسجي بالاس، وأجواء التسعينيات." },
            "juventus": { "name": "يوفنتوس", "description": "الخطوط الكلاسيكية بالأبيض والأسود للبيانكونيري." },
            "barcelona": { "name": "برشلونة", "description": "الأزرق العميق والعنابي الأيقوني للبلوغرانا." },
            "realMadrid": { "name": "ريال مدريد", "description": "الأبيض الناصع للوس بلانكوس مع الذهبي والبنفسجي." },
            "liverpoolFc": { "name": "ليفربول", "description": "أحمر الأنفيلد العاطفي مع لمسات بيضاء وخضراء." },
            "manCity": { "name": "مانشستر سيتي", "description": "الأزرق السماوي لملعب الاتحاد مع الأزرق الداكن والماروني." },
            "breakingBad": { "name": "بريكنغ باد", "description": "ألوان الصحراء، وأخضر الكارافان، وأزرق الميث 'بلو سكاي' الأيقوني." },
            "rapture": { "name": "رابشر", "description": "مدينة آرت ديكو متداعية تحت سطح البحر. نحاس باهت ونيون." },
            "mobyDick": { "name": "موبي ديك", "description": "بحر عاصف، وعاج قديم، والحوت الأبيض المراوغ." },
            "theGodfather": { "name": "العراب", "description": "غرف داكنة بألوان سيبيا، وأحمر عميق، وخشب غني." },
            "titanic": { "name": "تايتانيك", "description": "المحيط الأطلسي البارد والعميق، ومعدن صدئ، وأبيض جبل الجليد." },
            "grandBudapest": { "name": "جراند بودابست", "description": "ألوان الباستيل الغريبة لمخبز مندل وبنفسجي زوبروفكا." },
            "interstellarGargantua": { "name": "غارغانتوا", "description": "الجمال المرعب لقرص التراكم لثقب أسود." },
            "hotelTransylvania": { "name": "فندق ترانسيلفانيا", "description": "مظهر قوطي ممتع بفوشيا مافيس وألوان الوحوش." },
            "spongebobSquarepants": { "name": "سبونج بوب", "description": "مظهر فقاعي تحت الماء من قاع الهامور." },
            "rickAndMorty": { "name": "ريك ومورتي", "description": "مغامرات متعددة الأبعاد بأخضر البوابات وألوان باستيل علمية." },
            "adventureTime": { "name": "وقت المغامرة", "description": "الألوان الرياضية لأرض أوو." },
            "samuraiJack": { "name": "ساموراي جاك", "description": "مظهر فني للغاية من النور والظلام والشرف." },
            "spiderVerse": { "name": "عالم العنكبوت", "description": "أسلوب فني كوميدي مشوش بألوان نابضة بالحياة ومنزاحة." },
            "futurama": { "name": "فيوتشوراما", "description": "عالم المستقبل القديم لشركة بلانيت إكسبرس." },
            "spiritedAway": { "name": "المخطوفة", "description": "العالم الساحر والغامض لحمام الأرواح." },
            "akiraNeoTokyo": { "name": "أكيرا: نيو-طوكيو", "description": "عالم السايبربانك المتفجر لنيو-طوكيو في الليل." },
            "ghostInTheShell": { "name": "شبح في الصدفة", "description": "مستقبل سيبراني حزين بألوان رمادية حضرية وسماوية." },
            "falloutVault": { "name": "ملجأ فال أوت", "description": "الأزرق والأصفر العملي لملجأ فولت-تيك." },
            "darkSoulsFirelink": { "name": "دارك سولز: فايرلينك", "description": "الجمر المحتضر والحجر الباهت لعالم مقفر." },
            "bloodborneYharnam": { "name": "بلودبورن: يارنام", "description": "شوارع قوطية موبوءة بالوحوش تحت قمر شاحب." },
            "starcraftProtoss": { "name": "ستاركرافت: بروتوس", "description": "تقنية أيور المتقدمة مع طاقة السيونيك." },
            "starcraftZerg": { "name": "ستاركرافت: زيرغ", "description": "مظهر عضوي متطور للسرب." },
            "tronLegacy": { "name": "ترون: الإرث", "description": "حدود رقمية من دراجات ضوئية متوهجة على شبكة مظلمة." },
            "hadesUnderworld": { "name": "هيديس: العالم السفلي", "description": "تصوير فني كوميدي للعالم السفلي اليوناني." },
            "stardewValley": { "name": "وادي ستارديو", "description": "السحر الدافئ والريفي لحياة زراعية هادئة." },
            "controlFbc": { "name": "كونترول: FBC", "description": "الهندسة المعمارية الوحشية الصارخة لأقدم منزل." },
            "deathStranding": { "name": "ديث ستراندنغ", "description": "عالم مقفر وجميل من الأخضر والرمادي والتكنولوجيا." },
            "portalAperture": { "name": "بورتال: أبرتشر", "description": "مختبرات أبرتشر ساينس النظيفة والمعقمة والخطرة." },
            "finalFantasyViiMidgar": { "name": "فاينل فانتسي 7: ميدغار", "description": "مدينة صناعية مظلمة تعمل بطاقة الماكو المتوهجة." },
            "animalCrossing": { "name": "أنيمال كروسينغ", "description": "مظهر ودود ولطيف لحياة جزيرة هادئة." },
            "eldenRingCaelid": { "name": "إلدن رينج: كايليد", "description": "منظر طبيعي موبوء وخطير يستهلكه العفن القرمزي." },
            "wowHorde": { "name": "ووركرافت: الهورد", "description": "القوة الوحشية وشرف الهورد. لوك'تار أوغار!" },
            "wowAlliance": { "name": "ووركرافت: التحالف", "description": "التقاليد النبيلة وفخر التحالف. من أجل ستورمويند!" },
            "houseStark": { "name": "آل ستارك", "description": "الشمال البارد والشريف. الشتاء قادم." },
            "houseLannister": { "name": "آل لانستر", "description": "قرمزي غني وذهبي. اللانستر دائماً يسدد ديونه." },
            "houseTargaryen": { "name": "آل تارغيريان", "description": "أسود وأحمر التنين. نار ودم." },
            "nineteenEightyFourIngsoc": { "name": "1984: إنجسوك", "description": "مظهر قمعي ووحشي. الأخ الأكبر يراقبك." },
            "duneFremen": { "name": "كثيب: الفرمِن", "description": "الصحراء العميقة، وبدلات التقطير، وعيون إباد الزرقاء." },
            "rivendell": { "name": "ريفنديل", "description": "جمال أثيري خريفي لملاذ الإلف." },
            "mordor": { "name": "موردور", "description": "أرض الظل والنار المظلمة والرمادية. لا يمكن للمرء أن يسير فيها ببساطة." },
            "renaissancePainting": { "name": "لوحة من عصر النهضة", "description": "الألوان الغنية والعميقة لتحفة زيتية." },
            "sovietConstructivism": { "name": "البنائية السوفيتية", "description": "مظهر هندسي جريء من الأحمر والبيج والأسود." },
            "victorianGaslight": { "name": "ضوء غاز فيكتوري", "description": "الأجواء الغامضة والسخامية لشارع لندني مضاء بالغاز." },
            "ageOfEnlightenment": { "name": "عصر التنوير", "description": "الأناقة العقلانية للعلم والفلسفة." },
            "shogunEdo": { "name": "شوغون: فترة إيدو", "description": "الأناقة المنضبطة للورنيش والحرير والفولاذ." },
            "aztecEmpire": { "name": "إمبراطورية الأزتك", "description": "فيروز ويشم وذهب نابض بالحياة من عالم أمريكا الوسطى." },
            "ageOfSail": { "name": "عصر الشراع", "description": "مغامرة أعالي البحار بالأزرق البحري والنحاس." },
            "bauhaus": { "name": "باوهاوس", "description": "مظهر وظيفي وهندسي من الألوان الأساسية." },
            "ukiyoE": { "name": "أوكييو-إه", "description": "العالم العائم للمطبوعات الخشبية اليابانية." },
            "artNouveau": { "name": "آرت نوفو", "description": "خطوط عضوية ومتدفقة مع الأخضر والذهبي والليلكي." },
            "suprematism": { "name": "التفوقية", "description": "مظهر هندسي صارخ للشعور الفني الخالص." },
            "acidJazz": { "name": "آسيد جاز", "description": "مظهر رائع وهادئ مع البرتقالي والبنفسجي والأزرق المخضر." },
            "lofiBeats": { "name": "موسيقى لو-فاي", "description": "مظهر دافئ ومريح للدراسة أو النوم أو الاسترخاء." },
            "blackMetal": { "name": "بلاك ميتال", "description": "مظهر خام وعالي التباين من الأسود والأبيض المتجمد." },
            "synthwave84": { "name": "سينثويف 84", "description": "مظهر غارق في النيون للموسيقى الإلكترونية في الثمانينيات." },
            "wabiSabi": { "name": "وابي-سابي", "description": "مظهر هادئ يحتفي بجمال النقص." },
            "goldenRatio": { "name": "النسبة الذهبية", "description": "مظهر متناغم يعتمد على النسبة الإلهية." },
            "artDecoDark": { "name": "آرت ديكو داكن", "description": "هندسة الآرت ديكو الأنيقة لبيئة مظلمة." },
            "hamQadamLight": { "name": "همقدم فاتح", "description": "مظهر دافئ وجذاب يرمز إلى الرفقة." },
            "hamQadamDark": { "name": "همقدم داكن", "description": "مظهر عميق ومريح لرفيق سفر موثوق به." },
            "massEffectCerberus": { "name": "ماس إيفكت: سيربيروس", "description": "الجمالية الأنيقة والتقنية العالية للمنظمة المؤيدة للبشر." },
            "warhammer40kImperium": { "name": "وارهامر 40k: الإمبراطورية", "description": "الظلام القوطي القاتم للمستقبل البعيد." },
            "solarpunk": { "name": "سولاربانك", "description": "مستقبل متفائل من التكنولوجيا الخضراء والنحاس والطبيعة." },
            "lunarpunk": { "name": "لوناربانك", "description": "مستقبل مظلم وغامض مع الإضاءة الحيوية والفضة." },
            "glassmorphism": { "name": "التزجيج", "description": "مظهر عصري وشفاف يحاكي الزجاج المصنفر." },
            "claymorphism": { "name": "التطيين", "description": "مظهر ثلاثي الأبعاد ناعم وودود مع عناصر طينية منفوشة." },
            "darkMatterEngine": { "name": "محرك المادة المظلمة", "description": "مظهر مستقبلي يعمل بالطاقة الغريبة والفيزياء المجهولة." },
            "holographicInterface": { "name": "واجهة هولوغرافية", "description": "مظهر شبه شفاف مع عناصر متوهجة ومستقبلية." },
            "brutalistWeb": { "name": "ويب وحشي", "description": "مظهر خام وغير منمق يركز على الوظيفة الخالصة." },
            "chaosTheory": { "name": "نظرية الفوضى", "description": "مظهر لا يمكن التنبؤ به حيث ينبثق النظام من الفوضى." },
            "tesseract": { "name": "تيسراكت", "description": "مظهر محير للعقل مستوحى من الأبعاد العليا." },
            "thunderstorm": { "name": "عاصفة رعدية", "description": "غيوم داكنة وعاصفة مع ومضات من البرق." },
            "firstSnow": { "name": "أول ثلج", "description": "مظهر نظيف وهادئ يجسد سلام تساقط الثلج." },
            "denseFog": { "name": "ضباب كثيف", "description": "مظهر غامض منخفض التباين حيث تكون الأشكال غير واضحة." },
            "serenity": { "name": "سكينة", "description": "مظهر هادئ ومسالم بألوان ناعمة وباهتة." },
            "melancholy": { "name": "سوداوية", "description": "مظهر هادئ وكئيب ليوم ممطر من التأمل." },
            "blacklightParty": { "name": "حفلة الضوء الأسود", "description": "مظهر داكن مع لمسات نيون فلورية نابضة بالحياة." },
            "oldLibrary": { "name": "مكتبة قديمة", "description": "الأجواء المريحة والهادئة للكتب الجلدية والورق القديم." },
            "quantumFoam": { "name": "رغوة الكم", "description": "مظهر داكن وصاخب مع جسيمات نابضة بالحياة وعابرة." },
            "flowState": { "name": "حالة التدفق", "description": "مظهر عميق ومركّز للإنتاجية والتركيز." },
            "sushiNigiri": { "name": "سوشي نيغيري", "description": "مظهر نظيف ومنعش مستوحى من ألوان السوشي." },
            "absinthe": { "name": "الأفسنتين", "description": "عالم غامض وبوهيمي للجنية الخضراء." },
            "myceliumNetwork": { "name": "شبكة الميسيليوم", "description": "مظهر عضوي وداكن مع خطوط متوهجة ومترابطة." },
            "espressoDoppio": { "name": "إسبرسو دوبيو", "description": "التجربة الغنية والمكثفة لجرعة مثالية من الإسبرسو." },
            "auroraBorealis": { "name": "الشفق القطبي", "description": "سماء مظلمة تضيئها ستائر من الضوء المتلألئ." },
            "canyonlands": { "name": "أرض الأخاديد", "description": "الصخور الحمراء المتدرجة وسماء الصحراء الزرقاء الشاسعة." },
            "geodeCrystal": { "name": "بلورة الجيود", "description": "جمال بلوري من الجمشت والكوارتز والعقيق." },
            "autumnEquinox": { "name": "اعتدال خريفي", "description": "مظهر متوازن من ألوان الخريف الدافئة وأزرق السماء البارد." },
            "deepRainforest": { "name": "غابة مطيرة عميقة", "description": "مظهر داكن ومورق مع نباتات نابضة بالحياة وأسرار خفية." },
            "skiLodge": { "name": "نزل تزلج", "description": "الدفء المريح لنزل خشبي في منظر طبيعي ثلجي." },
            "savannahSunset": { "name": "غروب السافانا", "description": "البرتقالي الناري والبنفسجي العميق لغروب شمس أفريقي." },
            "neapolitan": { "name": "نابولي", "description": "مزيج لذيذ من الشوكولاتة والفانيليا والفراولة." },
            "cognitiveDissonance": { "name": "تنافر معرفي", "description": "مظهر مزعج بصريًا بألوان متضاربة ولكنها متعمدة." },
            "lucidDream": { "name": "حلم واضح", "description": "مظهر أثيري وسريالي بألوان باستيل متغيرة." },
            "nostalgia": { "name": "حنين", "description": "مظهر دافئ وباهت كذكرى من ظهيرة صيفية." },
            "zenith": { "name": "السمت", "description": "مظهر مشرق ومتجدد الهواء يمثل أعلى نقطة للشمس." },
            "nadir": { "name": "الحضيض", "description": "مظهر عميق ومظلم يمثل أدنى نقطة في الهاوية." },
            "chiaroscuro": { "name": "كياروسكورو", "description": "مظهر درامي عالي التباين من الظلال العميقة والضوء المركز." },
            "dystopianMetropolis": { "name": "مدينة ديستوبية", "description": "مظهر قذر ومضاء بالنيون لمستقبل ممطر وقمعي." },
            "bloodMoon": { "name": "القمر الدموي", "description": "مظهر مشؤوم ومظلم تحت الضوء الغريب لقمر قرمزي." },
            "steampunkAirship": { "name": "منطاد ستيم بانك", "description": "مظهر من النحاس والماهوجني والقماش يبحر بين الغيوم." },
            "cybernetics": { "name": "السيبرانية", "description": "مظهر من الكروم المصقول وألياف الكربون وأسلاك LED المتوهجة." },
            "fairyGrotto": { "name": "كهف الجنيات", "description": "كهف سحري خفي به فطر متوهج وبرك مقمرة." },
            "scorchingSun": { "name": "شمس حارقة", "description": "مظهر ساطع وباهت يستحضر شدة شمس الصحراء." }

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

            "personal": "شخصي",

            management: "مدیریت",
            focus: "تمرکز",

            "lock": "قفل الشريط الجانبي",
            "unlock": "إلغاء قفل الشريط الجانبي",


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




            forgotPasswordLink: "هل نسيت كلمة المرور؟",
            orSignUpWith: "أو سجل باستخدام",
            signInWith: "تسجيل الدخول باستخدام",
            rememberedPassword: "هل تذكرت كلمة مرورك؟",
            backToLogin: "العودة إلى تسجيل الدخول",
            sendResetLink: "إرسال رابط إعادة التعيين",
            emailSentTitle: "تم إرسال البريد الإلكتروني!",
            emailSentDescription: "إذا كان البريد الإلكتروني صحيحًا، فقد تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الوارد.",
            resetPasswordInstruction: "أدخل كلمة المرور الجديدة أدناه.",
            newPasswordPlaceholder: "كلمة المرور الجديدة",
            confirmPasswordPlaceholder: "تأكيد كلمة المرور الجديدة",
            resetPasswordButton: "تغيير كلمة المرور",
            resetPasswordSuccessTitle: "تم تغيير كلمة المرور!",
            resetPasswordSuccessDesc: "تم تغيير كلمة المرور بنجاح. يمكنك الآن تسجيل الدخول بكلمة المرور الجديدة.",
            telegramRegisterInfo: "لإكمال التسجيل عبر تلجرام، يرجى ملء الحقول أدناه.",
            resetPasswordSuccess: "تم إعادة تعيين كلمة المرور بنجاح.",
            // --- Errors ---
            errors: {
                noResetToken: "لم يتم العثور على رمز إعادة التعيين في الرابط.",
                passwordsDoNotMatch: "كلمتا المرور غير متطابقتين.",
                invalidResetToken: "رمز إعادة التعيين غير صالح أو انتهت صلاحيته.",
                genericResetError: "حدث خطأ أثناء إعادة تعيين كلمة المرور.",
                oauthFailed: 'فشل المصادقة عبر الخدمة الخارجية. يرجى المحاولة مرة أخرى.',// For ar
                "telegramConnectFailed": "فشل ربط حساب التلجرام. قد يكون الرمز غير صالح أو منتهي الصلاحية. يرجى المحاولة مرة أخرى.",
                "invalidCredentials": "البريد الإلكتروني أو كلمة المرور غير صالحة.",
                "registrationFailed": "فشل التسجيل. يرجى المحاولة مرة أخرى لاحقاً.",
            },

            forgotPasswordInstruction: "أدخل عنوان البريد الإلكتروني لحسابك.",
            joinSuccessTitle: "تم إرسال الطلب!",
            joinSuccessDescription: "لقد تم تقديم طلبك بنجاح. سوف نتصل بك بعد مراجعته.",
            backToHome: "العودة إلى الصفحة الرئيسية",


            "connectTelegramTitle": "تسجيل الدخول لربط حساب التلجرام",
            "telegramConnectSuccess": "تم ربط حساب التلجرام بنجاح!",

            "pleaseLogin": "يرجى تسجيل الدخول للمتابعة."
        },

        // Header & User Menu
        header: {
            openMenu: "فتح القائمة الجانبية",
            notifications: "عرض الإشعارات",
        },

        // Proposal & Docs Pages
        proposalPage: {
            addNewSection: 'إضافة قسم جديد',
            teamIntroTitle: 'تعرف على فريق المشروع',
            joinSectionTitle: 'هل أنت مهتم بالتعاون؟',
            joinSectionDesc: 'نبحث دائمًا عن الموهوبين للانضمام إلى فرق همقدم. إذا كانت رؤيتنا تروق لك، فقدم طلبك.',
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


            "description": "مركزك الرئيسي للمحادثات والإعلانات واستطلاعات الرأي.",
            "loadingConversations": "جاري تحميل المحادثات...",
            "conversationsTitle": "المحادثات",
            "newConversation": "محادثة جديدة",
            "selectConversationHint": "اختر محادثة من القائمة لبدء المراسلة.",
            "recording": "يتم تسجيل الصوت...",
        },

        errors: {
            '404': {
                title: "الصفحة غير موجودة",
                description: "عذراً، لم نتمكن من العثور على الصفحة التي تبحث عنها.",
                ctaButton: "العودة إلى لوحة التحكم"
            },
            "fetchDashboardFailed": "تعذر تحميل بيانات لوحة التحكم. يرجى المحاولة مرة أخرى في وقت لاحق.",
            "fetchTasksFailed": "فشل في جلب المهام.",

            "fieldRequired": "هذا الحقل مطلوب",
            "handleTaken": "هذا الاسم محجوز بالفعل.",
            "missingReservationToken": "رمز حجز الرحلة مفقود. يرجى الرجوع.",
            "formSubmitFailed": "فشل إرسال النموذج. يرجى المحاولة مرة أخرى.",


            "passwordTooShort": "يجب أن تكون كلمة المرور 8 أحرف على الأقل"
        },

        joinPage: {
            formTitle: "انضم إلى فريقنا",
            fullName: "الاسم الكامل",
            contactInfo: "معلومات الاتصال (بريد إلكتروني أو معرف تلجرام)",
            skillsPlaceholder: "مهاراتك (مثال: React, Node.js, Figma)",
            yourMessage: "رسالتك (اختياري)",
            submitRequest: "إرسال الطلب"
        },

        "workflow": {
            "newTask": "مهمة جديدة",
            "myTasks": "مهامي",
            "futureTasks": "المهام المستقبلية",
            "pastTasks": "المهام المنجزة",
            "noTasksForPeriod": "لم يتم العثور على مهام لهذه الفترة.",
            "pastAchievements": "الإنجازات السابقة",
            "noItemsForDay": "لا توجد عناصر لهذا اليوم.",
            "noItemsForPeriod": "لا توجد عناصر لهذه الفترة الزمنية.",
            "daily": "يومي",
            "weekly": "أسبوعي",
            "monthly": "شهري",
            "goToToday": "اذهب إلى اليوم",
            "weekEndingOn": "الأسبوع المنتهي في {date}",

            "description": "سافر عبر الزمن وشاهد مهامك وإنجازاتك في لمحة.",


            "hubSubtitle": "أدر جميع مهامك ومشاريعك وجداولك الزمنية في مكان واحد.",
            "view": {
                "board": "اللوحة",
                "list": "القائمة",
                "timeline": "الخط الزمني",
                "gantt": "جانت",
                "travel": "السفر عبر الزمن"
            },
            "timeTravel": "السفر عبر الزمن"
        },
        "collaboration": {
            "hubSubtitle": "اشعر بنبض فريقك وابق على اطلاع بآخر الأنشطة.",
            "feed": {
                "newMemberJoined": "انضم {user} إلى فريق «{teamName}».",
                "welcome": "أهلاً بك!",
                "newPostBy": "تم نشر منشور جديد بواسطة {user}.",
                "newKudos": "قدم {giver} ثناءً لـ {receiver}!",
                "sections": {
                    "teamActivities": "أنشطة الفريق",
                    "projectNews": "أخبار المشروع"
                }
            },

            "creator": {
                "placeholder": "ماذا يدور في ذهنك يا همقدم؟",
                "addImage": "إضافة صورة",
                "addPoll": "إنشاء استطلاع",
                "mentionTeam": "إشارة إلى فريق"
            },
            "filters": {
                "title": "الفلاتر",
                "all": "كل الأنشطة",
                "myTeam": "فريقي",
                "mentions": "الإشارات إلي",
                "posts": "المنشورات والمستندات"
            },
            "events": {
                "title": "الأحداث القادمة"
            }
        },
        "placeholders": {
            "underConstructionTitle": "هذه المساحة قيد الإنشاء",
            "collaborationHubDesc": "سيكون هذا هو مركز تفاعلاتك وأحداثك وأنشطتك الاجتماعية.",
            "workflowHubDesc": "قريباً ستتمكن من السفر عبر الزمن هنا وإدارة جميع مهام سير عملك."
        },

        "actions": {
            "cancel": "إلغاء",
            "save": "حفظ التغييرات",
            "edit": "تعديل",
            "view": "عرض",
            "updatePassword": "تحديث كلمة المرور",
            "viewDetails": "عرض التفاصيل",
            "viewAll": "عرض الكل",

            "createProject": "إنشاء مشروع",
            "submitExpense": "تسجيل نفقة",
            "sendProposal": "إرسال الاقتراح",
            "createTeam": "إنشاء فريق",
            "search": "بحث...",

            "post": "نشر"

        },
        "profilePage": {
            "noLinks": "لم تتم إضافة أي روابط.",
            "addLink": "إضافة رابط",
            "publicProfile": "الملف الشخصي العام",
            "accountSettings": "إعدادات الحساب",
            "dangerZone": "منطقة الخطر",
            "bio": "السيرة الذاتية",
            "noBio": "لم يتم تعيين سيرة ذاتية.",
            "skills": "المهارات",
            "noSkills": "لم تتم إضافة أي مهارات.",
            "addSkillPlaceholder": "أضف مهارة واضغط على Enter...",
            "socialLinks": "روابط اجتماعية",
            "linkPlaceholder": "رابط إلى",
            "notSet": "لم يتم التعيين",
            "accountSettingsDesc": "إدارة تفاصيل حسابك الخاص والأمان.",
            "dangerZoneDesc": "كن حذرًا، هذه الإجراءات دائمة ولا يمكن التراجع عنها.",
            "deleteAccount": "حذف حسابي",
            "updateSuccess": "تم تحديث الملف الشخصي بنجاح!",
            "updateError": "فشل تحديث الملف الشخصي.",

            "description": "إدارة ملفك الشخصي العام وحسابك وإعدادات الخصوصية.",


            "bioPlaceholder": "أخبرنا قليلاً عن نفسك...",
            "avatarUpdateSuccess": "تم تحديث الصورة الرمزية بنجاح!",
            "stats": {
                "tasksCompleted": "المهام المنجزة",
                "projectContributions": "مساهمات المشاريع",
                "kudosPoints": "نقاط Kudos"
            }
        },
        "entity": {
            "user": "مستخدم",
            "project": "مشروع",
            "team": "فريق",
            "task": "مهمة",
            "organization": "منظمة"
        },

        "events": {
            "createNew": "إنشاء فعالية جديدة",
            "today": "اليوم",
            "allDay": "طوال اليوم",
            "previous": "السابق",
            "next": "التالي",
            "date": "التاريخ",
            "time": "الوقت",
            "event": "فعالية",
            "noEventsInRange": "لا توجد فعاليات في هذا النطاق الزمني.",
            "view": {
                "month": "شهر",
                "week": "أسبوع",
                "day": "يوم",
                "agenda": "أجندة"
            },
            "mock": {
                "sprintPlanning": "اجتماع تخطيط السباق",
                "weeklyDemo": "العرض الأسبوعي للعميل",
                "alphaDeadline": "الموعد النهائي لإصدار ألفا",
                "clientMeeting": "اجتماع العميل"
            },
        },
        "analysis": {
            "completedTasks": "المهام المكتملة",
            "activeTasks": "المهام النشطة",
            "budgetUsed": "الميزانية المستخدمة",
            "teamSatisfaction": "رضا الفريق",
            "loading": "جاري تحميل بيانات التحليلات...",
            "teamPerformance": "نظرة عامة على أداء الفريق",
            "tasksByStatus": "المهام حسب الحالة"
        },
        "users": {
            "sara": "سارة",
            "ali": "علي",
            "maryam": "مريم",
            "reza": "رضا"
        },
        "tasks": {
            "status": {
                "todo": "قيد التنفيذ",
                "inProgress": "قيد التقدم",
                "done": "مكتمل",
                "backlog": "قائمة المهام"
            },


            "titleLabel": "عنوان المهمة",
            "titlePlaceholder": "مثال: تصميم الصفحة الرئيسية...",
            "assigneeLabel": "المسؤول",
            "noAssignee": "غير معين",
            "unassign": "إلغاء التعيين",
            "priorityLabel": "الأولوية",
            "createTask": "إنشاء مهمة",
            "statusLabel": "الحالة",
            "all": "الكل",
            "actionsLabel": "الإجراءات"
        },

        "board": {
            "newTask": "مهمة جديدة",
            "loading": "جاري تحميل المهام...",
            "unassigned": "غير معين",
            "noDueDate": "لا يوجد تاريخ استحقاق",
            "status": {
                "TODO": "المهام المطلوبة",
                "IN_PROGRESS": "قيد التنفيذ",
                "IN_REVIEW": "قيد المراجعة",
                "DONE": "مكتمل"
            },
            "priority": {
                "HIGH": "عالية",
                "MEDIUM": "متوسطة",
                "LOW": "منخفضة"
            },
        },

        "timelines": {
            "new": "خط زمني جديد",
            "visibleTimelines": "الخطوط الزمنية المرئية",
            "zoom": {
                "day": "يوم",
                "week": "أسبوع",
                "month": "شهر",
                "year": "سنة"
            }
        },

        "settingsPage": {
            "tabs": {
                "profile": "الملف الشخصي العام",
                "account": "الحساب",
                "dangerZone": "منطقة الخطر"
            },
            "profile": {
                "title": "المعلومات العامة",
                "description": "سيتم عرض هذه المعلومات بشكل عام في ملفك الشخصي."
            },
            "account": {
                "changePassword": {
                    "title": "تغيير كلمة المرور",
                    "description": "لأمان أفضل، يوصى بتغيير كلمة المرور بشكل دوري.",
                    "current": "كلمة المرور الحالية",
                    "new": "كلمة المرور الجديدة",
                    "confirm": "تأكيد كلمة المرور الجديدة",
                },
                "preferences": {
                    "title": "التفضيلات",
                    "description": "غير لغة ومظهر المنصة حسب رغبتك.",
                    "language": "اللغة",
                    "theme": "المظهر",
                },

                "sectionTitle": "الحساب",
                "profileDescription": "قم بإدارة حضورك العام ومهاراتك وسيرتك الذاتية.",
                "manageProfileButton": "إدارة الملف الشخصي"
            },
            "danger": {
                "title": "منطقة الخطر",
                "description": "الإجراءات في هذا القسم لا يمكن التراجع عنها. يرجى المتابعة بحذر شديد.",
                "confirmationPrompt": "للتأكيد، يرجى كتابة اسم المستخدم الخاص بك",
                "confirmationPrompt2": "في المربع أدناه.",
                "deleteButton": "أنا أحذف حسابي بشكل دائم",
            },

            "description": "خصص تجربتك، وقم بإدارة الإشعارات، والمزيد.",
            "appearance": {
                "sectionTitle": "المظهر"
            },
            "theme": {
                "title": "السمة",
                "description": "اختر بين السمة الفاتحة، الداكنة، أو الافتراضية للنظام.",
                "customizeTitle": "تخصيص السمة",
                "customizeDescription": "اضبط نظام الألوان الخاص بك ليتناسب مع أسلوبك.",
                "customizeButton": "تخصيص"
            },
            "language": {
                "sectionTitle": "اللغة والمنطقة",
                "title": "لغة الواجهة",
                "description": "اختر لغتك المفضلة للتطبيق."
            },
            "notifications": {
                "sectionTitle": "الإشعارات",
                "emailTitle": "إشعارات البريد الإلكتروني",
                "emailDescription": "استقبل الملخصات والتحديثات الهامة عبر البريد الإلكتروني.",
                "inAppTitle": "الإشعارات داخل التطبيق",
                "inAppDescription": "احصل على تنبيهات فورية داخل منصة همقدم."
            },
        },


        "dashboard": {
            "projectSummary": {
                "title": "ملخص المشاريع",
                "noProjects": "لم يتم العثور على مشاريع نشطة."
            },
            "greetings": {
                "morning": "صباح الخير،",
                "afternoon": "مساء الخير،",
                "evening": "مساء الخير،"
            },
            "tagline": "أهلاً بك في قمرة القيادة الخاصة بك. ابدأ يومك بتركيز.",
            "quickAccess": {
                "newTask": "مهمة جديدة",
                "newPost": "منشور جديد",
                "timelines": "عرض الخطوط الزمنية"
            },
            "myDay": {
                "title": "يومي",
                "tasks": "مهام اليوم",
                "events": "أحداث اليوم",
                "noTasks": "لا توجد مهام لهذا اليوم. استمتع!",
                "noEvents": "لا توجد أحداث مجدولة لهذا اليوم."
            },
            "activityFeed": {
                "title": "موجز الأنشطة",
                "placeholder": "سيتم عرض أحدث أنشطة الفريق هنا.",
                "teamActivity": "نشاطات الفريق"

            },



            "actionItems": {
                "title": "في انتظار إجراء منك",
                "noItems": "لا توجد بنود تتطلب إجراءً. كل شيء على ما يرام!"
            },
            "myActivity": {
                "title": "نشاطي الأخير",
                "noActivity": "ليس لديك أي نشاط حديث لعرضه."
            },
            "notifications": {
                "title": "أحدث الإشعارات",
                "noNotifications": "ليس لديك إشعارات غير مقروءة. أنت على اطلاع دائم!"
            }

        },


        // Inside the 'ar' object:
        partnerships: {
            title: 'الشراكات',
            description: 'إدارة اتفاقياتك الرسمية ومشاريعك المشتركة.',
            createButton: 'شراكة جديدة',
            status: 'الحالة',
            partner: 'الشريك',
            venture: 'المشروع المشترك',
            equity: 'الحصة',
            viewDetails: 'عرض التفاصيل',
            accept: 'قبول',
            reject: 'رفض',
            noPartnerships: 'لم يتم العثور على شراكات.',
            statusValues: {
                PENDING: 'قيد الانتظار',
                ACTIVE: 'نشط',
                COMPLETED: 'مكتمل',
                REJECTED: 'مرفوض'
            },


            "newPartnershipTitle": "اقتراح شراكة جديدة",
            "partnerNameLabel": "اسم الشريك (فريق أو مشروع)",
            "partnerNamePlaceholder": "مثال: فريق جاما",
            "proposalLabel": "نص الاقتراح (اختياري)",
            "proposalPlaceholder": "وصف موجز لأهداف الشراكة...",
        },




        legal_privacy: {
            title: 'سياسة الخصوصية',
            last_updated: 'آخر تحديث: ٢٥ أغسطس ٢٠٢٥',
            introduction: 'مرحبًا بك في هم قدم! تشرح سياسة الخصوصية هذه كيف نقوم بجمع واستخدام والكشف عن معلوماتك عند استخدامك لمنصة إدارة العمل التعاوني الخاصة بنا ("الخدمة").',
            sections: {
                1: {
                    title: '١. المعلومات التي نجمعها',
                    content: `نقوم بجمع المعلومات التي تقدمها لنا مباشرة، ومعلومات من أطراف ثالثة، ومعلومات نجمعها تلقائيًا.
            <br/><br/><strong>أ. المعلومات التي تقدمها لنا:</strong><br/>
            - <strong>معلومات الحساب:</strong> عند التسجيل، نجمع اسمك الكامل وعنوان بريدك الإلكتروني وكلمة المرور.<br/>
            - <strong>معلومات الملف الشخصي:</strong> يمكنك اختيار تقديم معلومات إضافية مثل السيرة الذاتية وصورة الملف الشخصي وقائمة المهارات.<br/>
            - <strong>المحتوى الذي ينشئه المستخدم:</strong> نجمع المحتوى الذي تنشئه في الخدمة، بما في ذلك المشاريع والمهام والمنشورات والتعليقات والرسائل.<br/>
            - [cite_start]<strong>المعلومات المالية:</strong> إذا كنت تستخدم ميزاتنا المالية، فإننا نجمع معلومات حول الميزانيات والنفقات [cite: 531-532].<br/>
            - [cite_start]<strong>التقييمات والتقارير:</strong> نجمع المعلومات التي تقدمها من خلال سجلات العمل واستطلاعات الفريق [cite: 544-545].<br/>
            - <strong>الاتصالات:</strong> إذا اتصلت بنا مباشرة، فقد نتلقى معلومات إضافية.<br/><br/>
            <strong>ب. معلومات من أطراف ثالثة:</strong><br/>
            - <strong>تسجيل الدخول الاجتماعي:</strong> إذا قمت بتسجيل الدخول باستخدام خدمة تابعة لجهة خارجية (مثل Google أو GitHub)، فسنتلقى معلومات مثل اسمك وبريدك الإلكتروني من تلك الخدمة.<br/><br/>
            <strong>ج. المعلومات التي نجمعها تلقائيًا:</strong><br/>
            - <strong>بيانات السجل والاستخدام:</strong> نجمع معلومات حول كيفية استخدامك للخدمة، بما في ذلك عنوان IP ونوع المتصفح والصفحات التي تمت زيارتها.<br/>
            - <strong>ملفات تعريف الارتباط:</strong> نستخدم ملفات تعريف الارتباط لتشغيل وتحسين تجربتك على الخدمة.`
                },
                2: {
                    title: '٢. كيف نستخدم معلوماتك',
                    content: 'نحن نستخدم المعلومات التي نجمعها لتوفير الخدمة وصيانتها وتحسينها، وإدارة حسابك، والتواصل معك، وتخصيص تجربتك، ومنع الأنشطة غير القانونية.'
                },
                3: {
                    title: '٣. كيف نشارك معلوماتك',
                    content: 'قد تتم مشاركة معلوماتك مع مستخدمين آخرين (في مساحات العمل المشتركة)، ومقدمي خدمات من جهات خارجية (مثل مضيفي السحابة)، إذا اقتضى القانون ذلك، أو أثناء نقل الأعمال.'
                },
                4: {
                    title: '٤. أمن البيانات',
                    content: 'نحن ننفذ تدابير أمنية معقولة لحماية معلوماتك. ومع ذلك، لا يوجد نظام أمني منيع.'
                },
                5: {
                    title: '٥. حقوقك وخياراتك',
                    content: 'قد يكون لديك حقوق مثل الوصول إلى بياناتك الشخصية أو تصحيحها أو حذفها. يمكنك إدارة معلومات ملفك الشخصي من إعدادات حسابك.'
                },
                6: {
                    title: '٦. اتصل بنا',
                    content: 'إذا كانت لديك أي أسئلة حول سياسة الخصوصية هذه، فيرجى الاتصال بنا على [البريد الإلكتروني للاتصال].'
                }
            }
        },
        legal_terms: {
            title: 'شروط الخدمة',
            last_updated: 'آخر تحديث: ٢٥ أغسطس ٢٠٢٥',
            introduction: 'يرجى قراءة شروط الخدمة هذه ("الشروط") بعناية قبل استخدام منصة هم قدم ("الخدمة"). إن وصولك إلى الخدمة واستخدامها مشروط بقبولك لهذه الشروط والامتثال لها.',
            sections: {
                1: {
                    title: '١. الحسابات',
                    content: 'عند إنشاء حساب، فإنك تضمن أن المعلومات التي تقدمها دقيقة وكاملة وحديثة. أنت مسؤول عن حماية كلمة المرور الخاصة بك وجميع الأنشطة التي تتم تحت حسابك.'
                },
                2: {
                    title: '٢. المحتوى الذي ينشئه المستخدم',
                    content: 'أنت تحتفظ بملكية كل المحتوى الذي تنشئه على الخدمة ("محتوى المستخدم"). من خلال توفير محتوى المستخدم، فإنك تمنحنا ترخيصًا عالميًا وغير حصري لاستضافة وتخزين وعرض هذا المحتوى لغرض تشغيل الخدمة وتحسينها. أنت مسؤول عن المحتوى الخاص بك ويجب ألا تنشر مواد غير قانونية أو منتهكة لحقوق الغير.'
                },
                3: {
                    title: '٣. الاستخدام المقبول',
                    content: 'أنت توافق على عدم استخدام الخدمة لانتهاك أي قوانين أو التعدي على حقوق الملكية الفكرية للآخرين أو تحميل فيروسات برامج.'
                },
                4: {
                    title: '٤. الملكية الفكرية',
                    content: 'الخدمة ومحتواها الأصلي (باستثناء محتوى المستخدم) وميزاتها ووظائفها هي وستظل ملكية حصرية لنا ولمرخصينا.'
                },
                5: {
                    title: '٥. الإنهاء',
                    content: 'يجوز لنا إنهاء حسابك أو تعليقه لأي سبب، بما في ذلك خرق هذه الشروط، دون إشعار مسبق.'
                },
                6: {
                    title: '٦. إخلاء المسؤولية وتحديدها',
                    content: 'يتم توفير الخدمة "كما هي" و "حسب توفرها". نحن لا نضمن أنها ستكون دون انقطاع أو خالية من الأخطاء. لن نكون مسؤولين عن أي أضرار غير مباشرة أو عرضية أو تبعية تنشأ عن استخدامك للخدمة.'
                },
                7: {
                    title: '٧. التغييرات على الشروط',
                    content: 'نحن نحتفظ بالحق في تعديل هذه الشروط في أي وقت. سنوفر إشعارًا قبل 30 يومًا على الأقل من أي تغييرات جوهرية.'
                },
                8: {
                    title: '٨. اتصل بنا',
                    content: 'إذا كانت لديك أي أسئلة حول هذه الشروط، فيرجى الاتصال بنا على [البريد الإلكتروني للاتصال].'
                }
            }
        },



        "time": {
            "days": "أيام",
            "hours": "ساعات",
            "minutes": "دقائق",
            "seconds": "ثواني"
        },
        "forms": {
            "registration_title": "نموذج التسجيل في دورة هم‌آغاز",
            "registration_desc": "سجّل الآن لبدء مغامرتك في دورة هم‌آغاز.",
            "professionals_title": "طلب انضمام المحترفين في همقدم",
            "professionals_desc": " للانضمام إلى شبكة المحترفين لدينا، يرجى تعبئة النموذج أدناه.",
            "feedback_title": "نموذج الملاحظات",
            "feedback_desc": "تساعدنا ملاحظاتك على تحسين منصة همقدم.",
            "fullName": "الاسم الكامل",
            "email": "البريد الإلكتروني",
            "phoneNumber": "رقم الهاتف",
            "areaOfExpertise": "مجال التخصص",
            "yearsOfExperience": "سنوات الخبرة",
            "portfolioLink": "رابط معرض الأعمال (اختياري)",
            "feedbackType": "نوع الملاحظة",
            "feedbackMessage": "رسالتك",
            "submit": "إرسال النموذج",
            "submitSuccess": "تم إرسال النموذج بنجاح!",
            "feedbackType_bug": "الإبلاغ عن خطأ",
            "feedbackType_suggestion": "اقتراح",
            "feedbackType_general": "ملاحظات عامة",
            "admin_title": "النماذج المستلمة",
            "admin_select": "اختر نموذجًا لعرض بياناته",
            "admin_noSubmissions": "لم يتم تسجيل أي بيانات لهذا النموذج حتى الآن.",
            "admin_submittedBy": "أرسل بواسطة",
            "admin_anonymous": "مجهول",
            "admin_date": "تاريخ الإرسال",
            "back_to_course_page": "العودة إلى صفحة الدورة",
            "what_is_ham_aghaz": "ما هي دورة هم‌آغاز؟",
            "registration_not_started_title": "التسجيل لم يبدأ بعد",
            "registration_not_started_desc": "الوقت المتبقي حتى فتح باب التسجيل:",


            "password": "كلمة المرور",



            "chooseInterests": "اختر اهتماماتك",
            "chooseInterests_desc": "ما هي المجالات التي تهتم بها أكثر؟",
            "fillInfo": "معلومات الاتصال",
            "fillInfo_desc": "لإكمال التسجيل، نحتاج إلى بعض المعلومات الأساسية. رقم الهاتف اختياري ولكن نحتاج إلى وسيلة للتواصل معك.",
            "optional": "اختياري",
            "interest_frontend": "تطوير الواجهة الأمامية",
            "interest_backend": "تطوير الواجهة الخلفية",
            "interest_ml": "تعلم الآلة",
            "interest_infra": "البنية التحتية"
        },
        "ham_aghaz": {
            "title": "هم‌آغاز: بوابتك إلى عالم هم‌قدم",
            "subtitle": "هذا هو البرنامج الموسمي الحالي والخطوة الأولى للانضمام إلى منظومة <a href='/ham-qadam' class='text-primary'>هم‌قدم</a>. هنا، ستكتسب المهارات الأساسية للمشاريع الواقعية من خلال دورات عملية ومقسمة يقودها خبراء في هذا المجال.",
            "cta_register": "التسجيل في الدورات",
            "cta_professionals": "التعاون كمتخصص",
            "learning_paths": {
                "title": "دورات الموسم الحالي",
                "items": {
                    "ai": {
                        "title": "مقدمة في تعلم الآلة",
                        "icon": "BrainCircuit",
                        "description": "المدربون: مهرشاد أسدي، أميد أميني",
                        "courses": {
                            "0": { "title": "التعلم الخاضع للإشراف (Supervised) باستخدام Scikit-Learn", "details": "التصنيف، الانحدار، الضبط الدقيق، المعالجة المسبقة وخطوط الأنابيب." },
                            "1": { "title": "التعلم غير الخاضع للإشراف (Unsupervised)", "details": "تجميع البيانات (من K-Means إلى الخوارزميات المتقدمة)، تقليص الأبعاد (من PCA إلى t-SNE)." },
                            "2": { "title": "التعلم شبه الخاضع للإشراف (Semi-Supervised)", "details": "طريقة Wrapper، المعالجة المسبقة غير الخاضعة للإشراف، والطرق القائمة على التجميع." },
                            "3": { "title": "التعلم العميق (Deep Learning) مع التركيز على الشبكات العصبية", "details": "أساسيات الشبكات العصبية الاصطناعية، البنى الرئيسية (MLP, CNN, RNN)، والتحسين." },
                            "4": { "title": "التعلم المعزز (Reinforcement Learning) باستخدام Gymnasium", "details": "التعلم القائم على النموذج، والتعلم بدون نموذج، والاستراتيجيات المتقدمة." },
                            "5": { "title": "تعلم الآلة في العالم الحقيقي", "details": "تطبيقات في الخدمات المصرفية (كشف الاحتيال)، والطب (تشخيص الأمراض)، والأعمال (أنظمة التوصية)." }
                        }
                    },
                    "devops": {
                        "title": "مفاهيم أنظمة التشغيل وعالم لينكس (LPIC-1)",
                        "icon": "Container",
                        "description": "المدربون: أمير محمد شاهمرادي، عرفان صفري",
                        "courses": {
                            "0": { "title": "مفاهيم أنظمة التشغيل الأساسية", "details": "فهم المبادئ الأساسية التي تشغل جميع الحوسبة الحديثة." },
                            "1": { "title": "مهارات لينكس العملية", "details": "تعمق في بيئة لينكس، مع تغطية كاملة لمنهج LPIC-1 وما بعده." }
                        }
                    },
                    "web": {
                        "title": "تطوير الويب (Full-Stack)",
                        "icon": "Globe",
                        "description": "المدرب: مهدي قرباني",
                        "courses": {
                            "0": { "title": "مقدمة إلى أدوات تطوير الويب (DevTools)", "details": "إتقان أدوات المتصفح لتطوير وتصحيح أخطاء فعال." },
                            "1": { "title": "فهم أطر عمل الويب الحديثة", "details": "استكشاف بنية ومزايا أطر عمل الواجهات الأمامية والخلفية الحديثة." },
                            "2": { "title": "تصميم وتنفيذ واجهات برمجة التطبيقات (API)", "details": "تعلم تصميم وبناء واستهلاك واجهات برمجة التطبيقات من نوع RESTful و GraphQL." },
                            "3": { "title": "العمل مع قواعد البيانات ونمذجة البيانات", "details": "مهارات عملية لتصميم قواعد البيانات، كتابة الاستعلامات، واستخدام ORM." }
                        }
                    },
                    "software_engineering": {
                        "title": "هندسة البرمجيات والنظم",
                        "icon": "Server",
                        "description": "المدرب: مهديار أميدمقدمي",
                        "courses": {
                            "0": { "title": "مبادئ تصميم النظم القابلة للتوسع", "details": "تعلم المفاهيم الأساسية وراء تصميم أنظمة برمجية قوية وقابلة للتوسع." }
                        }
                    },
                    "data": {
                        "title": "هندسة وتحليل البيانات",
                        "icon": "Database",
                        "description": "المدرب: أمير فكاري | تفاصيل الدورة قريباً...",
                        "courses": {}
                    },
                    "product": {
                        "title": "إدارة المنتجات",
                        "icon": "SquareKanban",
                        "description": "المدرب: حسين نادري | تفاصيل الدورة قريباً...",
                        "courses": {}
                    },
                    "iot": {
                        "title": "الروبوتات وإنترنت الأشياء (IoT)",
                        "icon": "Bot",
                        "description": "المدرب: بارسا مترجم‌زاده | تفاصيل الدورة قريباً...",
                        "courses": {}
                    }
                }
            },
            "instructors": {
                "title": "المدربون والموجهون",
                "profiles": {
                    "0": { "name": "مهرشاد أسدي", "imageUrl": "https://ui-avatars.com/api/?name=mehrshad&background=8b5cf6&color=fff&bold=true" },
                    "1": { "name": "أميد أميني", "imageUrl": "https://ui-avatars.com/api/?name=omid&background=8b5cf6&color=fff&bold=true" },
                    "2": { "name": "أمير محمد شاهمرادي", "imageUrl": "https://ui-avatars.com/api/?name=amirmohammad&background=8b5cf6&color=fff&bold=true" },
                    "3": { "name": "عرفان صفري", "imageUrl": "https://ui-avatars.com/api/?name=erfan&background=8b5cf6&color=fff&bold=true" },
                    "4": { "name": "مهدي قرباني", "imageUrl": "https://ui-avatars.com/api/?name=mahdi&background=8b5cf6&color=fff&bold=true" },
                    "5": { "name": "مهديار أميدمقدمي", "imageUrl": "https://ui-avatars.com/api/?name=mahdiyar&background=8b5cf6&color=fff&bold=true" },
                    "6": { "name": "أمير فكاري", "imageUrl": "https://ui-avatars.com/api/?name=amir+fakari&background=8b5cf6&color=fff&bold=true" },
                    "7": { "name": "حسين نادري", "imageUrl": "https://ui-avatars.com/api/?name=hossein&background=8b5cf6&color=fff&bold=true" },
                    "8": { "name": "بارسا مترجم‌زاده", "imageUrl": "https://ui-avatars.com/api/?name=parsa&background=8b5cf6&color=fff&bold=true" }
                }
            },
            "faq": {
                "title": "الأسئلة الشائعة",
                "items": {
                    "0": { "q": "كيف تُعقد الجلسات؟", "a": "تُعقد الدورات افتراضيًا وعبر الإنترنت (غالبًا على Google Meet) وقد يتم تسجيلها. كلما أمكن، سننظم أيضًا لقاءات وجلسات حضورية." },
                    "1": { "q": "كم تستغرق كل وحدة دراسية؟", "a": "تختلف مدة كل وحدة. اعتمادًا على الموضوع، يمكن أن تستمر الجلسة من 45 دقيقة إلى 3 ساعات." },
                    "2": { "q": "هل يتم تقديم شهادة؟", "a": "نحن لا نقدم شهادة رسمية. الهدف الرئيسي هو اكتساب المهارات العملية وبناء سيرة ذاتية حقيقية. قد يتم منح شهادة مشاركة رمزية للحاضرين النشطين." },
                    "3": { "q": "هل يمكنني الانضمام إلى فرق مشاريع هم‌قدم بعد هذا البرنامج؟", "a": "نعم! برنامج هم‌آغاز هو المسار الأساسي للانضمام إلى فرق المشاريع المختلفة على منصة <a href='/ham-qadam' class='text-primary'>هم‌قدم</a>. سيتم دعوة الأفراد النشطين والمهرة للتعاون في مشاريع حقيقية." },
                    "4": { "q": "كيف يتم تقديم الدعم؟", "a": "يتم تقديم الدعم من خلال التواصل المباشر مع المدربين والموجهين، وكذلك من خلال ميزات المجتمع على منصة <a href='/ham-qadam' class='text-primary'>هم‌قدم</a> الرئيسية." }
                }
            }
        },
        "ham_qadam": {
            "title": "هم‌قدم: منصة للنمو والتعاون",
            "subtitle": "لا تمشِ طريقك وحيداً،\nكن رفيقنا في اكتشاف وبناء والتقدم في مسارك التخصصي.",
            "vision": {
                "title": "ما هي منصة هم‌قدم؟",
                "description": "في هم‌قدم، نساعد بعضنا البعض على النمو بشكل تدريجي وعملي من خلال تصميم وتطوير مسارات تعليمية في مجالات مثل Front-end، Back-end، DevOps، تعلم الآلة، والروبوتات. إنها منظومة إلكترونية تجمع الأفراد للعمل على مشاريع حقيقية وهادفة، لأننا نؤمن بأن أفضل طريقة للتعلم هي من خلال التطبيق العملي."
            },
            "programs": {
                "title": "برامجنا",
                "items": {
                    "0": {
                        "icon": "🔹",
                        "title": "دورات موسمية (حضورياً وعبر الإنترنت)",
                        "description": "في كل موسم، نقدم دورات ذات هيكل وحدات ومواضيع مفاهيمية تشكل مسارات تخصصية ومهارية."
                    },
                    "1": {
                        "icon": "🔹",
                        "title": "مشاريع حقيقية بتقنيات متنوعة",
                        "description": "نحدد مشاريع يتم تنفيذها بتقنيات وأفكار متنوعة، مما يسمح للمشاركين باكتساب خبرة عملية وجماعية."
                    },
                    "2": {
                        "icon": "🔹",
                        "title": "بنية تحتية وأدوات للفرق",
                        "description": "نوفر إدارة المشاريع، وبناء الفرق، وتتبع التقدم الشخصي من خلال أدوات وتطبيق هم‌قدم المخصص."
                    }
                }
            },
            "cta": {
                "title": "هل أنت مستعد للانضمام إلينا؟",
                "description": "أفضل نقطة بداية لمغامرتك في هم‌قدم هي المشاركة في برنامجنا الموسمي الحالي «هم‌آغاز».",
                "button": "استعراض البرنامج الحالي"
            }
        },

        "landing_page": {
            "headline": "المنصة المتكاملة لإدارة وتطوير المشاريع",
            "description": "من الفكرة إلى التنفيذ، حافظ على تزامن فريقك وأنجز مشاريعك بأفضل طريقة ممكنة.",
            "cta_start": "ابدأ الآن",
            "cta_features": "استكشف الميزات",
            "pre_launch_title": "سيتم إطلاق المنصة قريبًا!",
            "auth_disabled_note": "المنصة حاليًا في المراحل النهائية من التطوير. سيتم تفعيل ميزات تسجيل الدخول والتسجيل عند الإطلاق الرسمي."
        },






        "common": {
            "close": "إغلاق",
            "from": "من",

            "back": "رجوع",
            "continue": "استمرار",


        },
        "userMenu": {
            "openMenu": "فتح قائمة المستخدم",
            "userAvatarAlt": "الصورة الرمزية للمستخدم",
            "profile": "ملفك الشخصي",
            "settings": "إعدادات الحساب"
        },

        "projects": {
            "newProjectTitle": "إنشاء مشروع جديد",
            "projectNameLabel": "اسم المشروع",
            "projectNamePlaceholder": "مثال: مشروع ألفا",
            "descriptionLabel": "الوصف (اختياري)",
            "descriptionPlaceholder": "وصف موجز لأهداف هذا المشروع...",
            "selectProject": "دخول المشروع",
            "newProject": "مشروع جديد"
        },

        "teams": {
            "newTeamTitle": "إنشاء فريق جديد",
            "teamNameLabel": "اسم الفريق",
            "teamNamePlaceholder": "مثال: فريق التصميم",
            "descriptionLabel": "الوصف (اختياري)",
            "descriptionPlaceholder": "ما هو الهدف الرئيسي لهذا الفريق؟",
            "inviteLabel": "دعوة الأعضاء الأوليين",
            "newTeam": "فريق جديد"
        },
        "financials": {
            "newExpenseTitle": "تسجيل نفقة جديدة",
            "newExpense": "نفقة جديدة",
            "descriptionLabel": "وصف النفقة",
            "descriptionPlaceholder": "مثال: تكلفة رخصة البرنامج...",
            "amountLabel": "المبلغ (بالدولار)",
            "amountPlaceholder": "مثال: 1,200.00",
            "status": {
                "pending": "قيد الانتظار",
                "approved": "موافق عليه",
                "rejected": "مرفوض"
            },
            "totalBudget": "الميزانية الإجمالية",
            "totalSpent": "إجمالي المصروفات",
            "remaining": "المتبقي",
            "table": {
                "description": "الوصف",
                "amount": "المبلغ",
                "status": "الحالة",
                "actions": "الإجراءات"
            }
        },
        "feed": {
            "joinedTeam": "انضم إلى فريق \"{teamName}\".",
            "welcomeMessage": "رحبوا به!",
            "newPostBy": "تم نشر منشور جديد بواسطة {authorName}.",
            "gaveKudos": "قدم {giverName} الثناء لـ {receiverName}!",
            "taskCompletedBy": "أكمل {assigneeName} المهمة:"
        },

        "leaderboard": {
            "description": "شاهد ترتيبك وترتيب زملائك في منافسة ودية.",
            "badges": {
                "pioneer": "الرائد",
                "contributor": "أفضل مساهم",
                "bugSlayer": "صائد الأخطاء"
            }
        },

        "content": {
            "newPost": "منشور جديد",
            "draft": "مسودة",
            "published": "منشور",
            "statusLabel": "الحالة",
            "titlePlaceholder": "عنوان المنشور...",
            "saveChanges": "حفظ التغييرات",
            "createPost": "إنشاء منشور",
            "publishStatus": "حالة النشر",
            "featuredImage": "الصورة البارزة",
            "postTheme": "سمة المنشور",
            "table": {
                "title": "العنوان",
                "author": "المؤلف",
                "status": "الحالة",
                "actions": "الإجراءات"
            }
        },
        "docsPage": {
            "addNewSection": "إضافة قسم جديد"
        },


        "focus": {
            "title": "مركز التركيز",
            "subtitle": "حدد أداة إدارية لبدء جلسة عمل عميقة.",
            "focusedOn": "التركيز على",
            "changeFocus": "تغيير التركيز",
            "modules": {
                "analysis": {
                    "title": "التحليل والتقارير",
                    "description": "راجع أداء الفريق وتقدم المشروع باستخدام المخططات الديناميكية."
                },
                "financials": {
                    "title": "الإدارة المالية",
                    "description": "حدد الميزانيات وقدم النفقات وأدر التدفقات المالية."
                },
                "content": {
                    "title": "إدارة المحتوى",
                    "description": "أنشئ وحرر منشورات المدونة والوثائق ومقالات قاعدة المعرفة."
                },
                "teams": {
                    "title": "إدارة الفرق",
                    "description": "قم ببناء فرق جديدة، ودعوة الأعضاء، وعرض أدائهم العام."
                },
                "partnerships": {
                    "title": "الشراكات",
                    "description": "اقترح وأدر الاتفاقيات الرسمية والمشاريع التجارية."
                },
            }
        },



        "courses": {
            name: 'الدورات',
            "title": "الدورات والفعاليات",
            "subtitle": "تصفح الدورات والفعاليات في همقدم. انقر للمشاركة.",
            "register": "التسجيل في الدورة",
            "deregister": "إلغاء التسجيل",
            "participants": "المشاركون: {count}",
            "viewDetails": "عرض التفاصيل",
            "byInstructors": "المدرب: {instructors}",
            "coursePaths": {
                "title": "مسارات التخصص",
                "all": "جميع المسارات",
                "frontend": "الواجهة الأمامية",
                "backend": "الواجهة الخلفية",
                "ml": "تعلم الآلة",
                "infra": "البنية التحتية"
            },
            "card": {
                "details": "تفاصيل الفعالية",
                "introText": "نص تقديمي",
                "instructorLabel": "المدرب",
                "dateLabel": "التاريخ",
                "locationLabel": "الموقع",
                "filesLabel": "الملفات والمرفقات",
                "participants": "المشترکین"
            },
            "registerForm": {
                "title": "تسجيل الدورة",
                "subtitle": "قم بالتسجيل في هذه الدورة عن طريق إرسال معلوماتك.",
                "submitSuccess": "لقد قمت بالتسجيل في الدورة بنجاح!",
                "alreadyRegistered": "لقد سجلت بالفعل في هذه الدورة."
            },
            "courseForm": {
                "title": "تقديم دورة جديدة",
                "subtitle": "يرجى إدخال التفاصيل لتقديم دورة جديدة.",
                "courseName": "عنوان الدورة",
                "courseNamePlaceholder": "مثال: مقدمة إلى Next.js",
                "coursePath": "مسار الدورة",
                "courseDate": "التاريخ والوقت",
                "courseDatePlaceholder": "مثال: الخميس، 16 سبتمبر 2024، 18:00",
                "courseLocation": "الموقع",
                "courseLocationPlaceholder": "مثال: عبر الإنترنت (Google Meet)",
                "introText": "نص تقديمي للدورة",
                "introVideo": "فيديو أو ملصق تقديمي",
                "submit": "تقديم الدورة"
            }
        },



        "roadmaps_page_title": "خرائط الطريق",
        "roadmaps_page_name": "الطريق",
        "roadmaps_page_description": "أدلة مرئية ومسارات تعليمية للمطورين.",
        "roadmap_frontend": "الواجهة الأمامية (Frontend)",
        "roadmap_backend": "الواجهة الخلفية (Backend)",
        "roadmap_devops": "ديف أوبس (DevOps)",
        "roadmap_full_stack": "مطور شامل (Full Stack)",
        "roadmap_software_architect": "مهندس برمجيات",
        "roadmap_cyber_security": "الأمن السيبراني",
        "roadmap_ai_agents": "مهندس وكلاء الذكاء الاصطناعي",
        "roadmap_machine_learning": "تعلم الآلة",
        "roadmap_javascript": "جافاسكريبت",
        "roadmap_python": "بايثون",
        "roadmap_go": "غو",
        "roadmap_java": "جافا",
        "roadmap_rust": "راست",
        "roadmap_react": "رياكت",
        "roadmap_nodejs": "نود.جي.إس",
        "roadmap_vue": "فيو",
        "roadmap_angular": "أنجولار",
        "roadmap_spring_boot": "سبرينج بوت",
        "roadmap_game_developer": "مطور ألعاب",
        "roadmap_blockchain": "بلوكتشين",



        "onboarding": {
            "hubReservedNotification": "تم تأمين اسم مركزك بنجاح! سيصبح متاحاً للجميع بعد مراجعة سريعة.",
            "step1": {
                "title": "انطلق في رحلتك",
                "subtitle": "لنبدأ فصلاً جديدًا معًا. أخبرنا ماذا تريد أن تبني.",
                "cta": "ابدأ المغامرة"
            },
            "step2": {
                "title": "من أنت في هذه الرحلة؟"
            },
            "identities": {
                "builder": {
                    "title": "الباني",
                    "desc": "أنت تحب الإبداع والبناء وتحويل الأفكار إلى حقيقة."
                },
                "solver": {
                    "title": "حلّال المشاكل",
                    "desc": "تستمتع بمواجهة التحديات وإيجاد حلول فريدة."
                },
                "explorer": {
                    "title": "المستكشف",
                    "desc": "أنت مدفوع بالفضول وإثارة الاكتشاف."
                },

                "designer": {
                    "title": "المصمم",
                    "desc": "أنت تصنع تجارب جميلة وعملية."
                },
                "writer": {
                    "title": "الكاتب",
                    "desc": "أنت تحيك الكلمات لتروي قصصًا مؤثرة."
                }
            },
            "step3": {
                "title": "أي مسار ستسلك؟"
            },
            "paths": {
                "product": {
                    "title": "إنشاء منتج",
                    "description": "بناء منتج من الفكرة إلى الإطلاق."
                },
                "data": {
                    "title": "تحليل البيانات",
                    "description": "اكتشاف رؤى وقصص من البيانات."
                },
                "growth": {
                    "title": "النمو الشخصي",
                    "description": "التركيز على تعلم مهارة أو عادة جديدة."
                },

                "book": {
                    "title": "مسار كتابة كتاب",
                    "desc": "رحلة الكتابة، من الكلمة الأولى حتى النشر."
                }
            },
            "step4": {
                "title": "سمِّ مركزك",
                "subtitle": "اختر اسمًا فريدًا لا يُنسى لمركز رحلتك.",
                // "cta": "تأكيد ومتابعة"
                "cta": "حجز ومتابعة",
                "explanation": "سيؤدي هذا إلى إنشاء صفحة ويب عامة لرحلتك، مثل موقع ويب صغير. على سبيل المثال: rihlati.cityscape.ir"

            },
            "handleAvailable": "هذا الاسم متاح!",
            "step5": {
                "title": "فقط بعض التفاصيل الإضافية",
                "subtitle": "أنشئ حسابك لحفظ رحلتك والبدء.",
                "cta": "إكمال التسجيل والبدء"
            }
        },

    },
};