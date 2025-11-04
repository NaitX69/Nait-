
import React, { useState, useRef } from 'react';
import { Screen } from '../types';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { MagicWandIcon, SparklesIcon } from '../components/icons';
import { generateImage, editImage } from '../services/geminiService';

const aspectRatios = ['1:1', '16:9', '9:16', '4:3', '3:4'] as const;
type AspectRatio = typeof aspectRatios[number];

const fileToB64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve((reader.result as string).split(',')[1]);
        reader.onerror = error => reject(error);
    });
};


export const ThumbnailScreen: React.FC<{ onNavigate: (screen: Screen) => void }> = ({ onNavigate }) => {
  const [prompt, setPrompt] = useState('');
  const [editPrompt, setEditPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleGenerate = async () => {
    if (!prompt) return;
    setIsLoading(true);
    setError('');
    setGeneratedImage(null);
    setUploadedFile(null);
    try {
      const imageUrl = await generateImage(prompt, aspectRatio);
      setGeneratedImage(imageUrl);
    } catch (err) {
      setError('Failed to generate image.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleEdit = async () => {
      if (!editPrompt || !uploadedFile) return;
      setIsLoading(true);
      setError('');
      try {
          const imageB64 = await fileToB64(uploadedFile);
          const editedImageUrl = await editImage(editPrompt, imageB64, uploadedFile.type);
          setGeneratedImage(editedImageUrl);
          setUploadedFile(null);
          setEditPrompt('');
      } catch (err) {
          setError('Failed to edit image.');
          console.error(err);
      } finally {
          setIsLoading(false);
      }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
        const file = e.target.files[0];
        setUploadedFile(file);
        setGeneratedImage(URL.createObjectURL(file));
    }
  };

  return (
    <ScreenWrapper title="Thumbnail Designer" onBack={() => onNavigate(Screen.Home)}>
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
            <button onClick={handleGenerate} disabled={isLoading} className="w-full bg-brand-orange text-black font-bold py-2 rounded-md transition-colors disabled:bg-opacity-50">
              {isLoading && !uploadedFile ? 'Generating...' : 'Generate'}
            </button>
          </div>
          
          <div className="bg-dark-card p-4 rounded-lg border border-dark-border">
            <h3 className="font-bold mb-2 flex items-center gap-2"><MagicWandIcon className="w-5 h-5 text-brand-orange" /> Edit Existing</h3>
            <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
            <button onClick={() => fileInputRef.current?.click()} className="w-full bg-dark-border py-2 mb-3 rounded-md text-sm hover:bg-opacity-80">
                {uploadedFile ? uploadedFile.name : 'Upload Image'}
            </button>
            {uploadedFile && (
                 <>
                    <textarea
                        value={editPrompt}
                        onChange={(e) => setEditPrompt(e.target.value)}
                        placeholder="Add a retro filter..."
                        className="w-full bg-dark-bg border border-dark-border rounded-md p-2 mb-3 text-sm focus:ring-brand-orange focus:outline-none"
                        rows={2}
                    />
                    <button onClick={handleEdit} disabled={isLoading} className="w-full bg-brand-orange text-black font-bold py-2 rounded-md transition-colors disabled:bg-opacity-50">
                      {isLoading && uploadedFile ? 'Editing...' : 'Apply Edit'}
                    </button>
                 </>
            )}
          </div>
        </div>

        {/* Canvas */}
        <div className="w-full md:w-2/3">
          <div className="aspect-video bg-dark-card border-2 border-dashed border-dark-border rounded-lg flex items-center justify-center">
            {isLoading && <div className="text-center"><div className="w-8 h-8 border-4 border-brand-orange border-t-transparent rounded-full animate-spin mx-auto mb-2"></div><p>Processing...</p></div>}
            {error && <p className="text-red-500">{error}</p>}
            {generatedImage && !isLoading && <img src={generatedImage} alt="Generated content" className="w-full h-full object-contain" />}
            {!isLoading && !generatedImage && <p className="text-medium-text">Your canvas is empty</p>}
          </div>
        </div>
      </div>
    </ScreenWrapper>
  );
};
