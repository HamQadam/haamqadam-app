/**
 * @file MessageComposer Component
 * @version 3.0.0
 * @description Feature-rich composer with text, file, voice, and mention capabilities.
 */
"use client";
import { useState, useRef, useEffect } from 'react';
import { useAppContext } from '@/context/AppContext';
import Icon from '../../atoms/Icon';
import { motion } from 'framer-motion';

type MessageComposerProps = {
    onSendMessage: (content: string, type?: 'TEXT' | 'VOICE', duration?: number) => void;
};

const MessageComposer = ({ onSendMessage }: MessageComposerProps) => {
    const { t } = useAppContext();
    const [text, setText] = useState('');
    const [isRecording, setIsRecording] = useState(false);
    const [recordingTime, setRecordingTime] = useState(0);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const intervalRef = useRef<NodeJS.Timeout>(null);

    useEffect(() => {
        if (isRecording) {
            intervalRef.current = setInterval(() => {
                setRecordingTime(prev => prev + 1);
            }, 1000);
        } else {
            clearInterval(intervalRef.current);
            setRecordingTime(0);
        }
        return () => clearInterval(intervalRef.current);
    }, [isRecording]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (text.trim()) {
            onSendMessage(text, 'TEXT');
            setText('');
        }
    };

    const handleToggleRecord = () => {
        if (isRecording) {
            // Stop recording and send voice message
            onSendMessage('', 'VOICE', recordingTime);
        }
        setIsRecording(!isRecording);
    };

    return (
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <button type="button" className="btn-secondary !p-3 rounded-full" onClick={() => fileInputRef.current?.click()}>
                <Icon name="Paperclip" />
                <input type="file" ref={fileInputRef} hidden multiple />
            </button>
            <button type="button" className="btn-secondary !p-3 rounded-full">
                <Icon name="AtSign" />
            </button>

            <div className="relative flex-1">
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder={t('communicationPage.messagePlaceholder')}
                    className="form-input !rounded-full !ps-5"
                    disabled={isRecording}
                />
                {isRecording && (
                    <motion.div initial={{width: 0}} animate={{width: '100%'}} className="absolute inset-0 bg-destructive/20 rounded-full flex items-center px-4 justify-between">
                        <div className="w-3 h-3 rounded-full bg-destructive animate-pulse"></div>
                        <span className="font-mono text-sm text-destructive">{new Date(recordingTime * 1000).toISOString().substr(14, 5)}</span>
                    </motion.div>
                )}
            </div>

            {text ? (
                <button type="submit" className="btn-special !w-12 !h-12 !p-0 flex items-center justify-center rounded-full">
                    <Icon name="Send" />
                </button>
            ) : (
                <button type="button" onClick={handleToggleRecord} className={`btn-secondary !w-12 !h-12 !p-0 flex items-center justify-center rounded-full transition-colors ${isRecording ? '!bg-destructive text-destructive-foreground' : ''}`}>
                    <Icon name={isRecording ? 'CircleStop' : 'Mic'} />
                </button>
            )}
        </form>
    );
};

export default MessageComposer;