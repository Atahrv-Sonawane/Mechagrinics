import React, { useState } from 'react';
import { AppProvider, useApp } from '@/app/contexts/AppContext';
import { LoginScreen } from '@/app/components/LoginScreen';
import { Dashboard } from '@/app/components/Dashboard';
import { JobHistory } from '@/app/components/JobHistory';
import { Settings } from '@/app/components/Settings';
import { Button } from '@/app/components/ui/button';
import { Home, History, SettingsIcon } from 'lucide-react';
import { Toaster } from '@/app/components/ui/sonner';

type Screen = 'dashboard' | 'history' | 'settings';

const AppContent: React.FC = () => {
  const { user } = useApp();
  const [currentScreen, setCurrentScreen] = useState<Screen>('dashboard');
  const [showLogin, setShowLogin] = useState(true);

  const handleLoginSuccess = () => {
    setShowLogin(false);
  };

  const handleLogout = () => {
    setShowLogin(true);
    setCurrentScreen('dashboard');
  };

  // Show login screen if not authenticated
  if (!user || showLogin) {
    return <LoginScreen onLoginSuccess={handleLoginSuccess} />;
  }

  // Main app with navigation
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-primary text-primary-foreground p-4 shadow-md">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-2xl">MechAgrinics</h1>
          <p className="text-sm opacity-90">IoT Agricultural Control</p>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-auto">
        {currentScreen === 'dashboard' && <Dashboard />}
        {currentScreen === 'history' && <JobHistory />}
        {currentScreen === 'settings' && <Settings onLogout={handleLogout} />}
      </main>

      {/* Bottom Navigation */}
      <nav className="bg-card border-t border-border">
        <div className="max-w-2xl mx-auto flex justify-around p-2">
          <Button
            variant={currentScreen === 'dashboard' ? 'default' : 'ghost'}
            className={`flex-1 flex flex-col items-center py-3 ${
              currentScreen === 'dashboard' ? 'bg-primary text-primary-foreground' : ''
            }`}
            onClick={() => setCurrentScreen('dashboard')}
          >
            <Home className="w-5 h-5 mb-1" />
            <span className="text-xs">Dashboard</span>
          </Button>
          <Button
            variant={currentScreen === 'history' ? 'default' : 'ghost'}
            className={`flex-1 flex flex-col items-center py-3 ${
              currentScreen === 'history' ? 'bg-primary text-primary-foreground' : ''
            }`}
            onClick={() => setCurrentScreen('history')}
          >
            <History className="w-5 h-5 mb-1" />
            <span className="text-xs">History</span>
          </Button>
          <Button
            variant={currentScreen === 'settings' ? 'default' : 'ghost'}
            className={`flex-1 flex flex-col items-center py-3 ${
              currentScreen === 'settings' ? 'bg-primary text-primary-foreground' : ''
            }`}
            onClick={() => setCurrentScreen('settings')}
          >
            <SettingsIcon className="w-5 h-5 mb-1" />
            <span className="text-xs">Settings</span>
          </Button>
        </div>
      </nav>

      {/* Toast Notifications */}
      <Toaster position="top-center" />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;