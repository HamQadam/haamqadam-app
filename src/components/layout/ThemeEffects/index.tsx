// src/components/layout/ThemeEffects.tsx
"use client";
import { useAppContext } from "@/context/AppContext";
import './ThemeEffects.css'; // A new CSS file for our effects

const SnowEffect = () => (
    <div className="snowflakes" aria-hidden="true">
        {[...Array(50)].map((_, i) => <div className="snowflake" key={i}>❅</div>)}
    </div>
);

const StarfieldEffect = () => (
    <div className="starfield">
        <div className="stars"></div>
        <div className="twinkling"></div>
        <div className="shooting-star"></div>
    </div>
);

const ThemeEffects = () => {
    const { state } = useAppContext();

    const { theme } = state;
    switch (theme) {
        case 'festive':
        case 'winter':
            return <SnowEffect />;
        case 'nebula':
        case 'cyberpunk-alley':
        case 'sith-empire':
            return <StarfieldEffect />;
        // Add more cases for other themes
        default:
            return null; // No effect for other themes
    }
};

export default ThemeEffects;