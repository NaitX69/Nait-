
import React, { useState } from 'react';
import { Screen } from './types';
import { SignInScreen } from './screens/SignInScreen';
import { HomeScreen } from './screens/HomeScreen';
import { IdeasScreen } from './screens/IdeasScreen';
import { AnalyticsScreen } from './screens/AnalyticsScreen';
import { ThumbnailScreen } from './screens/ThumbnailScreen';
import { VoiceScreen } from './screens/VoiceScreen';
import { VideoScreen } from './screens/VideoScreen';
import { BottomNav } from './components/BottomNav';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.SignIn);

  const handleNavigate = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.SignIn:
        return <SignInScreen onNavigate={handleNavigate} />;
      case Screen.Home:
        return <HomeScreen onNavigate={handleNavigate} />;
      case Screen.Ideas:
        return <IdeasScreen onNavigate={handleNavigate} />;
      case Screen.Analytics:
        return <AnalyticsScreen onNavigate={handleNavigate} />;
      case Screen.Thumbnail:
        return <ThumbnailScreen onNavigate={handleNavigate} />;
      case Screen.Voice:
        return <VoiceScreen onNavigate={handleNavigate} />;
      case Screen.Video:
        return <VideoScreen onNavigate={handleNavigate} />;
      // Add other screen cases here when they are created
      default:
        return <HomeScreen onNavigate={handleNavigate} />;
    }
  };

  const showBottomNav = currentScreen !== Screen.SignIn;

  return (
    <div className="bg-dark-bg">
      {renderScreen()}
      {showBottomNav && <BottomNav activeScreen={currentScreen} onNavigate={handleNavigate} />}
    </div>
  );
};

export default App;
