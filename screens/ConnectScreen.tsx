
import React from 'react';
import { Screen } from '../types';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { CollaborationsIcon, SponsorshipsIcon, UsersIcon } from '../components/icons';

const Section: React.FC<{icon: React.ElementType, title: string; children: React.ReactNode}> = ({ icon: Icon, title, children }) => (
    <section className="mb-8">
        <div className="flex items-center gap-3 mb-4">
            <Icon className="w-6 h-6 text-brand-orange" />
            <h2 className="text-xl font-bold text-light-text">{title}</h2>
        </div>
        {children}
    </section>
);

const CreatorCard: React.FC<{name: string, niche: string, followers: string, id: string}> = ({ name, niche, followers, id }) => (
    <div className="flex-shrink-0 w-40 bg-dark-card p-4 rounded-lg text-center transition-transform duration-200 hover:-translate-y-1">
        <img src={`https://i.pravatar.cc/150?u=${id}`} alt={name} className="w-16 h-16 rounded-full mx-auto mb-3 border-2 border-dark-border"/>
        <h4 className="font-semibold text-sm text-light-text truncate">{name}</h4>
        <p className="text-xs text-medium-text mb-3">{niche}</p>
        <button className="w-full bg-dark-border py-1.5 rounded-full text-xs font-semibold hover:bg-brand-orange hover:text-black transition-colors">Connect</button>
    </div>
);

const BrandCard: React.FC<{name: string, industry: string, logo: string}> = ({ name, industry, logo }) => (
    <div className="bg-dark-card p-4 rounded-lg flex items-center gap-4 transition-transform duration-200 hover:-translate-y-1">
        <div className="w-12 h-12 bg-dark-border rounded-md flex items-center justify-center">
            <img src={logo} alt={name} className="w-8 h-8" />
        </div>
        <div>
            <h4 className="font-semibold text-light-text">{name}</h4>
            <p className="text-sm text-medium-text">{industry}</p>
        </div>
        <button className="ml-auto bg-dark-border text-light-text px-3 py-1.5 rounded-full text-xs font-semibold hover:bg-brand-orange hover:text-black transition-colors">
            View
        </button>
    </div>
);

export const ConnectScreen: React.FC<{ onNavigate: (screen: Screen) => void }> = ({ onNavigate }) => {
  return (
    <ScreenWrapper title="Connect">
      <div className="max-w-4xl mx-auto">
        <Section icon={CollaborationsIcon} title="Creator Marketplace">
            <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4">
                <CreatorCard name="TechSavvy" niche="Gadget Reviews" followers="1.2M" id="tech" />
                <CreatorCard name="VoyageVibes" niche="Travel Vlogs" followers="850k" id="travel" />
                <CreatorCard name="CodeWizard" niche="Dev Tutorials" followers="2.3M" id="code" />
                <CreatorCard name="GamerGirl" niche="Gaming Streams" followers="980k" id="gaming" />
            </div>
        </Section>
        
        <Section icon={SponsorshipsIcon} title="Brand Sponsorships">
            <div className="space-y-3">
                <BrandCard name="FutureTech" industry="Electronics" logo="https://openui.fly.dev/openui/24x24.svg?text=FT" />
                <BrandCard name="Nomad Gear" industry="Travel Accessories" logo="https://openui.fly.dev/openui/24x24.svg?text=NG" />
            </div>
        </Section>

        <Section icon={UsersIcon} title="Team Hub">
            <div className="bg-dark-card p-4 rounded-lg transition-transform duration-200 hover:-translate-y-1">
                <h4 className="font-semibold text-light-text mb-2">Team Chat</h4>
                <p className="text-sm text-medium-text">Your team hub is where you can assign tasks and communicate. <a href="#" className="text-brand-orange underline">Invite a member</a> to get started.</p>
            </div>
        </Section>
      </div>
    </ScreenWrapper>
  );
};
