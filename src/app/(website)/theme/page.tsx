// ThemeCustomizerPro.tsx
'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';

// =================================================================
// توابع هسته و تبدیل رنگ
// =================================================================

interface ThemeObject {
    name: string;
    tokens: { [key: string]: string };
}

const CUSTOM_THEME_ID = 'custom-maker';

/**
 * تبدیل Hex به HSL (برای استفاده در سیستم شما)
 * @param hex - کد رنگ هگز (مثال: #1c2738)
 * @returns رشته HSL-Space-Separated (مثال: "217 38% 17%")
 */
const hexToHslSpace = (hex: string): string => {
    // حذف #
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (!result) return "0 0% 0%";

    const r: number = parseInt(result[1], 16) / 255;
    const g: number = parseInt(result[2], 16) / 255;
    const b: number = parseInt(result[3], 16) / 255;

    const max: number = Math.max(r, g, b), min: number = Math.min(r, g, b);
    let h, s, l = (max + min) / 2;

    if (max === min) {
        h = s = 0; // Grayscale
    } else {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
            case r: h = (g - b) / d + (g < b ? 6 : 0); break;
            case g: h = (b - r) / d + 2; break;
            case b: h = (r - g) / d + 4; break;
        }
        h /= 6;
    }

    // تبدیل به مقادیر CSS مورد نیاز: H (0-360), S (0-100), L (0-100)
    const H = Math.round(h * 360);
    const S = Math.round(s * 100);
    const L = Math.round(l * 100);

    return `${H} ${S}% ${L}%`;
};

// این تابع hexToHslSpace را برعکس می‌کند (تقریباً غیرممکن است)
// بنابراین، ما از مقادیر Hex پیش‌فرض برای شروع استفاده می‌کنیم
const initialHexTokens: { [key: string]: string } = {
    '--background': '#f5f7f9',      // 210 20% 98%
    '--foreground': '#0f172a',      // 224 71% 4%
    '--primary': '#3768d7',         // 212 100% 67%
    '--primary-foreground': '#f5f7f9',
    '--secondary': '#f0f3f6',       // 210 20% 96%
    '--destructive': '#e3342f',     // 0 84% 60%
    '--success': '#38a169',         // 140 80% 45%
    '--border': '#d3dae0',          // 215 20% 90%
    '--card': '#ffffff',            // 0 0% 100%
};

// مقادیر غیر رنگی
const initialOtherTokens: { [key: string]: string | number } = {
    '--radius': 1.5, // rem
    '--opacity': 1,  // 0.1 to 1
};


// تابع کاربر: ایجاد CSS و تزریق آن به <head>
function applyTheme(themeObj: ThemeObject) {
    const { name, tokens } = themeObj;
    const styleId = `theme-${name}`;
    document.getElementById(styleId)?.remove();

    const cssVars = Object.entries(tokens)
        .filter(([key]) => key.startsWith('--'))
        .map(([key, val]) => `  ${key}: ${val};`)
        .join('\n');

    const css = `[data-theme="${name}"] {\n${cssVars}\n}`;
    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = css;
    document.head.appendChild(style);
}

// تابع کاربر: تنظیم تم فعال بر روی تگ <html>
const setTheme = (theme: string) => {
    localStorage.setItem("theme", theme);
    document.documentElement.setAttribute('data-theme', theme);
};


// =================================================================
// کامپوننت اصلی کاستومایزر
// =================================================================

