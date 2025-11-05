

import React, { useState } from 'react';
import { Screen } from '../types';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { YouTubeIcon, InstagramIcon, TikTokIcon } from '../components/icons';

const platforms = ['YouTube', 'Instagram', 'TikTok'];

const platformIcons: { [key: string]: React.ElementType } = {
    YouTube: YouTubeIcon,
    Instagram: InstagramIcon,
    TikTok: TikTokIcon,
};

const generateData = (platform: string) => {
    const baseFollowers = platform === 'YouTube' ? 1240 : platform === 'Instagram' ? 5600 : 12500;
    const baseCtr = platform === 'YouTube' ? 5.5 : platform === 'Instagram' ? 2.1 : 8.2;
    return [
        { name: 'Jan', followers: baseFollowers * 0.4, ctr: baseCtr * 0.8 },
        { name: 'Feb', followers: baseFollowers * 0.3, ctr: baseCtr * 0.7 },
        { name: 'Mar', followers: baseFollowers * 0.6, ctr: baseCtr * 1.1 },
        { name: 'Apr', followers: baseFollowers * 0.8, ctr: baseCtr * 1.2 },
        { name: 'May', followers: baseFollowers * 0.75, ctr: baseCtr * 1.0 },
        { name: 'Jun', followers: baseFollowers * 0.9, ctr: baseCtr * 0.9 },
        { name: 'Jul', followers: baseFollowers, ctr: baseCtr },
    ];
};

// FIX: Updated Section component to accept all section attributes, resolving the 'style' prop error.
// Also corrected className concatenation to avoid 'undefined'.
const Section: React.FC<{title: string; children: React.ReactNode} & React.ComponentPropsWithoutRef<'section'>> = ({title, children, className, ...props}) => (
    <section className={`mb-8 ${className || ''}`} {...props}>
        <h2 className="text-xl font-bold text-light-text mb-4">{title}</h2>
        {children}
    </section>
);

// FIX: Corrected className concatenation to avoid 'undefined'.
const Card: React.FC<{children: React.ReactNode, className?: string}> = ({children, className}) => (
    <div className={`bg-dark-card p-5 rounded-xl border border-dark-border transition-all duration-300 hover:border-brand-orange/30 hover:shadow-lg hover:shadow-black/20 hover:-translate-y-1.5 ${className || ''}`}>{children}</div>
);

const MetricCard: React.FC<{label: string, value: string, change?: string}> = ({label, value, change}) => (
    <Card>
        <p className="text-sm text-medium-text mb-1">{label}</p>
        <div className="flex items-baseline gap-2">
            <p className="text-2xl font-bold text-light-text">{value}</p>
            {change && <p className={`text-sm font-semibold ${change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>{change}</p>}
        </div>
    </Card>
);

export const AnalyticsScreen: React.FC<{ onNavigate: (screen: Screen) => void }> = ({ onNavigate }) => {
    const [activePlatform, setActivePlatform] = useState('YouTube');
    const data = generateData(activePlatform);
    const metricCards = [
        { label: "Views", value: "20.5k", change: "+8.1%" },
        { label: "Watch Time (h)", value: "1.2k", change: "+12.2%" },
        { label: "CTR", value: `${data[data.length - 1].ctr.toFixed(1)}%`, change: "-0.5%" },
    ];

  return (
    <ScreenWrapper title="Analytics">
        <div className="max-w-4xl mx-auto">
            <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
                {platforms.map(p => {
                    const Icon = platformIcons[p];
                    return (
                        <button
                        key={p}
                        onClick={() => setActivePlatform(p)}
                        className={`px-4 py-2 rounded-full font-semibold text-sm whitespace-nowrap transition-colors flex items-center gap-2 ${activePlatform === p ? 'bg-brand-orange text-black' : 'bg-dark-card hover:bg-dark-border'}`}
                        >
                        {Icon && <Icon className="w-5 h-5" />}
                        <span>{p}</span>
                        </button>
                    )
                })}
            </div>

            <Section title="Channel Performance">
                 <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                     {metricCards.map((metric, index) => (
                        <div key={metric.label} className="animate-fade-in" style={{ animationDelay: `${100 + index * 100}ms`, animationFillMode: 'backwards' }}>
                            <MetricCard {...metric} />
                        </div>
                     ))}
                 </div>
                <div className="animate-fade-in" style={{ animationDelay: '400ms', animationFillMode: 'backwards' }}>
                    <Card>
                        <p className="text-medium-text text-sm">Follower Growth</p>
                        <div className="h-48">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={data} margin={{ top: 10, right: 20, left: -20, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorFollowers" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#FF5A00" stopOpacity={0.4}/>
                                        <stop offset="95%" stopColor="#FF5A00" stopOpacity={0}/>
                                        </linearGradient>
                                    </defs>
                                    <XAxis dataKey="name" stroke="#A0A0A0" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#A0A0A0" fontSize={12} tickLine={false} axisLine={false} />
                                    <Tooltip contentStyle={{ backgroundColor: '#1E1E1E', border: '1px solid #2D2D2D', borderRadius: '8px' }} />
                                    <Area type="monotone" dataKey="followers" stroke="#FF5A00" strokeWidth={2} fillOpacity={1} fill="url(#colorFollowers)" animationDuration={800} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>
                </div>
            </Section>
            
            <Section title="Audience & SEO" className="animate-fade-in" style={{ animationDelay: '500ms', animationFillMode: 'backwards' }}>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card>
                         <h3 className="font-semibold mb-2">Audience Insights</h3>
                         <ul className="text-sm space-y-1 text-medium-text">
                            <li>Top Geography: United States (45%)</li>
                            <li>Age Range: 18-24 (60%)</li>
                        </ul>
                    </Card>
                    <Card>
                        <p className="text-medium-text text-sm">Click-Through Rate (%)</p>
                        <div className="h-24">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={data} margin={{ top: 10, right: 20, left: -20, bottom: 0 }}>
                                    <XAxis dataKey="name" stroke="#A0A0A0" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#A0A0A0" fontSize={12} domain={['dataMin - 1', 'dataMax + 1']} tickLine={false} axisLine={false} />
                                    <Tooltip contentStyle={{ backgroundColor: '#1E1E1E', border: '1px solid #2D2D2D', borderRadius: '8px' }} />
                                    <Line type="monotone" dataKey="ctr" stroke="#34D399" strokeWidth={2} dot={false} animationDuration={800} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>
                </div>
            </Section>
        </div>
    </ScreenWrapper>
  );
};