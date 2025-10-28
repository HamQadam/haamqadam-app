// src/components/organisms/MultiStepFlowModal.tsx

import { motion } from 'framer-motion';

const modalVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
};

const contentVariants = {
    hidden: { y: "100vh", opacity: 0 },
    visible: { y: "0", opacity: 1, transition: { type: "spring", stiffness: 500, damping: 30 } },
    exit: { y: "100vh", opacity: 0 }
};

export const MultiStepFlowModal = ({ onClose, userName }) => {
    // 1. تعریف state برای مرحله فعلی (currentStep)
    // 2. تعریف دکمه‌های 'بعدی' و 'قبلی'
    // 3. استفاده از AnimatePresence برای انیمیشن جابجایی بین محتوای هر مرحله

    return (
        <motion.div
            className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            onClick={onClose} // بستن با کلیک بیرون
        >
            <motion.div
                className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl w-full max-w-xl p-8"
                variants={contentVariants as any}
                onClick={e => e.stopPropagation()} // جلوگیری از بسته شدن با کلیک روی محتوا
            >
                {/* محتوای فلو چند مرحله‌ای در اینجا قرار می‌گیرد */}
                {/* به طور مثال: */}
                <h2 className="text-2xl font-extrabold mb-6">به راهنمای شروع کار خوش آمدید، {userName}!</h2>
                {/* Logic for steps (e.g., switch statement based on currentStep) */}

                {/* دکمه بستن */}
                <button onClick={onClose} className="absolute top-4 left-4 ...">
                    {/* آیکون بستن */}
                </button>
            </motion.div>
        </motion.div>
    );
};