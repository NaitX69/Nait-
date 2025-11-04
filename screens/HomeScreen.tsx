
import React from 'react';
import { Screen } from '../types';
import { 
    PlusIcon, BellIcon, IdeasIcon, ScriptIcon, VoiceIcon, VideoIcon, 
    ThumbnailIcon, SEOIcon, CollaborationsIcon, SponsorshipsIcon, AnalyticsIcon
} from '../components/icons';

interface HomeScreenProps {
  onNavigate: (screen: Screen) => void;
}

const Header: React.FC = () => (
    <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
            <img src="https://picsum.photos/seed/user/40/40" alt="User Avatar" className="w-10 h-10 rounded-full" />
            <h1 className="text-2xl font-bold text-light-text">Hello, Alex!</h1>
        </div>
        <button className="p-2 rounded-full hover:bg-dark-card transition-colors">
            <BellIcon className="w-6 h-6 text-medium-text" />
        </button>
    </div>
);

const CreateButton: React.FC = () => (
    <button className="w-full bg-brand-orange text-black font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-2 text-lg mb-8 transition-transform hover:scale-105">
        <PlusIcon className="w-6 h-6" />
        <span>Create New Project</span>
    </button>
);

const ToolGrid: React.FC<{onNavigate: (screen: Screen) => void}> = ({ onNavigate }) => {
    const tools = [
        { name: 'Ideas', icon: IdeasIcon, screen: Screen.Ideas },
        { name: 'Script', icon: ScriptIcon, screen: Screen.Script },
        { name: 'Voice', icon: VoiceIcon, screen: Screen.Voice },
        { name: 'Video', icon: VideoIcon, screen: Screen.Video },
        { name: 'Thumbnails', icon: ThumbnailIcon, screen: Screen.Thumbnail },
        { name: 'SEO', icon: SEOIcon, screen: Screen.Analytics },
        { name: 'Collaborations', icon: CollaborationsIcon, screen: Screen.Collaborations },
        { name: 'Sponsorships', icon: SponsorshipsIcon, screen: Screen.Sponsorships },
        { name: 'Analytics', icon: AnalyticsIcon, screen: Screen.Analytics },
    ];

    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
            {tools.map(tool => (
                <button key={tool.name} onClick={() => onNavigate(tool.screen)} className="bg-dark-card p-4 rounded-xl flex flex-col items-start justify-between aspect-square hover:bg-dark-border transition-colors">
                    <tool.icon className="w-7 h-7 text-brand-orange mb-2" />
                    <span className="font-semibold text-light-text">{tool.name}</span>
                    <span className="text-xs text-medium-text">
                        {
                            {
                                'Ideas': 'Generate Ideas', 'Script': 'Write a Script', 'Voice': 'Record AI Voice',
                                'Video': 'Edit Video', 'Thumbnails': 'Create Thumbnail', 'SEO': 'Boost SEO',
                                'Collaborations': 'Find Collabs', 'Sponsorships': 'Get Sponsors', 'Analytics': 'View Analytics'
                            }[tool.name]
                        }
                    </span>
                </button>
            ))}
        </div>
    );
};

const WeekAhead: React.FC = () => {
    const items = [
        { title: 'AI Gadgets Review', platform: 'YouTube: Tomorrow', img: 'https://picsum.photos/seed/gadget/300/200' },
        { title: 'Japan Travel Vlog', platform: 'TikTok: Wednesday', img: 'https://picsum.photos/seed/japan/300/200' },
        { title: 'React State Management', platform: 'YouTube: Friday', img: 'https://picsum.photos/seed/react/300/200' }
    ];

    return (
        <div className="mb-8">
            <h2 className="text-xl font-bold text-light-text mb-4">Your Week Ahead</h2>
            <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4">
                {items.map(item => (
                    <div key={item.title} className="flex-shrink-0 w-2/3 sm:w-1/3">
                        <img src={item.img} alt={item.title} className="w-full h-32 object-cover rounded-lg mb-2" />
                        <h3 className="font-semibold text-light-text truncate">{item.title}</h3>
                        <p className="text-sm text-medium-text">{item.platform}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

const QuickLook: React.FC = () => (
    <div>
        <h2 className="text-xl font-bold text-light-text mb-4">Quick Look</h2>
        <div className="bg-dark-card p-4 rounded-xl">
            <p className="text-medium-text mb-1">Views this week</p>
            <p className="text-3xl font-bold text-green-400">+1.2k</p>
            <p className="text-sm text-medium-text mt-2">Top video: AI Gadgets Review</p>
        </div>
    </div>
);


export const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate }) => {
  return (
    <div className="bg-dark-bg text-light-text min-h-screen p-4 pb-20 md:pb-4">
      <Header />
      <CreateButton />
      <ToolGrid onNavigate={onNavigate} />
      <WeekAhead />
      <QuickLook />
    </div>
  );
};
