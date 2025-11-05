import React, { useState } from 'react';

interface SignInScreenProps {
  onSignIn: (user: { name: string }) => void;
}

const Logo = () => (
    <div className="mb-8 py-4">
        <h1 className="text-5xl md:text-6xl font-pixel">
            <span className="text-transparent bg-clip-text bg-gradient-fire">Snap</span>
            <span className="text-brand-orange animate-blink">_</span>
        </h1>
    </div>
)

export const SignInScreen: React.FC<SignInScreenProps> = ({ onSignIn }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
        onSignIn({ name: name.trim() });
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg text-white flex flex-col items-center justify-center p-4 animate-fade-in">
      <main className="flex flex-col items-center w-full max-w-sm">
        <div className="animate-fade-in" style={{ animationDelay: '100ms', animationFillMode: 'backwards' }}>
          <Logo />
        </div>
        <h1 className="text-2xl md:text-3xl font-pixel leading-tight mb-2 text-center animate-fade-in" style={{ animationDelay: '200ms', animationFillMode: 'backwards' }}>
          Create Your Account
        </h1>
        <p className="text-medium-text mb-8 text-center animate-fade-in" style={{ animationDelay: '300ms', animationFillMode: 'backwards' }}>
          Join the future of content creation.
        </p>

        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4 animate-fade-in" style={{ animationDelay: '400ms', animationFillMode: 'backwards' }}>
            <input 
                type="text" 
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full bg-dark-card border border-dark-border rounded-lg p-4 focus:ring-2 focus:ring-brand-orange focus:outline-none transition-shadow"
            />
            <input 
                type="email" 
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-dark-card border border-dark-border rounded-lg p-4 focus:ring-2 focus:ring-brand-orange focus:outline-none transition-shadow"
            />
             <input 
                type="password" 
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-dark-card border border-dark-border rounded-lg p-4 focus:ring-2 focus:ring-brand-orange focus:outline-none transition-shadow"
            />
            <button type="submit" className="w-full bg-brand-orange text-black font-bold py-4 rounded-full text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-brand-orange/30 mt-2">
                Create Account
            </button>
        </form>

        <p className="text-medium-text mt-8 text-sm animate-fade-in" style={{ animationDelay: '500ms', animationFillMode: 'backwards' }}>
          Already have an account? <button className="font-semibold text-brand-orange hover:underline">Sign In</button>
        </p>
      </main>
      <footer className="absolute bottom-6 text-xs text-medium-text/70 px-6 text-center">
        By continuing, you agree to our Terms of Service and Privacy Policy.
      </footer>
    </div>
  );
};