import React, { useState, useRef, useEffect } from 'react';
import { Screen } from '../types';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { MagicWandIcon, ChevronDownIcon } from '../components/icons';
import { generateScriptContinuation } from '../services/geminiService';

const BoldIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v14m-4-7h8m-8-7h7a4 4 0 014 4v0a4 4 0 01-4 4h-7" />
    </svg>
);

const ItalicIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l3 14M12 5l3 14" />
    </svg>
);

type ContinuationType = 'scene' | 'character' | 'dialogue' | 'continue';

export const ScriptScreen: React.FC<{ onNavigate: (screen: Screen) => void }> = ({ onNavigate }) => {
    const [script, setScript] = useState('SCENE START\n\nALEX (V.O.)\nIt all began on a Tuesday...');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<React.ReactNode>('');
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const [isAiAssistOpen, setIsAiAssistOpen] = useState(false);
    const aiAssistRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (aiAssistRef.current && !aiAssistRef.current.contains(event.target as Node)) {
                setIsAiAssistOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const insertText = (textToInsert: string) => {
        const textarea = textareaRef.current;
        if (!textarea) return;

        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const newText = script.substring(0, start) + textToInsert + script.substring(end);
        
        setScript(newText);
        
        setTimeout(() => {
            textarea.focus();
            textarea.selectionStart = textarea.selectionEnd = start + textToInsert.length;
        }, 0);
    };

    const wrapSelection = (prefix: string, suffix?: string) => {
        const textarea = textareaRef.current;
        if (!textarea) return;
        const s = suffix || prefix;
        
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        
        if (start === end) {
            const placeholder = 'text';
            const newText = script.substring(0, start) + prefix + placeholder + s + script.substring(end);
            setScript(newText);
            setTimeout(() => {
                textarea.focus();
                textarea.selectionStart = start + prefix.length;
                textarea.selectionEnd = start + prefix.length + placeholder.length;
            }, 0);
        } else {
            const selected = script.substring(start, end);
            const newText = script.substring(0, start) + prefix + selected + s + script.substring(end);
            setScript(newText);
            setTimeout(() => {
                textarea.focus();
                textarea.selectionStart = start;
                textarea.selectionEnd = end + prefix.length + s.length;
            }, 0);
        }
    }
    
    const handleAiAssist = async (type: ContinuationType) => {
        setIsAiAssistOpen(false);
        setIsLoading(true);
        setError('');
        try {
            const continuation = await generateScriptContinuation(script, type);
            setScript(script.trim() + "\n\n" + continuation.trim());
        } catch (err) {
            console.error(err);
            let errorMessage: React.ReactNode = 'Failed to get AI assistance. Please try again.';
            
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

    const toolbarActions = [
        { label: 'Scene', action: () => insertText('\n\nSCENE HEADING\n\n') },
        { label: 'Character', action: () => insertText('\nCHARACTER\n') },
        { label: 'Dialogue', action: () => insertText('(dialogue)') },
        { label: 'Bold', icon: BoldIcon, action: () => wrapSelection('**') },
        { label: 'Italic', icon: ItalicIcon, action: () => wrapSelection('*') },
    ];
    
    const aiAssistOptions: { label: string; type: ContinuationType }[] = [
        { label: 'Continue Writing', type: 'continue' },
        { label: 'Add Scene', type: 'scene' },
        { label: 'Add Character', type: 'character' },
        { label: 'Add Dialogue', type: 'dialogue' },
    ];

    return (
        <ScreenWrapper title="Script Writer" onBack={() => onNavigate(Screen.Create)}>
            <div className="max-w-4xl mx-auto flex flex-col h-[calc(100vh-10rem)]">
                <div className="bg-dark-card border-b border-dark-border p-2 rounded-t-lg flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        {toolbarActions.map(({label, icon: Icon, action}) => (
                            <button key={label} onClick={action} title={label} className="p-2 rounded hover:bg-dark-border transition-colors">
                                {Icon ? <Icon className="h-5 w-5" /> : <span className="text-xs font-semibold px-1">{label}</span>}
                            </button>
                        ))}
                    </div>
                     <div className="relative" ref={aiAssistRef}>
                        <button onClick={() => setIsAiAssistOpen(!isAiAssistOpen)} disabled={isLoading} className="bg-brand-orange/20 text-brand-orange font-semibold py-2 px-4 rounded-lg flex items-center gap-2 text-sm transition-colors hover:bg-brand-orange/30 disabled:opacity-50">
                            {isLoading ? (
                                <>
                                    <div className="w-4 h-4 border-2 border-brand-orange border-t-transparent rounded-full animate-spin"></div>
                                    <span>Thinking...</span>
                                </>
                            ) : (
                                <>
                                    <MagicWandIcon className="w-4 h-4" />
                                    <span>AI Assist</span>
                                    <ChevronDownIcon className={`w-4 h-4 transition-transform ${isAiAssistOpen ? 'rotate-180' : ''}`}/>
                                </>
                            )}
                        </button>
                        {isAiAssistOpen && (
                            <div className="absolute top-full right-0 mt-2 w-48 bg-dark-card border border-dark-border rounded-lg shadow-lg z-10">
                                {aiAssistOptions.map(opt => (
                                    <button
                                        key={opt.type}
                                        onClick={() => handleAiAssist(opt.type)}
                                        className="w-full text-left px-4 py-2 text-sm text-light-text hover:bg-dark-border"
                                    >
                                        {opt.label}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
                {error && <div className="text-red-500 text-center text-sm py-2 bg-dark-card">{error}</div>}
                <textarea
                    ref={textareaRef}
                    value={script}
                    onChange={(e) => setScript(e.target.value)}
                    placeholder="Your script starts here..."
                    className="flex-grow w-full bg-dark-card rounded-b-lg p-6 text-base text-light-text font-mono focus:outline-none resize-none"
                    style={{ lineHeight: '1.7' }}
                />
            </div>
        </ScreenWrapper>
    );
};