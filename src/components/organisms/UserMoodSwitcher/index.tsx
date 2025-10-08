"use client";

import {useRef, useState} from "react";
import { motion, AnimatePresence } from "framer-motion";
import {useOnClickOutside} from "@/hooks/useOnClickOutside";
import {useAppContext} from "@/context/AppContext";
import {useTranslator} from "@/lib/useTranslator";

const moods = [
    { id: "chill", category: "energy", emoji: "😎", label: "Chill", color: "text-emerald-400" },
    { id: "focused", category: "energy", emoji: "🎯", label: "Focused", color: "text-blue-400" },
    { id: "happy", category: "emotion", emoji: "😄", label: "Happy", color: "text-yellow-400" },
    { id: "sad", category: "emotion", emoji: "😢", label: "Sad", color: "text-sky-400" },
    { id: "angry", category: "emotion", emoji: "😡", label: "Angry", color: "text-red-500" },
    { id: "inspired", category: "creative", emoji: "💡", label: "Inspired", color: "text-amber-300" },
    { id: "dreamy", category: "creative", emoji: "🌙", label: "Dreamy", color: "text-indigo-400" },
    { id: "party", category: "social", emoji: "🥳", label: "Party", color: "text-pink-400" },
    { id: "offline", category: "social", emoji: "📴", label: "Offline", color: "text-gray-400" },
    { id: "zen", category: "vibe", emoji: "🍃", label: "Zen", color: "text-lime-400" },
    { id: "chaos", category: "vibe", emoji: "🌪️", label: "Chaos", color: "text-purple-500" },
    { id: "cosmic", category: "vibe", emoji: "🪐", label: "Cosmic", color: "text-cyan-400" },
];


const UserMoodSwitcher = () => {
    const {state: {language}} = useAppContext();
    const t = useTranslator(language);
    const [isOpen, setIsOpen] = useState(false);
    const [selectedMood, setSelectedMood] = useState(moods[0]);
    const containerRef = useRef<HTMLDivElement>(null);

    const toggleOpen = () => setIsOpen((prev) => !prev);

    useOnClickOutside(containerRef, () => {
        setIsOpen(false);
    });

    const handleSelect = (mood: any) => {
        setSelectedMood(mood);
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
                            {moods.map((mood) => (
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
