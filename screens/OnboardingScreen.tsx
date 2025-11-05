import React, { useState } from 'react';
import { 
    CheckIcon, YouTubeIcon, InstagramIcon, 
    TikTokIcon, SnapchatIcon, PinterestIcon, FacebookIcon, 
    XIcon, LinkedInIcon, GoogleIcon
} from '../components/icons';
import { User } from '../types';
import { CustomSelect } from '../components/CustomSelect';
import { auth, isFirebaseConfigured } from '../firebaseInit';
import { GoogleAuthProvider, signInWithPopup, AuthError } from 'firebase/auth';


interface OnboardingScreenProps {
  onFinish: (data: User) => void;
}

const ProgressIndicator: React.FC<{ currentStep: number; totalSteps: number }> = ({ currentStep, totalSteps }) => (
    <div className="fixed top-0 left-0 right-0 p-4 z-10">
        <div className="flex items-center justify-center gap-2">
            {Array.from({ length: totalSteps }).map((_, i) => (
                <div 
                    key={i} 
                    className={`h-1.5 rounded-full transition-all duration-500 ${i < currentStep ? 'bg-brand-orange' : 'bg-dark-border'} ${i === currentStep - 1 ? 'w-8' : 'w-4'}`}
                />
            ))}
        </div>
    </div>
);

