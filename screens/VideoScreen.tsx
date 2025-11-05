import React, { useState, useEffect } from 'react';
import { Screen } from '../types';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { VideoIcon, KeyIcon } from '../components/icons';
import { generateVideoFromText } from '../services/geminiService';

const aspectRatios = ['16:9', '9:16'] as const;
type AspectRatio = typeof aspectRatios[number];

const LoadingMessage: React.FC = () => {
    const messages = [
        "Warming up the digital director...",
        "Choreographing pixels into motion...",
        "Rendering your cinematic masterpiece...",
        "This can take a few minutes. Great art needs time!",
        "Finalizing the edits, adding the sparkle..."
    ];
    const [message, setMessage] = useState(messages[0]);

    React.useEffect(() => {
        const interval = setInterval(() => {
            setMessage(prev => {
                const currentIndex = messages.indexOf(prev);
                return messages[(currentIndex + 1) % messages.length];
            });
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="text-center">
            <div className="w-10 h-10 border-4 border-brand-orange border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-light-text font-semibold font-pixel">Generating Video</p>
            <p className="text-medium-text text-sm mt-1">{message}</p>
        </div>
    );
};

const ApiKeyPrompt: React.FC<{ onSelectKey: () => void }> = ({ onSelectKey }) => (
    <div className="text-center p-8">
        <KeyIcon className="w-12 h-12 text-brand-orange mx-auto mb-4" />
        <h3 className="text-xl font-bold text-light-text mb-2">API Key Required</h3>
        <p className="text-medium-text max-w-sm mx-auto mb-4">
            Veo video generation requires an API key associated with a Google Cloud project that has billing enabled.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
             <button onClick={onSelectKey} className="bg-brand-orange text-black font-bold py-2 px-6 rounded-full transition-transform hover:scale-105">
                Select API Key
            </button>
             <a 
                href="https://ai.google.dev/gemini-api/docs/billing" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-sm text-medium-text hover:text-light-text underline"
            >
                Learn about billing
            </a>
        </div>
    </div>
);

export const VideoScreen: React.FC<{ onNavigate: (screen: Screen) => void }> = ({ onNavigate }) => {
    const [prompt, setPrompt] = useState('');
    const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
    const [videoUrl, setVideoUrl] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<React.ReactNode>('');
    const [isApiKeySelected, setIsApiKeySelected] = useState(false);

    useEffect(() => {
        const checkApiKey = async () => {
            const hasKey = await window.aistudio.hasSelectedApiKey();
            setIsApiKeySelected(hasKey);
        };
        checkApiKey();
    }, []);

    const handleSelectKey = async () => {
        await window.aistudio.openSelectKey();
        setIsApiKeySelected(true);
        setError('');
    };

    const handleGenerate = async () => {
        if (!prompt) return;
        setIsLoading(true);
        setError('');
        setVideoUrl(null);

        try {
            const url = await generateVideoFromText(prompt, aspectRatio);
            setVideoUrl(url);
        } catch (err) {
            console.error(err);
            let errorMessage: React.ReactNode = 'An unexpected error occurred. Please try again.';

            let errorDetails = '';
            if (err instanceof Error) {
                errorDetails = err.message;
            } else {
                try { errorDetails = JSON.stringify(err); } catch { errorDetails = String(err); }
            }
            const msg = errorDetails.toLowerCase();

            if (msg.includes("429") || msg.includes("resource_exhausted")) {
                let retryMessage = "Rate limit exceeded. Please wait and try again.";
                const retryMatch = errorDetails.match(/Please retry in ([\d.]+)s/);
                if (retryMatch && retryMatch[1]) {
                    const seconds = Math.ceil(parseFloat(retryMatch[1]));
                    retryMessage = `Rate limit exceeded. Please wait ${seconds} seconds before trying again.`;
                }
                errorMessage = (
                    <span>
                        {retryMessage}{' '}
                        <a href="https://ai.google.dev/gemini-api/docs/rate-limits" target="_blank" rel="noopener noreferrer" className="underline">Learn more</a>.
                    </span>
                );
            } else if (msg.includes("503") || msg.includes("model is overloaded")) {
                errorMessage = 'The model is currently overloaded. Please try again in a few moments.';
            } else if (msg.includes("requested entity was not found")) {
                errorMessage = "API Key not found or invalid. Please select a valid key.";
                setIsApiKeySelected(false);
            } else {
                errorMessage = 'Failed to generate video. Please try again.';
            }
            setError(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <ScreenWrapper title="Video Generation" onBack={() => onNavigate(Screen.Create)}>
            <div className="max-w-3xl mx-auto">
                <div className="bg-dark-card p-4 rounded-lg border border-dark-border mb-6">
                    <h3 className="font-bold mb-2">Video Prompt</h3>
                    <textarea
                        value={prompt}
                        onChange={e => setPrompt(e.target.value)}
                        placeholder="A neon hologram of a cat driving at top speed..."
                        className="w-full bg-dark-bg border border-dark-border rounded-md p-2 mb-3 text-sm focus:ring-brand-orange focus:outline-none"
                        rows={3}
                    />
                    <div className="flex items-center justify-between">
                         <div className="flex flex-wrap gap-2">
                             {aspectRatios.map(ar => (
                                 <button key={ar} onClick={() => setAspectRatio(ar)} className={`px-3 py-1 text-xs rounded-full ${aspectRatio === ar ? 'bg-brand-orange text-black' : 'bg-dark-border text-light-text'}`}>
                                     {ar === '16:9' ? 'Landscape' : 'Portrait'}
                                 </button>
                             ))}
                         </div>
                        <button 
                            onClick={handleGenerate} 
                            disabled={isLoading || !prompt || !isApiKeySelected} 
                            className="bg-brand-orange text-black font-bold py-2 px-4 rounded-md flex items-center gap-2 transition-colors disabled:bg-opacity-50 disabled:cursor-not-allowed"
                        >
                            <VideoIcon className="w-5 h-5" />
                            <span>{isLoading ? 'Generating...' : 'Generate'}</span>
                        </button>
                    </div>
                </div>

                {error && <p className="text-red-500 text-center my-4">{error}</p>}

                <div className={`bg-dark-card border-dark-border rounded-lg flex items-center justify-center overflow-hidden
                    ${aspectRatio === '16:9' ? 'aspect-video' : 'aspect-[9/16] max-h-[70vh] mx-auto w-auto'}`}>
                    
                    {!isApiKeySelected ? (
                        <ApiKeyPrompt onSelectKey={handleSelectKey} />
                    ) : isLoading ? (
                        <LoadingMessage />
                    ) : videoUrl ? (
                        <video src={videoUrl} controls autoPlay loop className="w-full h-full object-cover" />
                    ) : (
                        <p className="text-medium-text">Your video will appear here</p>
                    )}
                </div>
            </div>
        </ScreenWrapper>
    );
};