const ThemeCustomizerPro: React.FC = () => {
    // State ها برای نگهداری مقادیر Hex و مقادیر دیگر
    const [hexTokens, setHexTokens] = useState(initialHexTokens);
    const [otherTokens, setOtherTokens] = useState(initialOtherTokens);
    const [isApplied, setIsApplied] = useState(false);

    // ********** تبدیل Hex به HSL و ترکیب توکن‌ها در ریل‌تایم **********
    const finalTokens: { [key: string]: string } = useMemo(() => {
        const colorTokens: { [key: string]: string } = {};
        // تبدیل Hex (مقادیر کاربر) به HSL (مقادیر مورد نیاز سیستم)
        Object.entries(hexTokens).forEach(([key, hex]) => {
            colorTokens[key] = hexToHslSpace(hex);
        });

        // افزودن توکن‌های غیر رنگی
        const finalOtherTokens: { [key: string]: string } = {};
        finalOtherTokens['--radius'] = `${otherTokens['--radius']}rem`;
        finalOtherTokens['--opacity'] = `${otherTokens['--opacity']}`;

        return { ...colorTokens, ...finalOtherTokens };
    }, [hexTokens, otherTokens]);


    // ********** منطق ریل تایم (Apply Theme) **********
    useEffect(() => {
        const themeObject: ThemeObject = {
            name: CUSTOM_THEME_ID,
            tokens: finalTokens,
        };
        // تم کاستوم را به DOM تزریق می‌کند
        applyTheme(themeObject);

        // اگر تم قبلاً اپلای شده، آن را ست می‌کند تا تغییرات ریل‌تایم دیده شوند
        if (isApplied) {
            setTheme(CUSTOM_THEME_ID);
        }
    }, [finalTokens, isApplied]);

    // ********** Handlers **********

    const handleHexChange = (key: string, hex: string) => {
        setHexTokens(prev => ({ ...prev, [key]: hex }));
    };

    const handleOtherChange = (key: string, value: string) => {
        setOtherTokens(prev => ({ ...prev, [key]: parseFloat(value) }));
    };

    const handleApplyTheme = () => {
        setTheme(CUSTOM_THEME_ID);
        setIsApplied(true);
        alert('✅ تم کاستوم شما با موفقیت اعمال شد.');
    };

    const handleExport = () => {
        const cssVars = Object.entries(finalTokens)
            .map(([key, val]) => `  ${key}: ${val};`)
            .join('\n');

        const cssOutput = `/* CUSTOM THEME: ${CUSTOM_THEME_ID} */\n[data-theme="${CUSTOM_THEME_ID}"] {\n${cssVars}\n}`;
        prompt("توکن‌های CSS شما آماده است. کپی کنید:", cssOutput);
    };

    const handleReset = () => {}

    // ********** Renderers **********

    const renderColorInput = (key: string, hex: string) => {
        const displayName = key.replace('--', '').replace('-', ' ');
        const hslValue = hexToHslSpace(hex);

        return (
            <div key={key} className="flex items-center space-x-2 p-3 bg-card rounded-lg border border-border transition-all duration-100">
                <label className="text-sm font-medium w-32 shrink-0 text-foreground capitalize">{displayName}</label>

                {/* ورودی Color Picker (UX بهتر) */}
                <input
                    type="color"
                    value={hex}
                    onChange={(e) => handleHexChange(key, e.target.value)}
                    className="w-10 h-10 border-none rounded-full cursor-pointer overflow-hidden"
                />

                {/* نمایش مقدار HSL نهایی */}
                <span className="flex-grow p-2 text-xs bg-secondary rounded-md text-secondary-foreground font-mono text-left select-all truncate">
                    {hslValue}
                </span>
            </div>
        );
    };

    const renderRangeInput = (key: string, value: number, min: number, max: number, step: number) => {
        const displayName = key.replace('--', '').replace('-', ' ');
        const displayUnit = key.includes('radius') ? 'rem' : '';

        return (
            <div key={key} className="p-3 bg-card rounded-lg border border-border space-y-2">
                <label className="text-sm font-medium text-foreground capitalize flex justify-between items-center">
                    {displayName}
                    <span className="font-mono text-primary text-base">{value}{displayUnit}</span>
                </label>
                <input
                    type="range"
                    min={min}
                    max={max}
                    step={step}
                    value={value}
                    onChange={(e) => handleOtherChange(key, e.target.value)}
                    className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer range-lg"
                />
            </div>
        );
    };

    const renderPreview = () => (
        <div className="p-6 bg-card rounded-xl border border-border shadow-lg space-y-6" style={{ opacity: otherTokens['--opacity'] }}>
            <h3 className="text-3xl font-bold text-foreground">پیش‌نمایش زنده</h3>

            {/* کارت با گوشه گرد کاستوم */}
            <div
                className="p-5 bg-background border border-border shadow-md space-y-4"
                style={{ borderRadius: finalTokens['--radius'] }}
            >
                {/* دکمه اصلی و فرعی */}
                <div className="flex space-x-4 rtl:space-x-reverse">
                    <button
                        className="px-4 py-2 font-semibold transition"
                        style={{
                            borderRadius: finalTokens['--radius'],
                            backgroundColor: `hsl(${finalTokens['--primary']})`,
                            color: `hsl(${finalTokens['--primary-foreground']})`
                        }}
                    >
                        دکمه اصلی
                    </button>
                    <button
                        className="px-4 py-2 font-semibold transition border"
                        style={{
                            borderRadius: finalTokens['--radius'],
                            backgroundColor: `hsl(${finalTokens['--secondary']})`,
                            color: `hsl(${finalTokens['--foreground']})`,
                            borderColor: `hsl(${finalTokens['--border']})`
                        }}
                    >
                        دکمه فرعی
                    </button>
                </div>

                {/* پیام‌های معنایی */}
                <div className="space-y-2">
                    <div
                        className="p-3 text-sm font-medium rounded-lg"
                        style={{ backgroundColor: `hsl(${finalTokens['--success']})`, color: 'white' }}
                    >
                        عملیات موفقیت‌آمیز! (Success Color)
                    </div>
                    <div
                        className="p-3 text-sm font-medium rounded-lg"
                        style={{ backgroundColor: `hsl(${finalTokens['--destructive']})`, color: 'white' }}
                    >
                        خطای سیستم! (Destructive Color)
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen p-8" style={{ backgroundColor: `hsl(${finalTokens['--background']})` }}>
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* ستون ۱: کاستومایزر توکن */}
                <div className="lg:col-span-1 space-y-6">
                    <h2 className="text-3xl font-extrabold text-foreground pb-2 border-b border-border">
                        🎨 کاستومایزر بصری تم (Pro)
                    </h2>

                    {/* ورودی‌های رنگی */}
                    <div className="space-y-3">
                        <h3 className="font-bold text-lg text-primary">رنگ‌ها (Colors)</h3>
                        {Object.entries(hexTokens).map(([key, hex]) => renderColorInput(key, hex))}
                    </div>

                    {/* ورودی‌های اسلایدر */}
                    <div className="space-y-3">
                        <h3 className="font-bold text-lg text-primary">متغیرها (Variables)</h3>
                        {renderRangeInput('--radius', otherTokens['--radius'] as number, 0, 3, 0.1)}
                        {renderRangeInput('--opacity', otherTokens['--opacity'] as number, 0.1, 1, 0.05)}
                    </div>

                    {/* دکمه‌های کنترلی */}
                    <div className="flex flex-col space-y-3 pt-4 border-t border-border">
                        <button
                            onClick={handleApplyTheme}
                            className={`px-4 py-3 font-bold rounded-lg transition ${isApplied ? 'bg-secondary text-secondary-foreground cursor-not-allowed' : 'bg-primary text-primary-foreground hover:bg-primary/90'}`}
                            disabled={isApplied}
                        >
                            {isApplied ? '✅ تم کاستوم اعمال شد' : '✨ اعمال و فعالسازی تم کاستوم'}
                        </button>
                        <div className='flex space-x-3 rtl:space-x-reverse'>
                            <button
                                onClick={handleExport}
                                className="flex-grow px-4 py-2 font-medium rounded-lg text-foreground bg-secondary hover:bg-secondary/80 transition"
                            >
                                📋 خروجی گرفتن CSS
                            </button>
                            <button
                                onClick={handleReset}
                                className="px-4 py-2 text-sm font-medium rounded-lg text-destructive border border-destructive/50 hover:bg-destructive/10 transition"
                            >
                                ↩️ بازنشانی
                            </button>
                        </div>
                    </div>
                </div>

                {/* ستون ۲ و ۳: پیش نمایش */}
                <div className="lg:col-span-2 space-y-8">
                    {renderPreview()}
                </div>
            </div>
        </div>
    );
};

export default ThemeCustomizerPro;