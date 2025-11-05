
import React, { useState } from 'react';
import { Screen, Project, KanbanStatus } from '../types';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { PlusIcon, VideoIcon, ScriptIcon, IdeasIcon } from '../components/icons';

const mockProjects: Project[] = [
    { id: 1, name: 'AI Gadgets Review', description: 'Unboxing the latest AI hardware.', progress: 75, dueDate: 'Oct 28', pinned: false, team: [], kanbanStatus: 'Edit', icon: VideoIcon },
    { id: 2, name: 'Japan Travel Vlog', description: 'Exploring the streets of Tokyo.', progress: 25, dueDate: 'Nov 05', pinned: true, team: [], kanbanStatus: 'Script', icon: VideoIcon },
    { id: 3, name: 'React State Management', description: 'A deep dive into Zustand vs Redux.', progress: 10, dueDate: 'Nov 12', pinned: false, team: [], kanbanStatus: 'Idea', icon: ScriptIcon },
    { id: 4, name: 'New Podcast Intro', description: 'Create a catchy new jingle.', progress: 90, dueDate: 'Oct 25', pinned: false, team: [], kanbanStatus: 'Edit', icon: IdeasIcon },
    { id: 5, name: 'TikTok Dance Challenge', description: 'Learn the latest viral dance.', progress: 50, dueDate: 'Oct 30', pinned: false, team: [], kanbanStatus: 'Shoot', icon: VideoIcon },
];

const KANBAN_COLUMNS: KanbanStatus[] = ['Idea', 'Script', 'Shoot', 'Edit', 'Publish'];

const ProjectCard: React.FC<{ project: Project; onDragStart: (e: React.DragEvent<HTMLDivElement>, projectId: number) => void; }> = ({ project, onDragStart }) => (
    <div 
        draggable
        onDragStart={(e) => onDragStart(e, project.id)}
        className="bg-dark-card p-3 rounded-lg border border-dark-border cursor-grab active:cursor-grabbing transition-all duration-200 hover:-translate-y-1 active:scale-95 active:shadow-xl active:shadow-black/30"
    >
        <h4 className="font-bold text-light-text text-sm mb-1">{project.name}</h4>
        <p className="text-xs text-medium-text mb-2">{project.description}</p>
        <div className="flex justify-between items-center">
            <span className="text-xs text-medium-text">{project.dueDate}</span>
            <div className="flex -space-x-2">
                <img src={`https://i.pravatar.cc/150?u=${project.id}a`} alt="user" className="w-5 h-5 rounded-full border-2 border-dark-card"/>
                <img src={`https://i.pravatar.cc/150?u=${project.id}b`} alt="user" className="w-5 h-5 rounded-full border-2 border-dark-card"/>
            </div>
        </div>
    </div>
);

const KanbanColumn: React.FC<{
    status: KanbanStatus;
    projects: Project[];
    onDragStart: (e: React.DragEvent<HTMLDivElement>, projectId: number) => void;
    onDrop: (e: React.DragEvent<HTMLDivElement>, status: KanbanStatus) => void;
}> = ({ status, projects, onDragStart, onDrop }) => {
    const [isOver, setIsOver] = useState(false);
    return (
        <div 
            onDragOver={(e) => { e.preventDefault(); setIsOver(true); }}
            onDragLeave={() => setIsOver(false)}
            onDrop={(e) => { onDrop(e, status); setIsOver(false); }}
            className={`flex-shrink-0 w-72 h-full bg-dark-bg rounded-lg p-2 transition-colors ${isOver ? 'bg-dark-border' : ''}`}
        >
            <h3 className="font-semibold text-medium-text text-sm p-2 mb-2">{status} <span className="text-xs">({projects.length})</span></h3>
            <div className="space-y-3">
                {projects.map(p => <ProjectCard key={p.id} project={p} onDragStart={onDragStart} />)}
            </div>
        </div>
    );
};

export const PlanScreen: React.FC<{ onNavigate: (screen: Screen) => void }> = ({ onNavigate }) => {
    const [projects, setProjects] = useState<Project[]>(mockProjects);

    const handleDragStart = (e: React.DragEvent<HTMLDivElement>, projectId: number) => {
        e.dataTransfer.setData("projectId", projectId.toString());
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>, newStatus: KanbanStatus) => {
        const projectId = parseInt(e.dataTransfer.getData("projectId"));
        setProjects(prevProjects => prevProjects.map(p => 
            p.id === projectId ? { ...p, kanbanStatus: newStatus } : p
        ));
    };
    
    return (
        <ScreenWrapper title="Plan">
            <div className="flex justify-between items-center mb-4 px-4 sm:px-0">
                <h2 className="text-2xl font-bold text-light-text">Content Pipeline</h2>
                <button className="bg-brand-orange text-black font-bold py-2 px-4 rounded-full flex items-center gap-2 text-sm transition-transform hover:scale-105">
                    <PlusIcon className="w-5 h-5" />
                    New Project
                </button>
            </div>
            
            <div className="flex gap-4 overflow-x-auto h-[calc(100vh-12rem)] pb-4 -mx-4 sm:mx-0 px-4 sm:px-0">
                {KANBAN_COLUMNS.map((status, index) => (
                    <div key={status} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'backwards' }}>
                        <KanbanColumn 
                            status={status}
                            projects={projects.filter(p => p.kanbanStatus === status)}
                            onDragStart={handleDragStart}
                            onDrop={handleDrop}
                        />
                    </div>
                ))}
            </div>
        </ScreenWrapper>
    );
};