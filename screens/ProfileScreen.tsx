import React, { useState } from 'react';
import { Screen, User } from '../types';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { CustomSelect } from '../components/CustomSelect';

interface ProfileScreenProps {
  user: User;
  onNavigate: (screen: Screen) => void;
  onUpdateUser: (user: User) => void;
}

const Section: React.FC<{title: string; children: React.ReactNode}> = ({ title, children }) => (
    <div className="bg-dark-card p-5 rounded-xl border border-dark-border">
        <h3 className="text-lg font-bold text-light-text mb-4">{title}</h3>
        {children}
    </div>
);

const InfoPill: React.FC<{label: string}> = ({ label }) => (
    <div className="bg-dark-border text-brand-orange text-sm font-medium px-3 py-1.5 rounded-full">
        {label}
    </div>
)

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ user, onNavigate, onUpdateUser }) => {
  const [formData, setFormData] = useState(user);
  const [isSaved, setIsSaved] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  
  const handleSelectChange = (field: keyof User, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }

  const handleSave = () => {
    onUpdateUser(formData);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <ScreenWrapper title="Your Profile" onBack={() => onNavigate(Screen.Home)}>
      <div className="max-w-2xl mx-auto space-y-6">
        <Section title="Personal Information">
            <div className="space-y-4">
                <div>
                    <label className="text-sm font-medium text-medium-text mb-1 block">Full Name</label>
                    <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} className="w-full bg-dark-bg border border-dark-border rounded-lg p-3 focus:ring-2 focus:ring-brand-orange focus:outline-none" />
                </div>
                 <div>
                    <label className="text-sm font-medium text-medium-text mb-1 block">Age</label>
                    <input type="number" name="age" value={formData.age} onChange={handleChange} className="w-full bg-dark-bg border border-dark-border rounded-lg p-3 focus:ring-2 focus:ring-brand-orange focus:outline-none" />
                </div>
                 <div>
                    <label className="text-sm font-medium text-medium-text mb-1 block">Creator Status</label>
                    <CustomSelect options={['Beginner', 'Intermediate', 'Pro']} value={formData.creatorStatus} onChange={(val) => handleSelectChange('creatorStatus', val)} placeholder="Creator Status" />
                </div>
            </div>
        </Section>
        
        <Section title="Your Platforms">
            <div className="flex flex-wrap gap-2">
                {formData.platforms.length > 0 ? formData.platforms.map(p => <InfoPill key={p} label={p}/>) : <p className="text-medium-text text-sm">No platforms selected.</p>}
            </div>
        </Section>
        
        <Section title="Your Content">
             <h4 className="font-semibold text-medium-text mb-2">Formats</h4>
             <div className="flex flex-wrap gap-2 mb-4">
                {formData.contentFormats.length > 0 ? formData.contentFormats.map(f => <InfoPill key={f} label={f}/>) : <p className="text-medium-text text-sm">No formats selected.</p>}
            </div>
            <h4 className="font-semibold text-medium-text mb-2">Genres</h4>
             <div className="flex flex-wrap gap-2">
                {formData.contentGenres.length > 0 ? formData.contentGenres.map(g => <InfoPill key={g} label={g}/>) : <p className="text-medium-text text-sm">No genres selected.</p>}
            </div>
        </Section>

        <button 
            onClick={handleSave} 
            className={`w-full font-bold py-4 rounded-full text-lg transition-all duration-300 hover:scale-105 ${isSaved ? 'bg-green-500 text-white' : 'bg-brand-orange text-black'}`}
        >
          {isSaved ? 'Saved!' : 'Save Changes'}
        </button>
      </div>
    </ScreenWrapper>
  );
};