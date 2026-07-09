import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import GeneratorScreen from './src/screens/GeneratorScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <GeneratorScreen />
    </SafeAreaProvider>
  );
}