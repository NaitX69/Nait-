
import React, { useState } from 'react';
import { Screen } from '../types';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { VideoIcon } from '../components/icons';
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
            <p className="text-light-text font-semibold">Generating Video</p>
            <p className="text-medium-text text-sm mt-1">{message}</p>
        </div>
    );
};

export const VideoScreen: React.FC<{ onNavigate: (screen: Screen) => void }> = ({ onNavigate }) => {
    const [prompt, setPrompt] = useState('');
    const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
    const [videoUrl, setVideoUrl] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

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
            if (err instanceof Error && err.message.includes("Requested entity was not found")) {
                setError("API Key not found. Please select a valid key and try again.");
                 // In a real app, you might want to reset the key selection state here
            } else {
                setError('Failed to generate video. Please try again.');
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <ScreenWrapper title="Video Generation" onBack={() => onNavigate(Screen.Home)}>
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
                        <button onClick={handleGenerate} disabled={isLoading || !prompt} className="bg-brand-orange text-black font-bold py-2 px-4 rounded-md flex items-center gap-2 transition-colors disabled:bg-opacity-50">
                            <VideoIcon className="w-5 h-5" />
                            <span>{isLoading ? 'Generating...' : 'Generate'}</span>
                        </button>
                    </div>
                </div>

                {error && <p className="text-red-500 text-center my-4">{error}</p>}

                <div className={`bg-dark-card border-dark-border rounded-lg flex items-center justify-center overflow-hidden
                    ${aspectRatio === '16:9' ? 'aspect-video' : 'aspect-[9/16] max-h-[70vh] mx-auto w-auto'}`}>
                    {isLoading && <LoadingMessage />}
                    {videoUrl && !isLoading && (
                        <video src={videoUrl} controls autoPlay loop className="w-full h-full object-cover" />
                    )}
                    {!isLoading && !videoUrl && <p className="text-medium-text">Your video will appear here</p>}
                </div>
            </div>
        </ScreenWrapper>
    );
};

