'use client';
import { motion, Variants } from 'framer-motion';

const containerVariants: Variants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.5,
            ease: "easeInOut",
            staggerChildren: 0.08,
        }
    }
};

export const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const AuthCard = ({ children }: { children: React.ReactNode }) => {
    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="login-card z-10 flex flex-col gap-6 w-full max-w-md"
        >
            {children}
        </motion.div>
    );
};

export default AuthCard;