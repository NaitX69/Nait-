import React, { useState, useRef, useEffect } from 'react';
import { Screen } from '../types';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { MagicWandIcon, SparklesIcon, KeyIcon, UndoIcon, RedoIcon } from '../components/icons';
import { generateImage, editImage } from '../services/geminiService';

const aspectRatios = ['1:1', '16:9', '9:16', '4:3', '3:4'] as const;
type AspectRatio = typeof aspectRatios[number];

const fileToDataUrl = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = error => reject(error);
    });
};

const parseDataUrl = (dataUrl: string): { base64: string; mimeType: string } => {
    const parts = dataUrl.split(',');
    const mimeType = parts[0].match(/:(.*?);/)?.[1] || 'image/jpeg';
    const base64 = parts[1];
    return { base64, mimeType };
};

const ApiKeyPrompt: React.FC<{ onSelectKey: () => void }> = ({ onSelectKey }) => (
    <div className="text-center p-8">
        <KeyIcon className="w-12 h-12 text-brand-orange mx-auto mb-4" />
        <h3 className="text-xl font-bold text-light-text mb-2">API Key Required</h3>
        <p className="text-medium-text max-w-sm mx-auto mb-4">
            Imagen API for image generation requires an API key from a Google Cloud project with billing enabled.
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


export const ThumbnailScreen: React.FC<{ onNavigate: (screen: Screen) => void }> = ({ onNavigate }) => {
  const [prompt, setPrompt] = useState('');
  const [editPrompt, setEditPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<React.ReactNode>('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isApiKeySelected, setIsApiKeySelected] = useState(false);

  const currentImage = history[historyIndex] || null;
  const canUndo = historyIndex > 0;
  const canRedo = historyIndex < history.length - 1;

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

  const handleApiError = (err: unknown, operation: 'generate' | 'edit') => {
    console.error(err);
    let errorMessage: React.ReactNode = `Failed to ${operation} image. Please try again.`;
    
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
    } else if (msg.includes("imagen api is only accessible to billed users")) {
        errorMessage = "Imagen API requires a billing-enabled account. Please select a valid API key.";
        setIsApiKeySelected(false);
    } else if (msg.includes("requested entity was not found")) {
        errorMessage = "API Key not found or invalid. Please select a valid key.";
        setIsApiKeySelected(false);
    }
    setError(errorMessage);
  };

  const handleGenerate = async () => {
    if (!prompt) return;
    setIsLoading(true);
    setError('');
    try {
      const imageUrl = await generateImage(prompt, aspectRatio);
      setHistory([imageUrl]);
      setHistoryIndex(0);
    } catch (err) {
      handleApiError(err, 'generate');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleEdit = async () => {
      if (!editPrompt || !currentImage) return;
      setIsLoading(true);
      setError('');
      try {
          const { base64, mimeType } = parseDataUrl(currentImage);
          const editedImageUrl = await editImage(editPrompt, base64, mimeType);
          
          const newHistory = history.slice(0, historyIndex + 1);
          newHistory.push(editedImageUrl);
          setHistory(newHistory);
          setHistoryIndex(newHistory.length - 1);
          setEditPrompt('');
      } catch (err) {
          handleApiError(err, 'edit');
      } finally {
          setIsLoading(false);
      }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
        const file = e.target.files[0];
        setError('');
        const dataUrl = await fileToDataUrl(file);
        setHistory([dataUrl]);
        setHistoryIndex(0);
    }
  };
  
  const handleUndo = () => {
    if (canUndo) {
        setHistoryIndex(historyIndex - 1);
    }
  };

  const handleRedo = () => {
    if (canRedo) {
        setHistoryIndex(historyIndex + 1);
    }
  };

  return (
    <ScreenWrapper title="Thumbnail Designer" onBack={() => onNavigate(Screen.Create)}>
      <div className="flex flex-col md:flex-row gap-8">
        {/* Controls Panel */}
        <div className="w-full md:w-1/3">
          <div className="bg-dark-card p-4 rounded-lg border border-dark-border mb-4">
            <h3 className="font-bold mb-2 flex items-center gap-2"><SparklesIcon className="w-5 h-5 text-brand-orange" /> Generate New</h3>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="A futuristic robot holding a glowing orb..."
              className="w-full bg-dark-bg border border-dark-border rounded-md p-2 mb-3 text-sm focus:ring-brand-orange focus:outline-none"
              rows={3}
            />
            <div className="flex flex-wrap gap-2 mb-3">
              {aspectRatios.map(ar => (
                <button key={ar} onClick={() => setAspectRatio(ar)} className={`px-3 py-1 text-xs rounded-full ${aspectRatio === ar ? 'bg-brand-orange text-black' : 'bg-dark-border text-light-text'}`}>
                  {ar}
                </button>
              ))}
            </div>
            <button onClick={handleGenerate} disabled={isLoading || !isApiKeySelected} className="w-full bg-brand-orange text-black font-bold py-2 rounded-md transition-colors disabled:bg-opacity-50 disabled:cursor-not-allowed">
              {isLoading ? 'Generating...' : 'Generate'}
            </button>
          </div>
          
          <div className="bg-dark-card p-4 rounded-lg border border-dark-border">
            <h3 className="font-bold mb-2 flex items-center gap-2"><MagicWandIcon className="w-5 h-5 text-brand-orange" /> Edit Existing</h3>
            <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
            <button onClick={() => fileInputRef.current?.click()} disabled={!isApiKeySelected} className="w-full bg-dark-border py-2 mb-3 rounded-md text-sm hover:bg-opacity-80 disabled:opacity-50 disabled:cursor-not-allowed">
                {currentImage ? 'Replace Image' : 'Upload Image'}
            </button>
            {currentImage && (
                 <>
                    <textarea
                        value={editPrompt}
                        onChange={(e) => setEditPrompt(e.target.value)}
                        placeholder="Add a retro filter..."
                        className="w-full bg-dark-bg border border-dark-border rounded-md p-2 mb-3 text-sm focus:ring-brand-orange focus:outline-none"
                        rows={2}
                    />
                    <button onClick={handleEdit} disabled={isLoading || !isApiKeySelected} className="w-full bg-brand-orange text-black font-bold py-2 rounded-md transition-colors disabled:bg-opacity-50 disabled:cursor-not-allowed">
                      {isLoading ? 'Applying...' : 'Apply Edit'}
                    </button>
                 </>
            )}
          </div>
        </div>

        {/* Canvas */}
        <div className="w-full md:w-2/3">
          <div className="flex items-center justify-center gap-4 mb-2">
            <button onClick={handleUndo} disabled={!canUndo} className="p-2 rounded-full bg-dark-card text-light-text disabled:text-medium-text/50 disabled:cursor-not-allowed hover:bg-dark-border transition-colors">
              <UndoIcon className="w-5 h-5" />
            </button>
            <button onClick={handleRedo} disabled={!canRedo} className="p-2 rounded-full bg-dark-card text-light-text disabled:text-medium-text/50 disabled:cursor-not-allowed hover:bg-dark-border transition-colors">
              <RedoIcon className="w-5 h-5" />
            </button>
          </div>
          <div className="aspect-video bg-dark-card border-2 border-dashed border-dark-border rounded-lg flex items-center justify-center">
            {!isApiKeySelected ? (
                <ApiKeyPrompt onSelectKey={handleSelectKey} />
            ) : isLoading ? (
                <div className="text-center">
                    <div className="w-8 h-8 border-4 border-brand-orange border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
                    <p>Processing...</p>
                </div>
            ) : error ? (
                <p className="text-red-500 text-center p-4">{error}</p>
            ) : currentImage ? (
                <img src={currentImage} alt="Generated content" className="w-full h-full object-contain" />
            ) : (
                <p className="text-medium-text">Your canvas is empty</p>
            )}
          </div>
        </div>
      </div>
    </ScreenWrapper>
  );
};