// src/types/projects.ts (New File)
import { Project } from '@/types';

export interface ProjectsPageProps {
    projects: Project[];
    onNewProject: () => void;
}