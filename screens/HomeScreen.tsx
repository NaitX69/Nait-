import React, { useState } from 'react';
import { Screen, ActionItem } from '../types';
import { 
    BellIcon, MenuIcon, FlameIcon, CheckIcon, 
    TrophyIcon, IdeasIcon, ScriptIcon, VideoIcon, 
    ThumbnailIcon, SEOIcon, ChecklistIcon, ChartBarIcon,
    BoltIcon, TrendingUpIcon, StarIcon, ProfileIcon
} from '../components/icons';

interface HomeScreenProps {
  userName: string;
  onNavigate: (screen: Screen) => void;
  onOpenSidebar: () => void;
}

const Header: React.FC<{ onOpenSidebar: () => void; onNavigate: (screen: Screen) => void; }> = ({ onOpenSidebar, onNavigate }) => (
    <div className="flex justify-between items-center">
        <button onClick={onOpenSidebar} className="p-2 -ml-2 rounded-full hover:bg-dark-card transition-colors">
            <MenuIcon className="w-6 h-6 text-medium-text" />
        </button>
        <div className="flex items-center gap-2">
            <button className="p-2 rounded-full hover:bg-dark-card transition-colors">
                <BellIcon className="w-6 h-6 text-medium-text" />
            </button>
             <button onClick={() => onNavigate(Screen.Profile)} className="p-2 rounded-full hover:bg-dark-card transition-colors">
                <ProfileIcon className="w-6 h-6 text-medium-text" />
            </button>
        </div>
    </div>
);

const Section: React.FC<{title: string; icon: React.ElementType; children: React.ReactNode}> = ({ title, icon: Icon, children }) => (
    <section>
        <div className="flex items-center gap-3 mb-4">
            <Icon className="w-6 h-6 text-brand-orange" />
            <h2 className="text-xl font-bold text-light-text">{title}</h2>
        </div>
        {children}
    </section>
);

const MotivationBlock: React.FC<{userName: string}> = ({ userName }) => (
    <div className="flex justify-between items-start">
        <div>
            <h1 className="text-3xl font-bold text-light-text">
                Welcome back, <span className="text-brand-orange">{userName}!</span>
            </h1>
            <p className="text-medium-text text-sm mt-1">"The secret to getting ahead is getting started."</p>
        </div>
        <div className="bg-dark-card border border-dark-border rounded-lg flex items-center gap-2 px-3 py-1.5 text-center">
            <FlameIcon className="w-5 h-5 text-brand-orange animate-flame-flicker"/>
            <span className="font-bold text-light-text">24</span>
            <span className="text-xs text-medium-text -ml-1">day streak</span>
        </div>
    </div>
);

const initialActions: ActionItem[] = [
    { id: 1, text: "Finish script for 'AI Gadgets Review'", project: 'AI Gadgets Review', completed: false },
    { id: 2, text: "Record voiceover for 'Japan Travel Vlog'", project: 'Japan Travel Vlog', completed: false },
    { id: 3, text: "Design thumbnail for 'React State Management'", project: 'React State Management', completed: false },
];

const TodaysActions: React.FC = () => {
    const [actions, setActions] = useState(initialActions);

    const toggleAction = (id: number) => {
        setActions(actions.map(action => 
            action.id === id ? { ...action, completed: !action.completed } : action
        ));
    };

    return (
        <Section title="Today’s Actions" icon={ChecklistIcon}>
            <div className="bg-dark-card rounded-lg border border-dark-border p-4 space-y-3">
                {actions.map(action => (
                    <div key={action.id} className="flex items-center gap-3">
                        <button 
                            onClick={() => toggleAction(action.id)}
                            className={`w-6 h-6 rounded-md flex-shrink-0 border-2 flex items-center justify-center transition-all duration-200
                                ${action.completed ? 'bg-brand-orange border-brand-orange' : 'border-dark-border hover:border-brand-orange'}`}
                        >
                            {action.completed && <CheckIcon className="w-4 h-4 text-black transition-transform duration-200 transform scale-100" />}
                        </button>
                        <span className={`text-sm transition-colors ${action.completed ? 'text-medium-text line-through' : 'text-light-text'}`}>
                            {action.text}
                        </span>
                    </div>
                ))}
            </div>
        </Section>
    );
};

