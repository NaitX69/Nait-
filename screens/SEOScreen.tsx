import React, { useState } from 'react';
import { Screen } from '../types';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { SparklesIcon } from '../components/icons';
import { generateHashtags } from '../services/geminiService';

const Card: React.FC<{children: React.ReactNode}> = ({children}) => (
    <div className="bg-dark-card p-5 rounded-xl border border-dark-border">{children}</div>
);

const HashtagGenerator: React.FC = () => {
    const [topic, setTopic] = useState('');
    const [hashtags, setHashtags] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<React.ReactNode>('');

    const handleFind = async () => {
        if (!topic) return;
        setIsLoading(true);
        setHashtags('');
        setError('');
        try {
            const result = await generateHashtags(topic);
            setHashtags(result);
        } catch (err) {
            console.error(err);
            let errorMessage: React.ReactNode = "Error generating hashtags.";
            
            let errorDetails = '';
            if (err instanceof Error) {
                errorDetails = err.message;
            } else {
                try { errorDetails = JSON.stringify(err); } catch { errorDetails = String(err); }
            }
            const msg = errorDetails.toLowerCase();

            if (msg.includes('429') || msg.includes('resource_exhausted')) {
                let retryMessage = "Rate limit exceeded. Please wait.";
                const retryMatch = errorDetails.match(/Please retry in ([\d.]+)s/);
                if (retryMatch && retryMatch[1]) {
                    const seconds = Math.ceil(parseFloat(retryMatch[1]));
                    retryMessage = `Rate limit exceeded. Please wait ${seconds} seconds.`;
                }
                errorMessage = (
                    <span>
                        {retryMessage} <a href="https://ai.google.dev/gemini-api/docs/rate-limits" target="_blank" rel="noopener noreferrer" className="underline">Learn more</a>.
                    </span>
                );
            } else if (msg.includes('503') || msg.includes('model is overloaded')) {
                errorMessage = 'The model is currently overloaded. Please try again in a few moments.';
            }
            setError(errorMessage);
            setHashtags('');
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
            {error && <p className="text-red-500 text-sm text-center mt-3">{error}</p>}
            {hashtags && (
                <div className="mt-4 p-3 bg-dark-bg rounded-md text-medium-text text-sm">
                    {hashtags}
                </div>
            )}
        </Card>
    );
};


export const SEOScreen: React.FC<{ onNavigate: (screen: Screen) => void }> = ({ onNavigate }) => {
  return (
    <ScreenWrapper title="SEO Tools" onBack={() => onNavigate(Screen.Create)}>
      <div className="max-w-2xl mx-auto">
        <HashtagGenerator />
        {/* Other SEO tools can be added here */}
      </div>
    </ScreenWrapper>
  );
};