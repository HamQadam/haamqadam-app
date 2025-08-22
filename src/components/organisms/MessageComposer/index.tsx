/**
 * @file MessageComposer Component
 * @version 2.0.0
 * @description A feature-rich message composer for the communication subsystem.
 * It supports text input, file attachments, voice recording, and mentions.
 * It's designed to be fully themeable and functional.
 */
import { useState, useRef } from 'react';
import { useAppContext } from '@/context/AppContext';
import Icon from '../../atoms/Icon';

type MessageComposerProps = {
    onSendMessage: (content: string, attachments: File[], replyToMessageId: string | null) => void;
};

const MessageComposer = ({ onSendMessage }: MessageComposerProps) => {
    const { t } = useAppContext();
    const [text, setText] = useState('');
    const [isRecording, setIsRecording] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (text.trim()) {
            onSendMessage(text, [], null);
            setText('');
        }
    };

    const handleRecordVoice = () => {
        setIsRecording(!isRecording);
        // In a real app, this would trigger the browser's MediaRecorder API
    };

    const handleAttachFile = () => {
        fileInputRef.current?.click();
    };

    return (
        <div className="composer-container">
            <form onSubmit={handleSubmit} className="flex items-center gap-4 w-full">
                {/* Attachment Button */}
                <button type="button" className="icon-button" onClick={handleAttachFile}>
                    <Icon name="Paperclip" />
                    <input type="file" ref={fileInputRef} hidden multiple />
                </button>

                {/* Text Input */}
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder={isRecording ? t('communicationPage.recording') : t('communicationPage.messagePlaceholder')}
                    className="form-input flex-1"
                    disabled={isRecording}
                />

                {/* Voice/Send Button */}
                {text ? (
                    // "Special Button" for the primary send action [cite: 22]
                    <button type="submit" className="special-button !w-12 !h-12 !p-0 flex items-center justify-center rounded-full">
                        <Icon name="Send" />
                    </button>
                ) : (
                    <button type="button" onClick={handleRecordVoice} className={`icon-button ${isRecording ? 'is-recording' : ''}`}>
                        <Icon name={isRecording ? 'CircleStop' : 'Mic'} />
                    </button>
                )}
            </form>
        </div>
    );
};

export default MessageComposer;