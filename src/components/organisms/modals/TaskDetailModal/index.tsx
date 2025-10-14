/**
 * @file Task Detail Modal Component
 * @description A fully interactive modal to display and edit task details.
 * @version 2.0.0
 */
"use client";

import { useRef, useState, useEffect, ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import { useOnClickOutside } from '@/hooks/useOnClickOutside';
import { UserSummary } from '@/types';
import Icon from '@/components/atoms/Icon';
import UserAvatar from '@/components/atoms/UserAvatar';
import './TaskDetailModal.css';
import AssigneeSelector from "@/components/molecules/AssigneeSelector";
import {Task} from "@/types/tasks";
import {useTranslator} from "@/lib/useTranslator";

type TaskDetailModalProps = {
    task: Task | null;
    isOpen: boolean;
    onClose: () => void;
    onUpdateTask: (updatedTask: Task) => void;
};

// Mock Data
const mockUsers: UserSummary[] = [
    // { id: 'user-123', fullName: { fa: 'سارا رضایی' } } as UserSummary,
    // { id: 'user-456', fullName: { fa: 'علی محمدی' } } as UserSummary,
];
type MockComment = { author: UserSummary, text: string };
type MockAttachment = { name: string, type: 'image' | 'file', url: string };

const TaskDetailModal = ({ task: initialTask, isOpen, onClose, onUpdateTask }: TaskDetailModalProps) => {
    const { state: { language: currentLang, user } } = useAppContext();
    const t = useTranslator(currentLang)
    const modalRef = useRef<HTMLDivElement>(null);
    useOnClickOutside(modalRef, onClose);

    // Use local state for the task to manage edits internally
    const [task, setTask] = useState<Task | null>(initialTask);


    // Mock data for sub-tasks and comments
    const [subTasks] = useState<any[]>( [
        { id: 'sub1', title: 'طراحی اولیه وایرفریم', completed: true },
        { id: 'sub2', title: 'پیاده‌سازی کامپوننت اصلی', completed: true },
        { id: 'sub3', title: 'نوشتن تست‌های واحد', completed: false },
    ]);


    // Local state for interactive elements
    const [comments, setComments] = useState<MockComment[]>([{ author: {
            fullName: {fa: 'سارا رضایی'},
            id: '',
            profilePictureUrl: ''
        }, text: 'لطفاً داکیومنت‌های مربوط به API را ضمیمه کنید.' },]);
    const [newComment, setNewComment] = useState('');
    const [attachments, setAttachments] = useState<MockAttachment[]>([]);

    useEffect(() => {
        setTask(initialTask);
        // Reset local state when a new task is opened
        if (initialTask) {
            setComments([{ author: mockUsers[0], text: 'لطفاً داکیومنت‌های مربوط به API را ضمیمه کنید.' }]);
            setAttachments([{ name: 'wireframe-v1.fig', type: 'file', url: '#' }]);
        }
    }, [initialTask]);

    if (!task) return null;

    const handleUpdate = (updatedField: Partial<Task>) => {
        const updatedTask = { ...task, ...updatedField };
        setTask(updatedTask); // Update local state immediately
        onUpdateTask(updatedTask); // Bubble up the change to the parent
    };

    const handleStatusChange = (newStatus: Task['status']) => {
        const updatedTask = { ...task, status: newStatus };
        setTask(updatedTask); // Update local state immediately
        onUpdateTask(updatedTask); // Bubble up the change to the parent
    };

    const handleCommentSubmit = () => {
        if (!newComment.trim() || !user) return;
        const comment: MockComment = { author: user as UserSummary, text: newComment };
        setComments(prev => [...prev, comment]);
        setNewComment('');
    };

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const newFiles = Array.from(e.target.files).map(file => ({
                name: file.name,
                type: file.type.startsWith('image/') ? 'image' : 'file',
                url: URL.createObjectURL(file)
            } as MockAttachment));
            setAttachments(prev => [...prev, ...newFiles]);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm"
                >
                    <motion.div
                        ref={modalRef}
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="task-detail-modal"
                    >
                        {/* Header */}
                        <div className="modal-header">
                            <Icon name="SquareKanban" className="w-6 h-6 text-primary" />
                            <h2 className="modal-title">{task.title[currentLang]}</h2>
                            <button onClick={onClose} className="modal-close-btn"><Icon name="X" size={24} /></button>
                        </div>

                        {/* Main Content */}
                        <div className="modal-content">
                            {/* Meta Info with Status Changer */}
                            <div className="meta-grid">
                                <div className="meta-item">
                                    <span className="meta-label">{t('board.status.title')}</span>
                                    <div className="status-changer">
                                        {(['TODO', 'IN_PROGRESS', 'IN_REVIEW', 'DONE'] as const).map(status => (
                                            <button key={status} onClick={() => handleStatusChange(status)} className={task.status === status ? 'active' : ''}>
                                                {t(`board.status.${status}`)}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div className="meta-item">
                                    <span className="meta-label">مسئول</span>
                                    {/* INTEGRATION of AssigneeSelector */}
                                    <AssigneeSelector
                                        allMembers={mockUsers}
                                        currentAssignee={task.assignee}
                                        onSelect={(assignee) => handleUpdate({ assignee })}
                                    />
                                </div>
                                <div className="meta-item">
                                    <span className="meta-label">اولویت</span>
                                    <span className="meta-value priority-badge">{t(`board.priority.${task.priority}`)}</span>
                                </div>
                            </div>

                            {/* Attachments Section */}
                            <div className="content-section">
                                <h3 className="section-title">فایل‌های ضمیمه</h3>
                                <div className="attachment-list">
                                    {attachments.map((file, index) => (
                                        <a key={index} href={file.url} target="_blank" rel="noreferrer" className="attachment-item">
                                            <Icon name={file.type === 'image' ? 'FileImage' : 'FileText'} />
                                            <span>{file.name}</span>
                                        </a>
                                    ))}
                                    <label htmlFor="file-upload" className="attachment-add-btn">
                                        <Icon name="Paperclip" /> افزودن فایل
                                        <input id="file-upload" type="file" multiple hidden onChange={handleFileChange} />
                                    </label>
                                </div>
                            </div>

                            {/* Sub-tasks */}
                            <div className="content-section">
                                <h3 className="section-title">زیرمجموعه وظایف</h3>
                                <div className="subtask-list">
                                    {subTasks.map(sub => (
                                        <div key={sub.id} className={`subtask-item ${sub.completed ? 'completed' : ''}`}>
                                            <Icon name={sub.completed ? "CircleCheckBig" : "Circle"} />
                                            <span>{sub.title}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Comments Section */}
                            <div className="content-section">
                                <h3 className="section-title">نظرات</h3>
                                <div className="comment-list">
                                    {comments.map((comment, index) => (
                                        <div key={index} className="comment-item">
                                            <UserAvatar user={comment.author} size="sm" />
                                            <p>{comment.text}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Footer / Actions */}
                        <div className="modal-footer">
                            <input
                                type="text"
                                placeholder="نظر خود را بنویسید..."
                                className="form-input"
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleCommentSubmit()}
                            />
                            <button onClick={handleCommentSubmit} className="btn-primary">ارسال</button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default TaskDetailModal;