/**
 * @file Generic Modal Component (using React Portals)
 * @description A robust, reusable, and perfectly styled modal component that solves all positioning and z-index issues.
 * @version 1.0.0
 */
"use client";

import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useOnClickOutside } from '@/hooks/useOnClickOutside';
import Icon from '@/components/atoms/Icon';
import './Modal.css';

type ModalProps = {
    isOpen: boolean;
    onClose: () => void;
    children: React.ReactNode;
    title?: string;
    className?: string;
};

const Modal = ({ isOpen, onClose, children, title, className = 'max-w-lg' }: ModalProps) => {
    const modalRef = useRef<HTMLDivElement>(null);
    useOnClickOutside(modalRef, onClose);

    // Prevent background scroll when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (typeof window === "undefined") return null;

    return createPortal(
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="modal-backdrop"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                >
                    <motion.div
                        ref={modalRef}
                        className={`modal-content ${className}`}
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        role="dialog"
                        aria-modal="true"
                    >
                        {title && (
                            <header className="modal-header">
                                <h2 className="text-xl font-bold">{title}</h2>
                                <button onClick={onClose} className="modal-close-btn">
                                    <Icon name="X" />
                                </button>
                            </header>
                        )}
                        {children}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>,
        document.body // <-- جادوی پورتال: مودال را در بالاترین سطح DOM رندر می‌کند
    );
};

export default Modal;