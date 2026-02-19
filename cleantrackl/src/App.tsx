import { useState } from 'react';
import { HomeScreen } from './screens/HomeScreen';
import { ReportScreen } from './screens/ReportScreen';
import { AIVerificationScreen } from './screens/AIVerificationScreen';
import { MapScreen } from './screens/MapScreen';
import { PredictionScreen } from './screens/PredictionScreen';
import { RewardsScreen } from './screens/RewardsScreen';
import { NavBar } from './components/NavBar';

type ScreenType = 'home' | 'report' | 'verify' | 'map' | 'prediction' | 'rewards';

export function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('home');
  const [lastReportId, setLastReportId] = useState<number | null>(null);

  const navigateTo = (screen: ScreenType) => {
    setCurrentScreen(screen);
  };

  const handleReportSubmitted = (reportId: number) => {
    setLastReportId(reportId);
    setCurrentScreen('verify');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <HomeScreen onNavigate={navigateTo} />;
      case 'report':
        return <ReportScreen onSubmit={handleReportSubmitted} onBack={() => navigateTo('home')} />;
      case 'verify':
        return <AIVerificationScreen reportId={lastReportId} onComplete={() => navigateTo('map')} onBack={() => navigateTo('home')} />;
      case 'map':
        return <MapScreen onBack={() => navigateTo('home')} />;
      case 'prediction':
        return <PredictionScreen onBack={() => navigateTo('home')} />;
      case 'rewards':
        return <RewardsScreen onBack={() => navigateTo('home')} />;
      default:
        return <HomeScreen onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50/30 to-teal-50/20">
      <NavBar currentScreen={currentScreen} onNavigate={navigateTo} />
      <main className="pt-16">
        {renderScreen()}
      </main>
    </div>
  );
}