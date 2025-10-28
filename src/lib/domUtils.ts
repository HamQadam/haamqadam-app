// --- lib/domUtils.ts ---

/**
 * با استفاده از MutationObserver منتظر ظاهر شدن یک المان در DOM می‌ماند.
 * @param selector - سلکتور CSS المانی که منتظرش هستیم.
 * @returns {Promise<Element>} - پرامیسی که با پیدا شدن المان، resolve می‌شود.
 */
function waitForElement(selector: string): Promise<Element> {
    return new Promise(resolve => {
        // ابتدا چک می‌کنیم شاید المان از قبل وجود داشته باشد
        const element = document.querySelector(selector);
        if (element) {
            return resolve(element);
        }

        // اگر نبود، یک مشاهده‌گر برای تغییرات در کل صفحه می‌سازیم
        const observer = new MutationObserver(mutations => {
            console.log(mutations);
            const targetElement = document.querySelector(selector);
            if (targetElement) {
                // به محض پیدا شدن المان، مشاهده‌گر را متوقف کرده و پرامیس را resolve می‌کنیم
                observer.disconnect();
                resolve(targetElement);
            }
        });

        // مشاهده‌گر را فعال می‌کنیم تا به تمام تغییرات در بدنه صفحه گوش دهد
        observer.observe(document.body, {
            childList: true, // به دنبال اضافه یا حذف شدن فرزندان باشد
            subtree: true    // تمام زیرشاخه‌ها را هم بررسی کند
        });
    });
}

export { waitForElement };