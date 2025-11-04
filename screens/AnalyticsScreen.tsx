
import React, { useState } from 'react';
import { Screen } from '../types';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { SparklesIcon } from '../components/icons';
import { generateHashtags } from '../services/geminiService';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', followers: 400 },
  { name: 'Feb', followers: 300 },
  { name: 'Mar', followers: 600 },
  { name: 'Apr', followers: 800 },
  { name: 'May', followers: 750 },
  { name: 'Jun', followers: 1100 },
  { name: 'Jul', followers: 1240 },
];


const Section: React.FC<{title: string; children: React.ReactNode}> = ({title, children}) => (
    <section className="mb-8">
        <h2 className="text-xl font-bold text-light-text mb-4">{title}</h2>
        {children}
    </section>
);

const Card: React.FC<{children: React.ReactNode}> = ({children}) => (
    <div className="bg-dark-card p-5 rounded-xl border border-dark-border">{children}</div>
);

const HashtagGenerator: React.FC = () => {
    const [topic, setTopic] = useState('');
    const [hashtags, setHashtags] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleFind = async () => {
        if (!topic) return;
        setIsLoading(true);
        setHashtags('');
        try {
            const result = await generateHashtags(topic);
            setHashtags(result);
        } catch (error) {
            console.error(error);
            setHashtags("Error generating hashtags.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Card>
            <div className="flex justify-between items-center mb-2">
                <h3 className="font-semibold">Hashtag Generator</h3>
                <SparklesIcon className="w-5 h-5 text-brand-orange" />
            </div>
            <p className="text-sm text-medium-text mb-4">Generate trending hashtags for your topic.</p>
            <input 
                type="text" 
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Enter topic..." 
                className="w-full bg-dark-bg border border-dark-border rounded-md p-2 mb-3 focus:ring-2 focus:ring-brand-orange focus:outline-none"
            />
            <button 
                onClick={handleFind}
                disabled={isLoading}
                className="w-full bg-dark-border py-2 rounded-md font-semibold hover:bg-opacity-80 transition-colors disabled:opacity-50">
                {isLoading ? 'Finding...' : 'Find'}
            </button>
            {hashtags && (
                <div className="mt-4 p-3 bg-dark-bg rounded-md text-medium-text text-sm">
                    {hashtags}
                </div>
            )}
        </Card>
    );
};


export const AnalyticsScreen: React.FC<{ onNavigate: (screen: Screen) => void }> = ({ onNavigate }) => {
  return (
    <ScreenWrapper title="Analytics & SEO" onBack={() => onNavigate(Screen.Home)}>
        <div className="max-w-4xl mx-auto">
            <Section title="Performance">
                <Card>
                    <p className="text-medium-text">Follower Growth</p>
                    <div className="flex items-baseline gap-2">
                        <p className="text-4xl font-bold text-light-text">1,240</p>
                        <p className="text-green-400 font-semibold">+12.5%</p>
                    </div>
                    <p className="text-sm text-medium-text mb-4">Last 30 Days</p>
                    <div className="h-48">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                <XAxis dataKey="name" stroke="#A0A0A0" fontSize={12} />
                                <YAxis stroke="#A0A0A0" fontSize={12} />
                                <Tooltip contentStyle={{ backgroundColor: '#1E1E1E', border: '1px solid #2D2D2D' }} />
                                <Line type="monotone" dataKey="followers" stroke="#FF5A00" strokeWidth={3} dot={false} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </Card>
            </Section>
            <Section title="SEO Tools">
                <HashtagGenerator />
            </Section>
        </div>
    </ScreenWrapper>
  );
};
