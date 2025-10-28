// src/components/organisms/MessageComposer/index.tsx (Refactored)

/**
 * @file MessageComposer Component
 * @version 4.0.0
 * @description A pure component for composing messages. Manages local UI state for
 * text input and recording, but delegates sending logic via `onSendMessage`.
 */
"use client";
import { useState, useRef } from 'react';
import { useAppContext } from '@/context/AppContext';
import Icon from '@/components/atoms/Icon';
import { MessageComposerProps } from '@/types/communication';
import {useTranslator} from "@/lib/useTranslator";

const MessageComposer = ({ onSendMessage, isSending }: MessageComposerProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language)
    const [text, setText] = useState('');
    const [isRecording, setIsRecording] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (text.trim() && !isSending) {
            onSendMessage({ type: 'TEXT', body: text });
            setText('');
        }
    };

    const handleToggleRecord = () => {
        // In a real implementation, this would trigger a browser API to start/stop recording.
        // The resulting audio blob would then be sent up.
        // For now, we simulate the state change.
        if (isRecording) {
            // Placeholder for sending a recorded voice message
            onSendMessage({ type: 'VOICE', body: 'voice_message.mp3', duration: 15 });
        }
        setIsRecording(!isRecording);
    };

    return (
        <div className="p-4 border-t border-border bg-card">
            <form onSubmit={handleSubmit} className="flex items-center gap-3">
                {/* File and Mention buttons */}
                <button type="button" className="btn-icon" onClick={() => fileInputRef.current?.click()}>
                    <Icon name="Paperclip" />
                    <input type="file" ref={fileInputRef} hidden multiple />
                </button>
                <button type="button" className="btn-icon">
                    <Icon name="AtSign" />
                </button>

                {/* Text Input */}
                <div className="relative flex-1">
                    <input
                        type="text"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder={t('communicationPage.messagePlaceholder')}
                        className="w-full form-input bg-muted border-none rounded-full px-5 py-3 focus:ring-2 focus:ring-primary"
                        disabled={isSending || isRecording}
                    />
                </div>

                {/* Send or Record Button */}
                {text ? (
                    <button type="submit" className="btn-special btn-icon" disabled={isSending}>
                        <Icon name="Send" />
                    </button>
                ) : (
                    <button type="button" onClick={handleToggleRecord} className={`btn-icon ${isRecording ? 'text-destructive' : ''}`}>
                        <Icon name={isRecording ? 'CircleStop' : 'Mic'} />
                    </button>
                )}
            </form>
        </div>
    );
};

export default MessageComposer;