const ProjectProgress: React.FC<{ onNavigate: (screen: Screen) => void; }> = ({ onNavigate }) => {
    const projects = [
        { name: 'Japan Travel Vlog', progress: 25, status: 'Scripting' },
        { name: 'AI Gadgets Review', progress: 75, status: 'Editing' },
    ];
    return (
        <Section title="Project Progress" icon={ChartBarIcon}>
            <div className="space-y-3">
                {projects.map(p => (
                    <button 
                        key={p.name} 
                        onClick={() => onNavigate(Screen.Plan)}
                        className="w-full bg-dark-card p-4 rounded-lg text-left transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-black/20 hover:border-brand-orange/20 border border-transparent"
                    >
                        <div className="flex justify-between items-center mb-2">
                            <span className="font-semibold text-light-text">{p.name}</span>
                            <span className="text-xs text-medium-text">{p.status}</span>
                        </div>
                        <div className="w-full bg-dark-border rounded-full h-2">
                            <div 
                                className="bg-brand-orange h-2 rounded-full animate-slide-in-progress" 
                                style={{ '--progress-width': `${p.progress}%` } as React.CSSProperties}
                            />
                        </div>
                    </button>
                ))}
            </div>
        </Section>
    );
};

const CircularProgress: React.FC<{ progress: number; size: number; strokeWidth: number; children?: React.ReactNode }> = ({ progress, size, strokeWidth, children }) => {
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (progress / 100) * circumference;

    return (
        <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
            <svg className="absolute top-0 left-0" width={size} height={size}>
                <circle
                    className="text-dark-border"
                    stroke="currentColor"
                    strokeWidth={strokeWidth}
                    fill="transparent"
                    r={radius}
                    cx={size / 2}
                    cy={size / 2}
                />
                <circle
                    className="text-brand-orange"
                    stroke="currentColor"
                    strokeWidth={strokeWidth}
                    fill="transparent"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    r={radius}
                    cx={size / 2}
                    cy={size / 2}
                    style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%', transition: 'stroke-dashoffset 0.5s ease-out' }}
                />
            </svg>
            <div className="absolute text-center">
                {children}
            </div>
        </div>
    );
};

