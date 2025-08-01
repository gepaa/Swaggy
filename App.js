import React, { useState } from 'react';
import { AppRegistry } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import HomeScreen from './components/HomeScreen';
import ProfileScreen from './components/ProfileScreen';
import DiscoveryScreen from './components/DiscoveryScreen';

export default function App() {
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
    <SafeAreaProvider>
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
    </SafeAreaProvider>
  );
}

// Register the main component
AppRegistry.registerComponent('main', () => App); 