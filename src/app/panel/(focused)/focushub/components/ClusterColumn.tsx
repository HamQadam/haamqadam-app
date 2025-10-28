// src/components/board/ClusterColumn.tsx

import { Droppable } from '@hello-pangea/dnd';
import { AnimatePresence, motion } from 'framer-motion';
import {Input} from "@headlessui/react";
import NoteCard from "@/app/panel/(focused)/focushub/components/NoteCard";
import {Cluster, Note} from "@/app/panel/(focused)/focushub/components/focus-center";


interface ClusterColumnProps {
    cluster: Cluster;
    notes: Note[];
    onUpdateTitle: (clusterId: string, newTitle: string) => void;
    onEditNote: (note: Note) => void;
    onDeleteNote: (noteId: string) => void;
}

/**
 * @file Cluster Column Component
 * @description Renders a single column (e.g., "Initial Ideas") in the focus board,
 * acting as a droppable area for notes.
 */
const ClusterColumn = ({ cluster, notes, onUpdateTitle, onEditNote, onDeleteNote }: ClusterColumnProps) => {
    return (
        <div className="bg-card/50 p-4 rounded-xl shadow-lg flex flex-col min-h-0">
            <Input
                type="text"
                value={cluster.title}
                onChange={(e) => onUpdateTitle(cluster.id, e.target.value)}
                className="text-xl font-bold text-primary mb-4 bg-transparent focus:bg-secondary rounded px-2 py-1 border-b-2 border-transparent focus:border-primary focus:outline-none !ring-0"
            />
            <Droppable droppableId={cluster.id}>
                {(provided, snapshot) => (
                    <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        className={`cluster-body flex-grow space-y-3 overflow-y-auto no-scrollbar p-1 -m-1 rounded-lg transition-colors duration-200 ${snapshot.isDraggingOver ? 'bg-primary/10' : ''}`}
                    >
                        <AnimatePresence>
                            {notes.map((note, index) => (
                                <motion.div
                                    key={note.id}
                                    layout
                                    initial={{ opacity: 0, y: -20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.15 } }}
                                >
                                    <NoteCard
                                        note={note}
                                        index={index}
                                        onEdit={() => onEditNote(note)}
                                        onDelete={() => onDeleteNote(note.id)}
                                    />
                                </motion.div>
                            ))}
                        </AnimatePresence>
                        {provided.placeholder}
                    </div>
                )}
            </Droppable>
        </div>
    );
};

export default ClusterColumn;