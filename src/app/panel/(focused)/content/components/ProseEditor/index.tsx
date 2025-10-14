/**
 * @file Prose Editor Component
 * @description A beautiful, mock, Notion-style rich text editor.
 * @version 1.0.0
 */
"use client";
import React from 'react';
import Icon from '@/components/atoms/Icon';
import './ProseEditor.css';

type ProseEditorProps = {
    content: string;
    onChange: (newContent: string) => void;
};

const ToolbarButton = ({ icon, label }: { icon: React.ComponentProps<typeof Icon>['name'], label: string }) => (
    <button type="button" className="prose-toolbar-button" title={label}>
        <Icon name={icon} />
    </button>
);

const ProseEditor = ({ content, onChange }: ProseEditorProps) => {
    return (
        <div className="prose-editor-wrapper">
            <div className="prose-toolbar">
                <ToolbarButton icon="Bold" label="Bold" />
                <ToolbarButton icon="Italic" label="Italic" />
                <ToolbarButton icon="Underline" label="Underline" />
                <ToolbarButton icon="Strikethrough" label="Strikethrough" />
                <div className="toolbar-divider" />
                <ToolbarButton icon="Heading2" label="Heading" />
                <ToolbarButton icon="List" label="Bullet List" />
                <ToolbarButton icon="ListOrdered" label="Numbered List" />
                <div className="toolbar-divider" />
                <ToolbarButton icon="Link" label="Hyperlink" />
                <ToolbarButton icon="ImagePlus" label="Add Image" />
                <ToolbarButton icon="FilePlus" label="Attach File" />
            </div>
            <textarea
                value={content}
                onChange={(e) => onChange(e.target.value)}
                className="prose-editor-textarea"
                placeholder="داستان خود را اینجا بنویسید..."
            />
        </div>
    );
};

export default ProseEditor;