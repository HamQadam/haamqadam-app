// src/hooks/useMediaQuery.ts (New File)

/**
 * @file useMediaQuery Hook
 * @description A custom React hook that tracks the state of a CSS media query.
 * @version 1.0.0
 */
"use client";

import { useState, useEffect } from 'react';

/**
 * A custom hook that listens for a CSS media query and returns whether it matches.
 * It updates automatically when the viewport size changes.
 * @param {string} query The CSS media query string to watch (e.g., '(min-width: 768px)').
 * @returns {boolean} `true` if the query matches, otherwise `false`.
 */
export const useMediaQuery = (query: string): boolean => {
    // State to store whether the media query matches or not.
    // We initialize it to `false` and let the effect update it.
    const [matches, setMatches] = useState<boolean>(false);

    useEffect(() => {
        // `window.matchMedia` is the browser API to check media queries.
        const mediaQueryList = window.matchMedia(query);

        // Handler to update the state whenever the match status changes.
        const handleChange = (event: MediaQueryListEvent) => {
            setMatches(event.matches);
        };

        // Set the initial value on component mount.
        setMatches(mediaQueryList.matches);

        // Add the event listener for changes (e.g., user resizes the window).
        // Using `addEventListener` is the modern approach.
        mediaQueryList.addEventListener('change', handleChange);

        // Cleanup function: remove the event listener when the component unmounts
        // to prevent memory leaks.
        return () => {
            mediaQueryList.removeEventListener('change', handleChange);
        };
    }, [query]); // Re-run the effect only if the query string changes.

    return matches;
};