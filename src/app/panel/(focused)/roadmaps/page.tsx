/**
 * @file src/app/panel/roadmaps/page.tsx
 * @version 5.0.0 (Final)
 * @description This final version incorporates a comprehensive and categorized list of
 * roadmap images, covering essential development paths, languages, and frameworks.
 * It is integrated with the i18n system for multilingual support (en, fa, ar) and
 * maintains the natural page scrolling behavior for a seamless user experience.
 *
 * @component RoadmapsPage
 * @returns {JSX.Element} The definitive, multilingual, and comprehensive roadmap viewer page.
 */

"use client";

import {JSX, useState} from 'react';
import { useAppContext } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import { Button } from '@/components/atoms/Button/Button';
import {useTranslator} from "@/lib/useTranslator";

// --- Comprehensive & Categorized List of Roadmaps ---

const GITHUB_IMAGE_BASE_URL = 'https://raw.githubusercontent.com/kamranahmedse/developer-roadmap/master/public/roadmaps/';

const roadmapImages = [
    // --- Core Development Paths ---
    { id: 'frontend', nameKey: 'roadmap_frontend', url: `${GITHUB_IMAGE_BASE_URL}frontend.png` },
    { id: 'backend', nameKey: 'roadmap_backend', url: `${GITHUB_IMAGE_BASE_URL}backend.png` },
    { id: 'devops', nameKey: 'roadmap_devops', url: `${GITHUB_IMAGE_BASE_URL}devops.png` },
    { id: 'full-stack', nameKey: 'roadmap_full_stack', url: `${GITHUB_IMAGE_BASE_URL}full-stack.png` },
    { id: 'software-architect', nameKey: 'roadmap_software_architect', url: `${GITHUB_IMAGE_BASE_URL}software-architect.png` },
    { id: 'cyber-security', nameKey: 'roadmap_cyber_security', url: `${GITHUB_IMAGE_BASE_URL}cyber-security.png` },

    // --- AI & Machine Learning ---
    { id: 'ai-agents', nameKey: 'roadmap_ai_agents', url: `${GITHUB_IMAGE_BASE_URL}ai-agents.png` },
    { id: 'machine_learning', nameKey: 'roadmap_machine_learning', url: `${GITHUB_IMAGE_BASE_URL}machine-learning.png` },

    // --- Languages ---
    { id: 'javascript', nameKey: 'roadmap_javascript', url: `${GITHUB_IMAGE_BASE_URL}javascript.png` },
    { id: 'python', nameKey: 'roadmap_python', url: `${GITHUB_IMAGE_BASE_URL}python.png` },
    { id: 'go', nameKey: 'roadmap_go', url: `${GITHUB_IMAGE_BASE_URL}go.png` },
    { id: 'java', nameKey: 'roadmap_java', url: `${GITHUB_IMAGE_BASE_URL}java.png` },
    { id: 'rust', nameKey: 'roadmap_rust', url: `${GITHUB_IMAGE_BASE_URL}rust.png` },

    // --- Frameworks & Technologies ---
    { id: 'react', nameKey: 'roadmap_react', url: `${GITHUB_IMAGE_BASE_URL}react.png` },
    { id: 'nodejs', nameKey: 'roadmap_nodejs', url: `${GITHUB_IMAGE_BASE_URL}nodejs.png` },
    { id: 'vue', nameKey: 'roadmap_vue', url: `${GITHUB_IMAGE_BASE_URL}vue.png` },
    { id: 'angular', nameKey: 'roadmap_angular', url: `${GITHUB_IMAGE_BASE_URL}angular.png` },
    { id: 'spring_boot', nameKey: 'roadmap_spring_boot', url: `${GITHUB_IMAGE_BASE_URL}spring-boot.png` },

    // --- Specialized Fields ---
    { id: 'game-developer', nameKey: 'roadmap_game_developer', url: `${GITHUB_IMAGE_BASE_URL}game-developer.png` },
    { id: 'blockchain', nameKey: 'roadmap_blockchain', url: `${GITHUB_IMAGE_BASE_URL}blockchain.png` },
];

const RoadmapsPage = (): JSX.Element => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language);
    // Set the initial state to the first item (Frontend)
    const [selectedRoadmap, setSelectedRoadmap] = useState(roadmapImages[0]);

    return (
        <div className="flex flex-col w-full">
            {/* Page Header */}
            <header className="flex-shrink-0 mb-8">
                <h1 className="text-4xl font-black flex items-center gap-3">
                    <Icon name="Map" className="w-10 h-10 text-primary" />
                    <span>{t('roadmaps_page_title', { defaultValue: 'Roadmaps' })}</span>
                </h1>
                <p className="mt-2 text-lg text-muted-foreground">
                    {t('roadmaps_page_description', { defaultValue: 'Visual guides for developers.' })}
                </p>
            </header>

            {/* Roadmap Selector Buttons */}
            <div className="mb-6 flex flex-wrap gap-2">
                {roadmapImages.map((roadmap) => (
                    <Button
                        key={roadmap.id}
                        variant={selectedRoadmap.id === roadmap.id ? 'primary' : 'outline'}
                        onClick={() => setSelectedRoadmap(roadmap)}
                    >
                        {t(roadmap.nameKey, {defaultValue: roadmap.id})}
                    </Button>
                ))}
            </div>

            {/* Image Display Area */}
            <div className="w-full bg-card rounded-2xl border border-border p-2 md:p-4 shadow-lg">
                <img
                    src={selectedRoadmap.url}
                    alt={t(selectedRoadmap.nameKey, {defaultValue: selectedRoadmap.id})}
                    className="w-full h-auto rounded-md"
                />
            </div>
        </div>
    );
};

export default RoadmapsPage;