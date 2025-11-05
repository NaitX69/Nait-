import React, { useState } from 'react';
import { Screen, User } from './types';
import { HomeScreen } from './screens/HomeScreen';
import { IdeasScreen } from './screens/IdeasScreen';
import { AnalyticsScreen } from './screens/AnalyticsScreen';
import { ThumbnailScreen } from './screens/ThumbnailScreen';
import { VoiceScreen } from './screens/VoiceScreen';
import { VideoScreen } from './screens/VideoScreen';
import { ScriptScreen } from './screens/ScriptScreen';
import { OnboardingScreen } from './screens/OnboardingScreen';
import { BottomNav } from './components/BottomNav';
import { Sidebar } from './components/Sidebar';

// New screen imports
import { PlanScreen } from './screens/PlanScreen';
import { CreateScreen } from './screens/CreateScreen';
import { ConnectScreen } from './screens/ConnectScreen';
import { SEOScreen } from './screens/SEOScreen';
import { ProfileScreen } from './screens/ProfileScreen';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('snapUser');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.Home);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  const handleAuthAndOnboarding = (userData: User) => {
    const finalUserData = { ...userData, fullName: userData.fullName || 'Creator' };
    setUser(finalUserData);
    localStorage.setItem('snapUser', JSON.stringify(finalUserData));
    setCurrentScreen(Screen.Home);
  };

  const handleUpdateUser = (updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem('snapUser', JSON.stringify(updatedUser));
  }

  const handleNavigate = (screen: Screen) => {
    setCurrentScreen(screen);
    setIsSidebarOpen(false);
  };

  const renderScreen = () => {
    if (!user) {
      return <OnboardingScreen onFinish={handleAuthAndOnboarding} />;
    }

    switch (currentScreen) {
      case Screen.Home:
        return <HomeScreen userName={user.fullName} onNavigate={handleNavigate} onOpenSidebar={() => setIsSidebarOpen(true)} />;
      case Screen.Plan:
        return <PlanScreen onNavigate={handleNavigate} />;
      case Screen.Create:
        return <CreateScreen onNavigate={handleNavigate} />;
      case Screen.Connect:
        return <ConnectScreen onNavigate={handleNavigate} />;
      case Screen.Analytics:
        return <AnalyticsScreen onNavigate={handleNavigate} />;
      case Screen.Ideas:
        return <IdeasScreen onNavigate={handleNavigate} />;
      case Screen.Script:
        return <ScriptScreen onNavigate={handleNavigate} />;
      case Screen.Voice:
        return <VoiceScreen onNavigate={handleNavigate} />;
      case Screen.Video:
        return <VideoScreen onNavigate={handleNavigate} />;
      case Screen.Thumbnail:
        return <ThumbnailScreen onNavigate={handleNavigate} />;
      case Screen.SEO:
        return <SEOScreen onNavigate={handleNavigate} />;
      case Screen.Profile:
        return <ProfileScreen user={user} onNavigate={handleNavigate} onUpdateUser={handleUpdateUser} />;
      default:
        return <HomeScreen userName={user.fullName} onNavigate={handleNavigate} onOpenSidebar={() => setIsSidebarOpen(true)} />;
    }
  };
  
  const mainScreens = [Screen.Home, Screen.Plan, Screen.Create, Screen.Connect, Screen.Analytics];

  return (
    <div className="bg-dark-bg relative min-h-screen">
       {user && <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />}
      {renderScreen()}
      {user && <BottomNav activeScreen={mainScreens.includes(currentScreen) ? currentScreen : Screen.Home} onNavigate={handleNavigate} />}
    </div>
  );
};

export default App;