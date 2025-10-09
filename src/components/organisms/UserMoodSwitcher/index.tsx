"use client";

import {useRef, useState} from "react";
import { motion, AnimatePresence } from "framer-motion";
import {useOnClickOutside} from "@/hooks/useOnClickOutside";
import {useAppContext} from "@/context/AppContext";
import {useTranslator} from "@/lib/useTranslator";
import {userModes} from "@/config/userModes";


const UserMoodSwitcher = () => {
    const {state: {language, userMode}, setUserMode} = useAppContext();
    const t = useTranslator(language);
    const [isOpen, setIsOpen] = useState(false);
    const [selectedMood, setSelectedMood] = useState(userModes.find(m => m.id === userMode));
    const containerRef = useRef<HTMLDivElement>(null);

    const toggleOpen = () => setIsOpen((prev) => !prev);

    useOnClickOutside(containerRef, () => {
        setIsOpen(false);
    });

    const handleSelect = (mood: any) => {
        setSelectedMood(mood);
        setUserMode(mood.id);
        setIsOpen(false);
    };

    return (
        <div className="relative" ref={containerRef}>
            {/* دکمه اصلی که مود فعلی رو نشون میده */}
            <motion.button
                onClick={toggleOpen}
                whileTap={{ scale: 0.9 }}
                className={`flex items-center justify-center h-10 w-10 rounded-full hover:bg-accent/40 transition-colors text-2xl ${selectedMood.color}`}
                aria-label="Change mood"
            >
                <motion.span
                    key={selectedMood.id}
                    initial={{ scale: 0, rotate: -90, opacity: 0 }}
                    animate={{ scale: 1, rotate: 0, opacity: 1 }}
                    exit={{ scale: 0, rotate: 90, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    className={`relative ${t('dir') === 'rtl' && 'top-0.5'}`}
                >
                    {selectedMood.emoji}
                </motion.span>
            </motion.button>

            {/* منوی مودها */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        key="menu"
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className="absolute end-0 mt-2 min-w-max bg-popover border border-border rounded-2xl shadow-xl p-3
                       backdrop-blur-md origin-top-right z-50"
                    >
                        <motion.div
                            layout
                            className="grid grid-cols-4 gap-2 min-w-max"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.1 }}
                        >
                            {userModes.map((mood) => (
                                <motion.button
                                    key={mood.id}
                                    onClick={() => handleSelect(mood)}
                                    whileHover={{ scale: 1.2, rotate: 10 }}
                                    whileTap={{ scale: 0.9 }}
                                    className={`text-2xl flex p-2 rounded-xl w-fit h-fit transition-colors hover:bg-accent/40 ${mood.color} ${
                                        mood.id === selectedMood.id ? "ring-2 ring-primary/70" : ""
                                    }`}
                                    title={mood.label}
                                >
                                    {mood.emoji}
                                </motion.button>
                            ))}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default UserMoodSwitcher;
