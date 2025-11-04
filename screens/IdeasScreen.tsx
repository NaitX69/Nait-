
import React, { useState } from 'react';
import { Screen, Idea } from '../types';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { SparklesIcon } from '../components/icons';
import { generateIdeas } from '../services/geminiService';

const platformOptions = ['YouTube', 'Podcasts', 'Reels', 'Posts', 'Shorts'];

const IdeaCard: React.FC<{ idea: Idea }> = ({ idea }) => (
  <div className="bg-dark-card p-4 rounded-lg border border-dark-border">
    <h3 className="font-bold text-lg mb-2 text-light-text">{idea.title}</h3>
    <div className="flex flex-wrap gap-2 mb-3">
      {idea.tags.map(tag => (
        <span key={tag} className="bg-dark-border text-brand-orange text-xs font-medium px-2 py-1 rounded-full">{tag}</span>
      ))}
    </div>
    <p className="text-sm text-medium-text"><span className="font-semibold text-light-text">CTA Suggestion:</span> {idea.cta}</p>
  </div>
);

const UnlockPlaceholder: React.FC = () => (
    <div className="text-center py-12 border-2 border-dashed border-dark-border rounded-lg mt-8">
        <SparklesIcon className="h-12 w-12 text-medium-text mx-auto mb-4" />
        <h3 className="text-lg font-bold text-light-text">Unlock more ideas</h3>
        <p className="text-medium-text">Enter a topic and generate ideas to get started.</p>
    </div>
);

export const IdeasScreen: React.FC<{ onNavigate: (screen: Screen) => void }> = ({ onNavigate }) => {
  const [topic, setTopic] = useState('');
  const [platform, setPlatform] = useState('YouTube');
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!topic) {
      setError('Please enter a topic.');
      return;
    }
    setIsLoading(true);
    setError('');
    setIdeas([]);
    try {
      const response = await generateIdeas(topic, platform);
      const jsonResponse = JSON.parse(response.text);
      setIdeas(jsonResponse.ideas || []);
    } catch (err) {
      console.error(err);
      setError('Failed to generate ideas. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScreenWrapper title="Idea Generator" onBack={() => onNavigate(Screen.Home)}>
      <div className="max-w-2xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-light-text">What content do you want to make?</h2>
        <p className="text-medium-text mb-6">Enter your topic to get started.</p>

        <textarea
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="e.g., The future of artificial intelligence"
          className="w-full bg-dark-card border border-dark-border rounded-lg p-4 mb-4 focus:ring-2 focus:ring-brand-orange focus:outline-none transition-shadow"
          rows={3}
        />

        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {platformOptions.map(p => (
            <button
              key={p}
              onClick={() => setPlatform(p)}
              className={`px-4 py-2 rounded-full font-semibold text-sm whitespace-nowrap transition-colors ${platform === p ? 'bg-brand-orange text-black' : 'bg-dark-card hover:bg-dark-border'}`}
            >
              {p}
            </button>
          ))}
        </div>

        <button
          onClick={handleGenerate}
          disabled={isLoading}
          className="w-full bg-brand-orange text-black font-bold py-3 px-6 rounded-full flex items-center justify-center gap-2 text-lg transition-transform hover:scale-105 disabled:bg-opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
              <span>Generating...</span>
            </>
          ) : (
             <>
               <SparklesIcon className="w-5 h-5" />
               <span>Generate Ideas</span>
             </>
          )}
        </button>
        {error && <p className="text-red-500 text-center mt-4">{error}</p>}
        
        <div className="mt-10">
            {ideas.length > 0 && <h2 className="text-xl font-bold mb-4">{ideas.length} Viral Ideas</h2>}
            <div className="space-y-4">
                {ideas.map((idea, index) => <IdeaCard key={index} idea={idea} />)}
            </div>
            {ideas.length === 0 && !isLoading && <UnlockPlaceholder />}
        </div>
      </div>
    </ScreenWrapper>
  );
};
