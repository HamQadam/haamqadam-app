// src/components/organisms/ChatPlaceholder/index.tsx (New Component)

/**
 * @file ChatPlaceholder
 * @version 1.0.0
 * @description A placeholder component displayed when no conversation is selected.
 */
"use client";

import Icon from "@/components/atoms/Icon";
import { useAppContext } from "@/context/AppContext";
import {useTranslator} from "@/lib/useTranslator";

const ChatPlaceholder = () => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language)

    return (
        <div className="hidden md:flex flex-1 flex-col items-center justify-center text-center text-muted-foreground p-8 bg-background h-full">
            <Icon name="MessagesSquare" size={48} className="mb-4" />
            <h2 className="text-xl font-bold">{t('communicationPage.selectConversation')}</h2>
            <p>{t('communicationPage.selectConversationHint')}</p>
        </div>
    );
};

export default ChatPlaceholder;