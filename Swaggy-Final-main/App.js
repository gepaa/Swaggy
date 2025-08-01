import React, { useState } from 'react';
import { AppRegistry } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import HomeScreen from './components/HomeScreen';
import ProfileScreen from './components/ProfileScreen';
import DiscoveryScreen from './components/DiscoveryScreen';
import AuthScreen from './components/AuthScreen';

// Main App Navigation Component
const AppNavigation = () => {
  const [currentScreen, setCurrentScreen] = useState('Home');

  const navigateToProfile = () => {
    setCurrentScreen('Profile');
  };

  const navigateToHome = () => {
    setCurrentScreen('Home');
  };

  const navigateToDiscovery = () => {
    setCurrentScreen('Discovery');
  };

  return (
    <>
      {currentScreen === 'Home' ? (
        <HomeScreen 
          onNavigateToProfile={navigateToProfile}
          onNavigateToDiscovery={navigateToDiscovery}
        />
      ) : currentScreen === 'Discovery' ? (
        <DiscoveryScreen 
          onNavigateToHome={navigateToHome}
          onNavigateToProfile={navigateToProfile}
        />
      ) : (
        <ProfileScreen onBack={navigateToHome} />
      )}
    </>
  );
};

// Main App Component with Authentication
const AppContent = () => {
  const { user, loading } = useAuth();

  if (loading) {
    // You can create a loading screen component here
    return null;
  }

  if (!user) {
    return <AuthScreen />;
  }

  return <AppNavigation />;
};

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </SafeAreaProvider>
  );
}

// Register the main component
AppRegistry.registerComponent('main', () => App); 