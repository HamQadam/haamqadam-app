// src/components/FocusCenter.tsx
"use client";

import { useState, useEffect, useCallback } from 'react';
import { DragDropContext, DropResult } from '@hello-pangea/dnd';
import { motion } from 'framer-motion';
import { Plus, FolderOpen, FileUp } from 'lucide-react';

import { useTranslator } from '@/lib/useTranslator';
import {Note, Session} from "@/app/panel/(focused)/focushub/components/focus-center";
import {useAppContext} from "@/context/AppContext";
import Button from "@/components/atoms/Button";
import ClusterColumn from "@/app/panel/(focused)/focushub/components/ClusterColumn";



const STORAGE_KEY = 'focusCenterSessions';

/**
 * @file Focus Center Main Component
 * @description This is the core stateful component that manages the application logic,
 * state, and renders the main UI for the Focus Center tool.
 */
const FocusCenter = () => {
    const {state: {language}} = useAppContext();
    const t = useTranslator(language);

    const [sessions, setSessions] = useState<Session[]>([]);
    const [currentSession, setCurrentSession] = useState<Session | null>(null);
    const [newNoteContent, setNewNoteContent] = useState('');

    // Modal States
    const [editingNote, setEditingNote] = useState<Note | null>(null);
    const [isSessionModalOpen, setSessionModalOpen] = useState(false);
    const [isReportModalOpen, setReportModalOpen] = useState(false);

    useEffect(() => {
        console.log(editingNote, isReportModalOpen, isSessionModalOpen);
    }, []);
    // --- Session Management ---

    const createNewSession = useCallback((saveOld: boolean = true) => {
        if (saveOld && currentSession) {
            const sessionIndex = sessions.findIndex(s => s.id === currentSession.id);
            const newSessions = [...sessions];
            if (sessionIndex !== -1) {
                newSessions[sessionIndex] = currentSession;
            } else {
                newSessions.push(currentSession);
            }
            setSessions(newSessions);
        }

        const newSession: Session = {
            id: crypto.randomUUID(),
            title: '',
            notes: [],
            clusters: [
                { id: 'inbox', title: 'Initial Ideas' },
                { id: 'processing', title: 'Requirements' },
                { id: 'action-plan', title: 'Action Plan' },
            ],
            synthesisText: '',
            createdAt: Date.now(),
        };
        setCurrentSession(newSession);
        setSessions(prev => [...prev, newSession]);
    }, [currentSession, sessions]);

    useEffect(() => {
        try {
            const storedData = localStorage.getItem(STORAGE_KEY);
            const loadedSessions: Session[] = storedData ? JSON.parse(storedData) : [];
            if (loadedSessions.length > 0) {
                setSessions(loadedSessions);
                setCurrentSession(loadedSessions[loadedSessions.length - 1]);
            } else {
                createNewSession(false);
            }
        } catch (error) {
            console.error("Failed to load sessions from local storage:", error);
            createNewSession(false);
        }
    }, [createNewSession]);

    useEffect(() => {
        if (!currentSession || sessions.length === 0) return;

        const sessionIndex = sessions.findIndex(s => s.id === currentSession.id);
        const updatedSessions = [...sessions];
        if (sessionIndex !== -1) {
            updatedSessions[sessionIndex] = currentSession;
        } else {
            // This case should be handled by createNewSession, but as a fallback
            updatedSessions.push(currentSession);
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedSessions));
    }, [currentSession, sessions]);

    // const loadSession = (sessionId: string) => {
    //     const sessionToLoad = sessions.find(s => s.id === sessionId);
    //     if (sessionToLoad) {
    //         setCurrentSession(sessionToLoad);
    //         setSessionModalOpen(false);
    //     }
    // };
    //
    // const deleteSession = (sessionId: string) => {
    //     const updatedSessions = sessions.filter(s => s.id !== sessionId);
    //     setSessions(updatedSessions);
    //     if (currentSession?.id === sessionId) {
    //         if (updatedSessions.length > 0) {
    //             setCurrentSession(updatedSessions[updatedSessions.length - 1]);
    //         } else {
    //             createNewSession(false);
    //         }
    //     }
    // };

    // --- Note & Cluster Handlers ---

    const handleUpdateCurrentSession = (updates: Partial<Session>) => {
        if (currentSession) {
            setCurrentSession(prev => prev ? { ...prev, ...updates } : null);
        }
    };

    const handleAddNote = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newNoteContent.trim() || !currentSession) return;
        const newNote: Note = {
            id: crypto.randomUUID(),
            content: newNoteContent.trim(),
            clusterId: 'inbox',
        };
        handleUpdateCurrentSession({ notes: [...currentSession.notes, newNote] });
        setNewNoteContent('');
    };

    // const handleUpdateNote = (noteId: string, newContent: string) => {
    //     if (!currentSession) return;
    //     const updatedNotes = currentSession.notes.map(n =>
    //         n.id === noteId ? { ...n, content: newContent } : n
    //     );
    //     handleUpdateCurrentSession({ notes: updatedNotes });
    //     setEditingNote(null);
    // };

    const handleDeleteNote = (noteId: string) => {
        if (!currentSession) return;
        const updatedNotes = currentSession.notes.filter(n => n.id !== noteId);
        handleUpdateCurrentSession({ notes: updatedNotes });
    };

    const handleUpdateClusterTitle = (clusterId: string, newTitle: string) => {
        if (!currentSession) return;
        const updatedClusters = currentSession.clusters.map(c =>
            c.id === clusterId ? { ...c, title: newTitle } : c
        );
        handleUpdateCurrentSession({ clusters: updatedClusters });
    };

    // --- Drag & Drop ---

    const onDragEnd = (result: DropResult) => {
        const { source, destination, draggableId } = result;
        if (!destination || !currentSession) return;

        if (source.droppableId === destination.droppableId && source.index === destination.index) {
            return;
        }

        const noteToMove = currentSession.notes.find(n => n.id === draggableId);
        if (!noteToMove) return;

        const updatedNote = { ...noteToMove, clusterId: destination.droppableId };
        const updatedNotes = currentSession.notes.map(n => n.id === draggableId ? updatedNote : n);
        handleUpdateCurrentSession({ notes: updatedNotes });
    };

    if (!currentSession) {
        return <div>Loading...</div>; // Or a proper loading spinner
    }

    return (
        <div className="max-w-8xl mx-auto h-[95vh] flex flex-col p-4 sm:p-6 lg:p-8">
            {/* Modals */}
            {/*<EditNoteModal*/}
            {/*    isOpen={!!editingNote}*/}
            {/*    onClose={() => setEditingNote(null)}*/}
            {/*    note={editingNote}*/}
            {/*    onSave={handleUpdateNote}*/}
            {/*/>*/}
            {/*<SessionManagerModal*/}
            {/*    isOpen={isSessionModalOpen}*/}
            {/*    onClose={() => setSessionModalOpen(false)}*/}
            {/*    sessions={sessions}*/}
            {/*    onLoad={loadSession}*/}
            {/*    onDelete={deleteSession}*/}
            {/*/>*/}
            {/*<ReportModal*/}
            {/*    isOpen={isReportModalOpen}*/}
            {/*    onClose={() => setReportModalOpen(false)}*/}
            {/*    session={currentSession}*/}
            {/*/>*/}

            {/* Header */}
            <header className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
                <div className="flex-grow w-full">
                    <input
                        type="text"
                        id="session-title"
                        placeholder={t('session.titlePlaceholder')}
                        className="w-full p-3 text-2xl font-bold bg-transparent border-b-2 border-muted focus:border-primary !ring-0 !ring-offset-0"
                        value={currentSession.title}
                        onChange={(e) => handleUpdateCurrentSession({ title: e.target.value })}
                    />
                </div>
                <div className="flex items-center space-x-2">
                    <Button variant="special" onClick={() => setReportModalOpen(true)}>
                        <FileUp className="h-4 w-4" />
                        {t('buttons.generateReport')}
                    </Button>
                    <Button variant="secondary" onClick={() => setSessionModalOpen(true)}>
                        <FolderOpen className="h-4 w-4" />
                        {t('buttons.loadSession')}
                    </Button>
                    <Button onClick={() => createNewSession()}>
                        <Plus className="h-4 w-4" />
                        {t('buttons.newSession')}
                    </Button>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-grow grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-0">
                <div className="lg:col-span-2 flex flex-col gap-4 min-h-0">
                    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                        <form onSubmit={handleAddNote}>
                            <input
                                autoFocus
                                id="new-note-content"
                                placeholder={t('session.newNotePlaceholder')}
                                value={newNoteContent}
                                onChange={(e) => setNewNoteContent(e.target.value)}
                            />
                        </form>
                    </motion.div>

                    <DragDropContext onDragEnd={onDragEnd}>
                        <div className="flex-grow grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 min-h-0">
                            {currentSession.clusters.map(cluster => (
                                <ClusterColumn
                                    key={cluster.id}
                                    cluster={cluster}
                                    notes={currentSession.notes.filter(n => n.clusterId === cluster.id)}
                                    onUpdateTitle={handleUpdateClusterTitle}
                                    onEditNote={setEditingNote}
                                    onDeleteNote={handleDeleteNote}
                                />
                            ))}
                        </div>
                    </DragDropContext>
                </div>

                <div className="lg:col-span-1 bg-card/50 p-4 rounded-xl shadow-2xl flex flex-col">
                    <h3 className="text-xl font-bold text-primary mb-4 border-b border-border pb-2">
                        {t('session.synthesisPadTitle')}
                    </h3>
                    <textarea
                        id="synthesis-pad"
                        placeholder={t('session.synthesisPadPlaceholder')}
                        className="w-full h-full flex-grow resize-none no-scrollbar"
                        value={currentSession.synthesisText}
                        onChange={(e) => handleUpdateCurrentSession({ synthesisText: e.target.value })}
                    />
                </div>
            </main>
        </div>
    );
};

export default FocusCenter;