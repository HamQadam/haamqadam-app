"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronRight, ChevronLeft, Activity } from "lucide-react";
import Button from "@/components/atoms/Button";
import SectionCard from "@/components/organisms/SectionCard";

const steps = [
    {
        id: 1,
        title: "مسیرت رو انتخاب کن",
        description: "می‌خوای توی چه حوزه‌ای پیشرفت کنی؟",
        options: ["برنامه‌نویسی", "طراحی", "هوش مصنوعی", "مدیریت پروژه"],
    },
    {
        id: 2,
        title: "سطحت چقدره؟",
        description: "برای شروع بهتر، سطح فعلیت رو مشخص کن.",
        options: ["مبتدی", "متوسط", "پیشرفته"],
    },
    {
        id: 3,
        title: "آماده‌ای؟",
        description: "بیای سفر یادگیریت رو با اولین گام شروع کنیم!",
        options: [],
    },
];

export const EmbarkJourneyWidget = ({ onClose }: { onClose: () => void }) => {
    const [step, setStep] = useState(0);
    const [selected, setSelected] = useState<string | null>(null);

    const next = () => setStep((s) => Math.min(s + 1, steps.length - 1));
    const prev = () => setStep((s) => Math.max(s - 1, 0));

    const current = steps[step];

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
            <SectionCard className="relative w-[90%] max-w-xl p-8 flex flex-col items-center text-center overflow-hidden">
                <button
                    onClick={onClose}
                    className="absolute top-4 left-4 text-gray-500 hover:text-gray-700 transition"
                >
                    <X size={22} />
                </button>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={current.id}
                        initial={{ opacity: 0, y: 20, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.98 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        className="w-full"
                    >
                        <motion.h2
                            className="text-2xl font-bold mb-2 text-primary-600"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            {current.title}
                        </motion.h2>
                        <motion.p
                            className="text-gray-600 mb-6"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                        >
                            {current.description}
                        </motion.p>

                        {current.options.length > 0 && (
                            <div className="grid grid-cols-2 gap-3 mb-6">
                                {current.options.map((opt) => (
                                    <motion.button
                                        key={opt}
                                        whileTap={{ scale: 0.95 }}
                                        className={`border rounded-2xl py-3 px-4 transition-all ${
                                            selected === opt
                                                ? "bg-primary-500 text-white shadow-lg"
                                                : "bg-surface-50 hover:bg-surface-100"
                                        }`}
                                        onClick={() => setSelected(opt)}
                                    >
                                        {opt}
                                    </motion.button>
                                ))}
                            </div>
                        )}

                        <div className="flex justify-between w-full mt-4">
                            {step > 0 ? (
                                <Button variant="ghost" onClick={prev}>
                                    <ChevronLeft className="ml-1" /> قبلی
                                </Button>
                            ) : (
                                <div />
                            )}

                            {step < steps.length - 1 ? (
                                <Button
                                    variant="special"
                                    onClick={next}
                                    disabled={!selected && current.options.length > 0}
                                >
                                    ادامه <ChevronRight className="mr-1" />
                                </Button>
                            ) : (
                                <Button
                                    variant="special"
                                    onClick={() => {
                                        console.log("Journey started with:", selected);
                                        onClose();
                                    }}
                                >
                                    <Activity className="mr-2" /> شروع سفر!
                                </Button>
                            )}
                        </div>
                    </motion.div>
                </AnimatePresence>
            </SectionCard>
        </div>
    );
};
