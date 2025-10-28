// The code for InstallPrompt from our previous conversation goes here.
// (The main logic with useEffect, handlers, and AnimatePresence)
'use client';

import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import InstallBanner from "@/components/molecules/InstallBanner"; // Adjust path if needed

export default function InstallPrompt() {
    const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
    const [showButton, setShowButton] = useState(false);

    useEffect(() => {
        const handler = (e: any) => {
            e.preventDefault();
            setDeferredPrompt(e);
            setShowButton(true);
        };

        window.addEventListener("beforeinstallprompt", handler);

        return () => window.removeEventListener("beforeinstallprompt", handler);
    }, []);

    const handleInstallClick = async () => {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === "accepted") {
            console.log("User accepted the PWA installation prompt");
        }
        setDeferredPrompt(null);
        setShowButton(false);
    };

    const handleDismissClick = () => {
        setShowButton(false);
    };

    return (
        <AnimatePresence>
            {showButton && (
                <InstallBanner
                    onInstall={handleInstallClick}
                    onDismiss={handleDismissClick}
                />
            )}
        </AnimatePresence>
    );
}