const StepContainer: React.FC<{ children: React.ReactNode; title?: string; subtitle?: string; }> = ({ children, title, subtitle }) => (
    <div className="w-full h-full flex-shrink-0 flex flex-col items-center justify-center text-center p-4">
        <div className="w-full max-w-lg">
            {title && <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-2 text-light-text">{title}</h1>}
            {subtitle && <p className="text-medium-text mb-8">{subtitle}</p>}
            {children}
        </div>
    </div>
);

const SelectableCard: React.FC<{ label: string; onSelect: () => void; isSelected: boolean; }> = ({ label, onSelect, isSelected }) => (
    <button
        onClick={onSelect}
        className={`py-3 px-5 rounded-xl border-2 transition-all duration-200 flex items-center justify-center gap-2 font-semibold
            ${isSelected 
                ? 'bg-brand-orange/20 border-brand-orange text-brand-orange' 
                : 'bg-dark-card border-dark-border hover:border-medium-text'}`}
    >
        {label}
        {isSelected && <CheckIcon className="w-5 h-5"/>}
    </button>
);

const platformStyles: { [key: string]: string } = {
  YouTube: '#FF0000',
  Instagram: '#E4405F',
  TikTok: '#00F2EA',
  Snapchat: '#FFFC00',
  Pinterest: '#E60023',
  X: '#FFFFFF',
  Facebook: '#1877F2',
  LinkedIn: '#0A66C2',
};

const PlatformButton: React.FC<{ Icon: React.ElementType; platform: string; onConnect: () => void; isConnected: boolean; delay: number; }> = ({ Icon, platform, onConnect, isConnected, delay }) => {
    const brandColor = platformStyles[platform];
    const buttonStyle = {
      '--platform-color': brandColor,
      boxShadow: `0 0 15px -5px ${brandColor}`,
    } as React.CSSProperties;

    if (isConnected) {
        return (
            <div className="animate-fade-in-scale" style={{ animationDelay: `${delay}ms` }}>
                <button
                    disabled
                    className="w-full flex items-center justify-center gap-3 rounded-lg py-3 px-4 font-semibold text-white transition-all duration-300 opacity-60"
                    style={{ backgroundColor: brandColor }}
                >
                    <Icon className="w-6 h-6" />
                    Connected
                    <CheckIcon className="w-5 h-5 ml-auto" />
                </button>
            </div>
        );
    }
    
    return (
        <div className="animate-fade-in-scale" style={{ animationDelay: `${delay}ms` }}>
            <button
                onClick={onConnect}
                className="w-full flex items-center justify-center gap-3 rounded-lg py-3 px-4 font-semibold text-light-text bg-dark-card border-2 border-[var(--platform-color)] transition-all duration-300 transform hover:-translate-y-1"
                style={buttonStyle}
            >
                <Icon className="w-6 h-6" />
                Connect {platform}
            </button>
        </div>
    );
};


export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ onFinish }) => {
    const [step, setStep] = useState(1);
    const [authMethod, setAuthMethod] = useState<'social' | 'email' | null>(null);
    const [authError, setAuthError] = useState<string | null>(null);
    const [formData, setFormData] = useState<User>({
        fullName: '',
        email: '',
        age: '',
        gender: '',
        creatorStatus: '',
        language: 'English',
        platforms: [],
        connectedPlatforms: [],
        contentFormats: [],
        contentGenres: [],
    });

    const handleMultiSelect = (field: keyof User, value: string) => {
        setFormData(prev => {
            const list = prev[field] as string[];
            const newList = list.includes(value) ? list.filter(item => item !== value) : [...list, value];
            return { ...prev, [field]: newList };
        });
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };
    
    const handleSelectChange = (field: keyof User, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    }

    const nextStep = () => setStep(s => Math.min(s + 1, 5));
    const prevStep = () => setStep(s => Math.max(s - 1, 1));

    const handleGoogleSignIn = async () => {
        if (!isFirebaseConfigured || !auth) {
            setAuthError("Firebase is not configured. Please add your project credentials to firebaseInit.ts.");
            return;
        }

        const provider = new GoogleAuthProvider();
        setAuthError(null);
        try {
            const result = await signInWithPopup(auth, provider);
            const user = result.user;
            setFormData(prev => ({
                ...prev,
                fullName: user.displayName || '',
                email: user.email || ''
            }));
            nextStep();
        } catch (error) {
            const authError = error as AuthError;
            console.error("Google Sign-In Error:", authError);
             if (authError.code === 'auth/api-key-not-valid') {
                 setAuthError("The provided Firebase API Key is not valid. Please check your configuration in firebaseInit.ts.");
            } else {
                setAuthError(`Could not sign in with Google. Error: ${authError.code || 'Please try again.'}`);
            }
        }
    };
    
    const platforms = ['YouTube', 'Instagram', 'TikTok', 'Snapchat', 'Pinterest', 'Facebook', 'X', 'LinkedIn', 'Other'];
    const formats = ['Long Form Videos', 'Short Form Videos', 'Posts / Carousels', 'Livestreams', 'Reels / Shorts', 'Stories'];
    const genres = ['Gaming', 'Education', 'Tech', 'Finance', 'Lifestyle', 'Fitness', 'Beauty', 'Comedy', 'Vlogs', 'Travel', 'Cooking', 'Music', 'Reaction', 'Other'];
    const platformIcons: { [key: string]: React.ElementType } = { YouTube: YouTubeIcon, Instagram: InstagramIcon, TikTok: TikTokIcon, Snapchat: SnapchatIcon, Pinterest: PinterestIcon, X: XIcon, Facebook: FacebookIcon, LinkedIn: LinkedInIcon };
    const connectablePlatforms = Object.keys(platformIcons);

    return (
        <div className="min-h-screen bg-dark-bg text-white flex flex-col items-center justify-center p-4 text-center overflow-hidden">
            <ProgressIndicator currentStep={step} totalSteps={5} />
            
            <main className="flex-grow w-full flex items-center overflow-hidden">
                <div className="flex w-full transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${(step - 1) * 100}%)` }}>
                    
                    {/* Step 1: Welcome & Auth */}
                    <StepContainer>
                        <div className="mb-4 py-2 animate-subtle-glow">
                            <h1 className="text-7xl md:text-8xl font-pixel">
                                <span className="text-transparent bg-clip-text bg-gradient-fire">Snap</span>
                                <span className="text-brand-orange animate-blink">_</span>
                            </h1>
                        </div>
                        <h2 className="text-xl font-semibold mb-8">Your AI Creator Studio</h2>

                        <div className="w-full max-w-sm mx-auto space-y-3">
                           <button 
                                onClick={handleGoogleSignIn} 
                                className="w-full flex items-center justify-center gap-3 bg-white text-black font-semibold py-3 rounded-lg transition-transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                                disabled={!isFirebaseConfigured}
                            >
                                <GoogleIcon className="w-6 h-6"/>
                                Sign in with Google
                            </button>
                           <button onClick={nextStep} className="w-full flex items-center justify-center gap-3 bg-black border border-dark-border font-semibold py-3 rounded-lg transition-transform hover:scale-105"><XIcon className="w-5 h-5"/>Sign in with X</button>
                           
                           <div className="text-center my-4 text-medium-text text-sm">or</div>

                           {authMethod === 'email' ? (
                                <div className="space-y-3">
                                    <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email Address" className="w-full bg-dark-card border border-dark-border rounded-lg p-3 focus:ring-2 focus:ring-brand-orange focus:outline-none" />
                                    <input type="password" name="password" placeholder="Password" className="w-full bg-dark-card border border-dark-border rounded-lg p-3 focus:ring-2 focus:ring-brand-orange focus:outline-none" />
                                </div>
                           ) : (
                               <button onClick={() => setAuthMethod('email')} className="w-full bg-dark-card border border-dark-border font-semibold py-3 rounded-lg transition-colors hover:bg-dark-border">
                                    Continue with Email
                                </button>
                           )}
                           {authError && <p className="text-red-500 text-sm mt-2">{authError}</p>}
                           {!isFirebaseConfigured && (
                                <div className="text-yellow-500 text-xs text-left mt-2 p-2 bg-yellow-900/30 border border-yellow-700/50 rounded-md">
                                    <p><strong>Developer Note:</strong> Firebase is not configured.</p>
                                    <p>Authentication is disabled. Please add your project credentials to <code>firebaseInit.ts</code> to enable sign-in features.</p>
                                </div>
                           )}
                        </div>
                    </StepContainer>

                    {/* Step 2: Personal Info */}
                    <StepContainer title="Tell us about you">
                        <div className="w-full flex flex-col gap-4 items-center">
                            <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Full Name" className="w-full bg-dark-card border border-dark-border rounded-lg p-3 focus:ring-2 focus:ring-brand-orange focus:outline-none" />
                            <input type="number" name="age" value={formData.age} onChange={handleChange} placeholder="Age" className="w-full bg-dark-card border border-dark-border rounded-lg p-3 focus:ring-2 focus:ring-brand-orange focus:outline-none" />
                            <CustomSelect options={['Male', 'Female', 'Prefer not to say']} value={formData.gender} onChange={(val) => handleSelectChange('gender', val)} placeholder="Gender" />
                            <CustomSelect options={['Beginner', 'Intermediate', 'Pro']} value={formData.creatorStatus} onChange={(val) => handleSelectChange('creatorStatus', val)} placeholder="Creator Status" />
                        </div>
                    </StepContainer>
                    
                    {/* Step 3: Platforms */}
                    <StepContainer title="Where do you mainly create?">
                        <div className="flex flex-wrap justify-center gap-3">
                            {platforms.map(p => <SelectableCard key={p} label={p} isSelected={formData.platforms.includes(p)} onSelect={() => handleMultiSelect('platforms', p)} />)}
                        </div>
                    </StepContainer>

                    {/* Step 4: Content */}
                    <StepContainer title="What type of content do you make?">
                        <div className="space-y-6">
                            <div>
                                <h3 className="font-semibold text-light-text mb-3">Format</h3>
                                <div className="flex flex-wrap justify-center gap-3">
                                    {formats.map(f => <SelectableCard key={f} label={f} isSelected={formData.contentFormats.includes(f)} onSelect={() => handleMultiSelect('contentFormats', f)} />)}
                                </div>
                            </div>
                            <div>
                                <h3 className="font-semibold text-light-text mb-3">Content Genre</h3>
                                <div className="flex flex-wrap justify-center gap-3">
                                    {genres.map(g => <SelectableCard key={g} label={g} isSelected={formData.contentGenres.includes(g)} onSelect={() => handleMultiSelect('contentGenres', g)} />)}
                                </div>
                            </div>
                        </div>
                    </StepContainer>

                    {/* Step 5: Connect */}
                    <StepContainer title="Supercharge Your Growth" subtitle="Unlock analytics, scheduling, and automatic posting.">
                        <div className="grid grid-cols-2 gap-4 w-full max-w-md mx-auto">
                            {connectablePlatforms.map((platform, index) => (
                                <PlatformButton 
                                    key={platform} 
                                    Icon={platformIcons[platform]} 
                                    platform={platform} 
                                    onConnect={() => handleMultiSelect('connectedPlatforms', platform)}
                                    isConnected={formData.connectedPlatforms.includes(platform)}
                                    delay={100 + index * 50}
                                />
                            ))}
                        </div>
                    </StepContainer>

                </div>
            </main>
            
            <footer className="w-full px-6 max-w-lg z-10 pb-4">
                <div className="flex gap-4">
                    {step > 1 && (
                        <button onClick={prevStep} className="w-1/3 bg-dark-card border border-dark-border font-bold py-4 rounded-full text-lg transition-colors hover:bg-dark-border">
                            Back
                        </button>
                    )}
                    {step > 1 && step < 5 && (
                        <button onClick={nextStep} className="flex-grow bg-brand-orange text-black font-bold py-4 rounded-full text-lg transition-transform hover:scale-105">
                            Next
                        </button>
                    )}
                    {step === 1 && authMethod === 'email' && (
                         <button onClick={nextStep} className="flex-grow bg-brand-orange text-black font-bold py-4 rounded-full text-lg transition-transform hover:scale-105">
                            Next
                        </button>
                    )}
                    {step === 5 && (
                        <button onClick={() => onFinish(formData)} className="flex-grow bg-brand-orange text-black font-bold py-4 rounded-full text-lg transition-transform hover:scale-105">
                            Finish
                        </button>
                    )}
                </div>
                 {step === 5 && <button onClick={() => onFinish(formData)} className="text-medium-text mt-4 text-sm hover:text-light-text">Skip for Now</button>}
                 <p className="text-xs text-medium-text/70 px-6 text-center mt-6">
                    By continuing, you agree to our Terms of Service and Privacy Policy.
                </p>
            </footer>
        </div>
    );
};