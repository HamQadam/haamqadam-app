// src/components/organisms/InstallPrompt/index.tsx (or your preferred path)

'use client';

import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import InstallBanner from "@/components/molecules/InstallBanner"; // Adjust path if needed

export default function InstallPrompt() {
    const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
    const [showButton, setShowButton] = useState(false);

    useEffect(() => {
        const handler = (e: any) => {
            // Prevent the mini-infobar from appearing on mobile
            e.preventDefault();
            // Stash the event so it can be triggered later.
            setDeferredPrompt(e);
            // Update UI to show the install button
            setShowButton(true);
        };

        window.addEventListener("beforeinstallprompt", handler);

        // Cleanup the event listener
        return () => window.removeEventListener("beforeinstallprompt", handler);
    }, []);

    const handleInstallClick = async () => {
        if (!deferredPrompt) return;

        // Show the install prompt
        deferredPrompt.prompt();

        // Wait for the user to respond to the prompt
        const { outcome } = await deferredPrompt.userChoice;

        if (outcome === "accepted") {
            console.log("User accepted the PWA installation prompt");
        } else {
            console.log("User dismissed the PWA installation prompt");
        }

        // We can only use the prompt once, so clear it.
        setDeferredPrompt(null);
        setShowButton(false);
    };

    const handleDismissClick = () => {
        setShowButton(false);
        console.log("User dismissed the PWA installation banner.");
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