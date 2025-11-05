import React, { useState, useRef } from 'react';
import { Screen } from '../types';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { PlayIcon, PauseIcon, VoiceIcon } from '../components/icons';
import { generateTts } from '../services/geminiService';

export const VoiceScreen: React.FC<{ onNavigate: (screen: Screen) => void }> = ({ onNavigate }) => {
    const [script, setScript] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<React.ReactNode>('');
    const [audioBuffer, setAudioBuffer] = useState<AudioBuffer | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const audioContextRef = useRef<AudioContext | null>(null);
    const audioSourceRef = useRef<AudioBufferSourceNode | null>(null);
    
    const handleGenerate = async () => {
        if (!script) return;
        setIsLoading(true);
        setError('');
        setAudioBuffer(null);
        if (audioSourceRef.current) {
            audioSourceRef.current.stop();
        }
        setIsPlaying(false);

        try {
            const buffer = await generateTts(script);
            setAudioBuffer(buffer);
            if (!audioContextRef.current) {
                // Fix: Cast window to any to access vendor-prefixed webkitAudioContext
                audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
            }
        } catch (err) {
            console.error(err);
            let errorMessage: React.ReactNode = 'Failed to generate voiceover. Please try again.';
            
            let errorDetails = '';
            if (err instanceof Error) {
                errorDetails = err.message;
            } else {
                try { errorDetails = JSON.stringify(err); } catch { errorDetails = String(err); }
            }
            const msg = errorDetails.toLowerCase();

            if (msg.includes('429') || msg.includes('resource_exhausted')) {
                let retryMessage = "You've exceeded your request limit. Please wait a moment and try again.";
                const retryMatch = errorDetails.match(/Please retry in ([\d.]+)s/);
                if (retryMatch && retryMatch[1]) {
                    const seconds = Math.ceil(parseFloat(retryMatch[1]));
                    retryMessage = `Rate limit exceeded. Please wait ${seconds} seconds before trying again.`;
                }
                errorMessage = (
                    <span>
                        {retryMessage}{' '}
                        <a href="https://ai.google.dev/gemini-api/docs/rate-limits" target="_blank" rel="noopener noreferrer" className="underline">
                            Learn more.
                        </a>
                    </span>
                );
            } else if (msg.includes('503') || msg.includes('model is overloaded')) {
                errorMessage = 'The model is currently overloaded. Please try again in a few moments.';
            }
            setError(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    const togglePlayback = () => {
        if (!audioBuffer || !audioContextRef.current) return;

        if (isPlaying) {
            audioSourceRef.current?.stop();
            setIsPlaying(false);
        } else {
            const source = audioContextRef.current.createBufferSource();
            source.buffer = audioBuffer;
            source.connect(audioContextRef.current.destination);
            source.start();
            source.onended = () => setIsPlaying(false);
            audioSourceRef.current = source;
            setIsPlaying(true);
        }
    };

  return (
    <ScreenWrapper title="Voice AI Studio" onBack={() => onNavigate(Screen.Create)}>
      <div className="max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Create Your Audio</h2>
        <textarea
            value={script}
            onChange={(e) => setScript(e.target.value)}
            placeholder="Enter your script here..."
            className="w-full bg-dark-card border border-dark-border rounded-lg p-4 mb-4 h-48 focus:ring-2 focus:ring-brand-orange focus:outline-none transition-shadow"
            maxLength={1000}
        />
        <p className="text-right text-sm text-medium-text mb-6">{script.length}/1000</p>
        
        <button
          onClick={handleGenerate}
          disabled={isLoading}
          className="w-full bg-brand-orange text-black font-bold py-4 rounded-full flex items-center justify-center gap-2 text-lg transition-transform hover:scale-105 disabled:bg-opacity-50"
        >
            {isLoading ? (
                <>
                <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                <span>Generating...</span>
                </>
            ) : (
                <>
                <VoiceIcon className="w-6 h-6" />
                <span>Generate Voiceover</span>
                </>
            )}
        </button>
        {error && <p className="text-red-500 text-center mt-4">{error}</p>}
        
        {audioBuffer && (
             <div className="mt-8 text-center">
                 <div className="bg-dark-card p-4 rounded-lg">
                     <div className="h-16 w-full bg-dark-bg rounded-md flex items-center justify-center text-brand-orange">
                         {/* Placeholder for waveform */}
                         <p>Audio Ready</p>
                     </div>
                 </div>
                 <div className="mt-4 flex justify-center items-center gap-8">
                     <button onClick={togglePlayback} className="bg-dark-card p-4 rounded-full text-light-text hover:bg-dark-border transition-colors">
                         {isPlaying ? <PauseIcon className="w-8 h-8"/> : <PlayIcon className="w-8 h-8" />}
                     </button>
                 </div>
             </div>
        )}
      </div>
    </ScreenWrapper>
  );
};