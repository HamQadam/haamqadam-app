/**
 * @file Rich Text Editor (Mock Component)
 * @description Simulates a modern rich text editor like Tiptap or Lexical.
 * @version 1.0.0
 */
"use client";
import { useState } from 'react';
import Icon from '@/components/atoms/Icon';

type RichTextEditorProps = {
    content: string;
    onChange: (newContent: string) => void;
};

const RichTextEditor = ({ content, onChange }: RichTextEditorProps) => {
    // This is a simplified mock. A real implementation would use a library.
    return (
        <div className="border border-border rounded-lg overflow-hidden">
            <div className="flex items-center gap-2 p-2 border-b border-border bg-muted/50">
                <button type="button" className="p-2 rounded hover:bg-background"><Icon name="Bold" /></button>
                <button type="button" className="p-2 rounded hover:bg-background"><Icon name="Italic" /></button>
                <button type="button" className="p-2 rounded hover:bg-background"><Icon name="Link" /></button>
            </div>
            <textarea
                value={content}
                onChange={(e) => onChange(e.target.value)}
                className="w-full h-96 p-4 bg-transparent focus:outline-none resize-none"
                placeholder="داستان خود را اینجا بنویسید..."
            />
        </div>
    );
};

export default RichTextEditor;