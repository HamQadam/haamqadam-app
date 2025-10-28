// src/components/board/NoteCard.tsx

import { Draggable } from '@hello-pangea/dnd';
import { motion } from 'framer-motion';
import { Pencil, Trash2 } from 'lucide-react';
import {Note} from "@/app/panel/(focused)/focushub/components/focus-center";

interface NoteCardProps {
    note: Note;
    index: number;
    onEdit: () => void;
    onDelete: () => void;
}

/**
 * @file Note Card Component
 * @description Renders a single draggable note card with edit and delete controls.
 */
const NoteCard = ({ note, index, onEdit, onDelete }: NoteCardProps) => {
    return (
        <Draggable draggableId={note.id} index={index}>
            {(provided, snapshot) => (
                <motion.div
                    ref={provided.innerRef}
                    {...provided.draggableProps as any}
                    {...provided.dragHandleProps as any}
                    whileHover={{ y: -2, boxShadow: "0 4px 10px hsla(var(--primary) / 0.2)" }}
                    className={`p-3 bg-secondary rounded-lg shadow-md border-l-4 border-primary text-left cursor-grab ${snapshot.isDragging ? 'opacity-75 scale-95 shadow-xl' : ''}`}
                >
                    <p className="flex-grow text-card-foreground mb-2">{note.content}</p>
                    <div className="flex justify-end space-x-2 mt-2">
                        <button title="Edit" onClick={onEdit} className="text-yellow-400 hover:text-yellow-300">
                            <Pencil className="h-4 w-4" />
                        </button>
                        <button title="Delete" onClick={onDelete} className="text-destructive hover:opacity-80">
                            <Trash2 className="h-4 w-4" />
                        </button>
                    </div>
                </motion.div>
            )}
        </Draggable>
    );
};

export default NoteCard;