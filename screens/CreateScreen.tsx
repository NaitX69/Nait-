

import React, { useState } from 'react';
import { Screen } from '../types';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { 
    IdeasIcon, ScriptIcon, VoiceIcon, VideoIcon, 
    ThumbnailIcon, SEOIcon, SearchIcon
} from '../components/icons';

const ToolGrid: React.FC<{onNavigate: (screen: Screen) => void; filter: string;}> = ({ onNavigate, filter }) => {
    const allTools = [
        { name: 'Ideas', description: 'Generate viral ideas', icon: IdeasIcon, screen: Screen.Ideas },
        { name: 'Script', description: 'Write a script with AI', icon: ScriptIcon, screen: Screen.Script },
        { name: 'Voice', description: 'Create AI voiceovers', icon: VoiceIcon, screen: Screen.Voice },
        { name: 'Video', description: 'Generate video clips', icon: VideoIcon, screen: Screen.Video },
        { name: 'Thumbnails', description: 'Design catchy thumbnails', icon: ThumbnailIcon, screen: Screen.Thumbnail },
        { name: 'SEO', description: 'Optimize for reach', icon: SEOIcon, screen: Screen.SEO },
    ];
    
    const filteredTools = allTools.filter(tool => 
        tool.name.toLowerCase().includes(filter.toLowerCase()) ||
        tool.description.toLowerCase().includes(filter.toLowerCase())
    );

    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {filteredTools.map((tool, index) => (
                <div key={tool.name} className="animate-fade-in" style={{ animationDelay: `${index * 75}ms`, animationFillMode: 'backwards' }}>
                    <button 
                        onClick={() => onNavigate(tool.screen)} 
                        className="w-full h-full bg-dark-card p-4 rounded-xl flex flex-col items-start justify-between aspect-square text-left transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-brand-orange/10 hover:border-brand-orange/20 border border-transparent"
                    >
                        <tool.icon className="w-8 h-8 text-brand-orange mb-2" />
                        <div>
                            <span className="font-semibold text-light-text">{tool.name}</span>
                            <p className="text-xs text-medium-text">{tool.description}</p>
                        </div>
                    </button>
                </div>
            ))}
        </div>
    );
};

export const CreateScreen: React.FC<{ onNavigate: (screen: Screen) => void }> = ({ onNavigate }) => {
    const [searchTerm, setSearchTerm] = useState('');

    return (
        <ScreenWrapper title="Create">
            <div className="relative mb-6">
                <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-medium-text" />
                <input
                    type="text"
                    placeholder="Search for a tool..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-dark-card border border-dark-border rounded-full py-3 pl-12 pr-4 focus:ring-2 focus:ring-brand-orange focus:outline-none transition-shadow"
                />
            </div>
            <ToolGrid onNavigate={onNavigate} filter={searchTerm} />
        </ScreenWrapper>
    );
};