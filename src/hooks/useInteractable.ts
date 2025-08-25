/**
 * @file useInteractable.ts
 * @version 1.0.0
 * @description A custom React hook to make any component "interactable".
 * It handles context menu (right-click) and long-press events, dispatching
 * an action to open the UniversalContextMenu with the target entity's data.
 */

import { useCallback, useRef } from 'react';
import { useAppContext } from '@/context/AppContext';
import { InteractableEntity } from '@/types';

interface UseInteractableProps {
    entity: InteractableEntity;
}

/**
 * Attaches interaction event handlers to a component.
 * @param {UseInteractableProps} props - The entity information for context.
 * @returns An object with props to spread onto the wrapper element.
 */
export const useInteractable = ({ entity }: UseInteractableProps) => {
    const { dispatch } = useAppContext();
    const pressTimer = useRef<NodeJS.Timeout>(null);

    const openMenu = useCallback((e: React.MouseEvent | React.TouchEvent) => {
        e.preventDefault();
        e.stopPropagation();

        const position = {
            x: 'touches' in e ? e.touches[0].clientX : e.clientX,
            y: 'touches' in e ? e.touches[0].clientY : e.clientY,
        };

        dispatch({
            type: 'OPEN_CONTEXT_MENU',
            payload: { entity, position },
        });
    }, [dispatch, entity]);

    // --- Event Handlers ---

    const handleContextMenu = (e: React.MouseEvent) => {
        openMenu(e);
    };

    const handleTouchStart = (e: React.TouchEvent) => {
        // Start a timer on touch start
        pressTimer.current = setTimeout(() => {
            openMenu(e);
        }, 500); // 500ms for a long press
    };

    const handleTouchEnd = () => {
        // Clear the timer if touch ends before 500ms
        clearTimeout(pressTimer.current);
    };

    const handleTouchMove = () => {
        // Clear the timer if the user starts dragging
        clearTimeout(pressTimer.current);
    };

    return {
        // Props to be spread onto the component's wrapper
        wrapperProps: {
            onContextMenu: handleContextMenu,
            onTouchStart: handleTouchStart,
            onTouchEnd: handleTouchEnd,
            onTouchMove: handleTouchMove,
            style: { cursor: 'context-menu' }, // Visual cue
        },
    };
};