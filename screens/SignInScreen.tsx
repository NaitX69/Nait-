
import React from 'react';
import { Screen } from '../types';

interface SignInScreenProps {
  onNavigate: (screen: Screen) => void;
}

const Logo = () => (
    <div className="w-24 h-24 bg-brand-orange flex items-center justify-center rounded-3xl mb-8 shadow-lg shadow-brand-orange/20">
        <span className="text-black text-7xl font-bold -mt-2" style={{ fontFamily: 'sans-serif' }}>S</span>
    </div>
)

export const SignInScreen: React.FC<SignInScreenProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-dark-bg text-white flex flex-col items-center justify-center p-4 text-center">
      <main className="flex flex-col items-center w-full max-w-sm">
        <Logo />
        <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-3">
          Snap — Create Smarter, Not Harder
        </h1>
        <p className="text-medium-text mb-10">
          All-in-one AI studio for creators
        </p>

        <div className="w-full flex flex-col gap-4">
            <button onClick={() => onNavigate(Screen.Home)} className="w-full bg-brand-orange text-black font-bold py-4 rounded-full text-lg transition-transform hover:scale-105">
                Start Creating
            </button>
            <button className="w-full bg-dark-card border border-dark-border font-medium py-3 rounded-full text-base transition-colors hover:bg-dark-border">
                Sign in with Google
            </button>
            <button className="w-full bg-dark-card border border-dark-border font-medium py-3 rounded-full text-base transition-colors hover:bg-dark-border">
                Sign in with Apple
            </button>
        </div>

        <p className="text-medium-text mt-8 text-sm">
          Log in with Email
        </p>
      </main>
      <footer className="absolute bottom-6 text-xs text-medium-text/70 px-6">
        By continuing, you agree to our Terms of Service and Privacy Policy.
      </footer>
    </div>
  );
};