const CreatorLevelAndRewards: React.FC = () => {
    const achievements = [
        { name: 'First 1k subs', unlocked: true, icon: StarIcon },
        { name: '10 Video Streak', unlocked: true, icon: StarIcon },
        { name: 'Community Star', unlocked: false, icon: StarIcon },
    ];
    const weeklyGoals = [
        { name: 'Post 2 videos', current: 1, goal: 2 },
        { name: 'Gain 100 followers', current: 65, goal: 100 },
    ];
    const xp = 750;
    const xpGoal = 1000;
    
    return (
        <Section title="Creator Level & Rewards" icon={TrophyIcon}>
            <div className="bg-dark-card rounded-lg border border-dark-border p-4">
                <div className="flex justify-between items-baseline mb-1">
                    <span className="font-bold text-light-text">Level 5</span>
                    <span className="text-xs font-semibold text-medium-text">{xp} / {xpGoal} XP</span>
                </div>
                <div className="w-full bg-dark-border rounded-full h-2 mb-6">
                    <div 
                        className="bg-brand-orange h-2 rounded-full" 
                        style={{ width: `${(xp / xpGoal) * 100}%` }}
                    />
                </div>
                
                <h4 className="font-semibold text-sm mb-3 text-center">Achievements</h4>
                <div className="flex justify-around items-start text-center mb-6">
                    {achievements.map(ach => (
                        <div key={ach.name} className="flex flex-col items-center w-24">
                            <div className={`relative w-16 h-16 rounded-full flex items-center justify-center border-2
                                ${ach.unlocked ? 'bg-yellow-500/10 border-yellow-500/50' : 'bg-dark-bg border-dark-border'}`}>
                                <ach.icon className={`w-8 h-8 ${ach.unlocked ? 'text-yellow-400' : 'text-medium-text/50'}`} />
                                {ach.unlocked && <div className="absolute -top-1 -right-1 bg-brand-orange rounded-full p-0.5"><CheckIcon className="w-3 h-3 text-black"/></div>}
                            </div>
                            <span className={`text-xs mt-2 font-medium ${ach.unlocked ? 'text-light-text' : 'text-medium-text'}`}>{ach.name}</span>
                        </div>
                    ))}
                </div>
                
                <div className="border-t border-dark-border !mt-4 pt-4">
                    <h4 className="font-semibold text-sm mb-4 text-center">Weekly Goals</h4>
                    <div className="flex justify-around items-start text-center">
                        {weeklyGoals.map(goal => {
                            const progress = Math.min((goal.current / goal.goal) * 100, 100);
                            return (
                                <div key={goal.name} className="flex flex-col items-center w-32">
                                    <CircularProgress progress={progress} size={80} strokeWidth={6}>
                                        <div>
                                            <span className="font-bold text-lg text-light-text">{goal.current}</span>
                                            <span className="text-xs text-medium-text">/{goal.goal}</span>
                                        </div>
                                    </CircularProgress>
                                    <p className="text-xs mt-2 font-medium text-light-text text-wrap">{goal.name}</p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </Section>
    );
};

const SmartShortcuts: React.FC<{ onNavigate: (screen: Screen) => void; }> = ({ onNavigate }) => {
    const shortcuts = [
        { name: 'New Idea', icon: IdeasIcon, screen: Screen.Ideas },
        { name: 'Write Script', icon: ScriptIcon, screen: Screen.Script },
        { name: 'Record Video', icon: VideoIcon, screen: Screen.Video },
        { name: 'Thumbnail', icon: ThumbnailIcon, screen: Screen.Thumbnail },
        { name: 'SEO Boost', icon: SEOIcon, screen: Screen.SEO },
    ];

    return (
        <Section title="Smart Shortcuts" icon={BoltIcon}>
            <div className="grid grid-cols-3 gap-3">
                 {shortcuts.slice(0, 3).map(sc => (
                     <button 
                        key={sc.name}
                        onClick={() => onNavigate(sc.screen)}
                        className="bg-dark-card p-4 rounded-lg text-center aspect-square flex flex-col items-center justify-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-black/20 hover:border-brand-orange/20 border border-transparent"
                     >
                         <sc.icon className="w-7 h-7 mb-2 text-light-text" />
                         <span className="text-xs font-semibold text-light-text">{sc.name}</span>
                     </button>
                 ))}
            </div>
            <div className="grid grid-cols-2 gap-3 mt-3">
                 {shortcuts.slice(3).map(sc => (
                     <button 
                        key={sc.name}
                        onClick={() => onNavigate(sc.screen)}
                        className="bg-dark-card p-4 rounded-lg text-center aspect-square flex flex-col items-center justify-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-black/20 hover:border-brand-orange/20 border border-transparent"
                     >
                         <sc.icon className="w-7 h-7 mb-2 text-light-text" />
                         <span className="text-xs font-semibold text-light-text">{sc.name}</span>
                     </button>
                 ))}
            </div>
        </Section>
    );
};


const TrendIntelligence: React.FC = () => {
    const topics = ['Video Editing', 'AI in Filmmaking', '#FutureTech'];
    return (
        <Section title="Trend Intelligence" icon={TrendingUpIcon}>
            <div className="bg-dark-card rounded-lg border border-dark-border p-4 space-y-3">
                <div>
                    <h4 className="text-sm font-semibold mb-2">Trending Topics</h4>
                    <div className="flex flex-wrap gap-2">
                        {topics.map(t => (
                            <button key={t} className="bg-dark-border text-brand-orange text-xs font-semibold px-2.5 py-1 rounded-full hover:bg-brand-orange/20 transition-colors">{t}</button>
                        ))}
                    </div>
                </div>
                <div className="border-t border-dark-border !mt-3 pt-3">
                    <h4 className="text-sm font-semibold">Best time to post: <span className="text-light-text font-bold">Saturday @ 11 AM</span></h4>
                </div>
                <div className="border-t border-dark-border !mt-3 pt-3 flex items-start gap-2 text-sm text-medium-text">
                    <BoltIcon className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
                    <span>Tip: Your audience is 2x more active now than usual!</span>
                </div>
            </div>
        </Section>
    );
};

export const HomeScreen: React.FC<HomeScreenProps> = ({ userName, onNavigate, onOpenSidebar }) => {
  const sections = [
    <MotivationBlock userName={userName} />,
    <TodaysActions />,
    <ProjectProgress onNavigate={onNavigate} />,
    <CreatorLevelAndRewards />,
    <SmartShortcuts onNavigate={onNavigate} />,
    <TrendIntelligence />,
  ];

  return (
    <div className="bg-dark-bg text-light-text min-h-screen pb-20 animate-fade-in">
        <div className="sticky top-0 bg-dark-bg/80 backdrop-blur-sm z-10 p-4">
            <Header onOpenSidebar={onOpenSidebar} onNavigate={onNavigate} />
        </div>
        <main className="p-4 space-y-8">
            {sections.map((section, index) => (
              <div key={index} className="animate-fade-in" style={{ animationDelay: `${100 + index * 100}ms`, animationFillMode: 'backwards' }}>
                {section}
              </div>
            ))}
        </main>
    </div>
  );
};