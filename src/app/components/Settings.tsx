import React from 'react';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { Label } from '@/app/components/ui/label';
import { Switch } from '@/app/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { useApp } from '@/app/contexts/AppContext';
import { Moon, Sun, LogOut, Globe } from 'lucide-react';
import { toast } from 'sonner';

interface SettingsProps {
  onLogout?: () => void;
}

export const Settings: React.FC<SettingsProps> = ({ onLogout }) => {
  const { darkMode, toggleDarkMode, language, setLanguage, logout, user } = useApp();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    if (onLogout) {
      onLogout();
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-3xl mb-6">Settings</h1>

      <div className="space-y-4">
        {/* User Info */}
        <Card className="p-5">
          <h3 className="text-lg mb-4">Account Information</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Name:</span>
              <span>{user?.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Phone:</span>
              <span>{user?.phoneNumber}</span>
            </div>
          </div>
        </Card>

        {/* Dark Mode Toggle */}
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {darkMode ? (
                <Moon className="w-5 h-5 text-primary" />
              ) : (
                <Sun className="w-5 h-5 text-primary" />
              )}
              <div>
                <Label htmlFor="dark-mode" className="cursor-pointer">
                  Dark Mode
                </Label>
                <p className="text-sm text-muted-foreground mt-1">
                  {darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
                </p>
              </div>
            </div>
            <Switch
              id="dark-mode"
              checked={darkMode}
              onCheckedChange={toggleDarkMode}
            />
          </div>
        </Card>

        {/* Language Selection */}
        <Card className="p-5">
          <div className="flex items-start space-x-3">
            <Globe className="w-5 h-5 text-primary mt-1" />
            <div className="flex-1">
              <Label htmlFor="language" className="mb-3 block">
                Language
              </Label>
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger id="language">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="English">English</SelectItem>
                  <SelectItem value="Hindi">हिन्दी (Hindi)</SelectItem>
                  <SelectItem value="Marathi">मराठी (Marathi)</SelectItem>
                  <SelectItem value="Tamil">தமிழ் (Tamil)</SelectItem>
                  <SelectItem value="Telugu">తెలుగు (Telugu)</SelectItem>
                  <SelectItem value="Kannada">ಕನ್ನಡ (Kannada)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        {/* ESP32 Connection Info */}
        <Card className="p-5">
          <h3 className="text-lg mb-3">ESP32 Connection</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">IP Address:</span>
              <span className="font-mono">192.168.4.1</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Mode:</span>
              <span>SoftAP/Server</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Status:</span>
              <span className="text-primary">Demo Mode</span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-3">
            Connect to the ESP32 WiFi network to control the real machine.
          </p>
        </Card>

        {/* About */}
        <Card className="p-5">
          <h3 className="text-lg mb-2">About MechAgrinics</h3>
          <p className="text-sm text-muted-foreground mb-2">
            Version 1.0.0
          </p>
          <p className="text-sm text-muted-foreground">
            IoT-based agricultural control system for automated sapling planting.
          </p>
        </Card>

        {/* Logout Button */}
        <Button
          onClick={handleLogout}
          variant="outline"
          className="w-full h-12 border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
        >
          <LogOut className="w-5 h-5 mr-2" />
          Logout
        </Button>
      </div>
    </div>
  );
};