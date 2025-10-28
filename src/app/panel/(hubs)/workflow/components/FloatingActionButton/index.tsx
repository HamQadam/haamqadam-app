"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '@/components/atoms/Icon';
import './FloatingActionButton.css';

const fabOptions = [
    { icon: 'ListTodo', label: 'تسک جدید' },
    { icon: 'CalendarPlus', label: 'رویداد جدید' },
    { icon: 'SquarePen', label: 'پست جدید' },
    { icon: 'ChartBar', label: 'گزارش کار' },
];

const FloatingActionButton = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="fab-container">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0, transition: { staggerChildren: 0.07, delayChildren: 0.1 } }}
                        exit={{ opacity: 0, transition: { staggerChildren: 0.05, staggerDirection: -1 } }}
                        className="fab-options"
                    >
                        {fabOptions.map(option => (
                            <motion.button key={option.label} className="fab-option-item"
                                           initial={{ opacity: 0, scale: 0.5 }}
                                           animate={{ opacity: 1, scale: 1 }}
                                           exit={{ opacity: 0, scale: 0.5 }}
                            >
                                <span>{option.label}</span>
                                <Icon name={option.icon as any} />
                            </motion.button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                className="fab-main-button"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
            >
                <motion.div animate={{ rotate: isOpen ? 45 : 0 }}>
                    <Icon name="Plus" size={32} />
                </motion.div>
            </motion.button>
        </div>
    );
};

export default FloatingActionButton;