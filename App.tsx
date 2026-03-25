import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

import HomeScreen from './src/screens/HomeScreen';
import LiveAnalysisScreen from './src/screens/LiveAnalysisScreen';
import UploadAnalysisScreen from './src/screens/UploadAnalysisScreen';
import ResultScreen from './src/screens/ResultScreen';
import HistoryScreen from './src/screens/HistoryScreen';
import BaselineScreen from './src/screens/BaselineScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: '#0f0f14' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: '600' },
          contentStyle: { backgroundColor: '#0f0f14' },
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'TruthLens' }} />
        <Stack.Screen name="Live" component={LiveAnalysisScreen} options={{ title: 'Live Analysis' }} />
        <Stack.Screen name="Upload" component={UploadAnalysisScreen} options={{ title: 'Upload Video' }} />
        <Stack.Screen name="Result" component={ResultScreen} options={{ title: 'Analysis Result' }} />
        <Stack.Screen name="History" component={HistoryScreen} options={{ title: 'Session History' }} />
        <Stack.Screen name="Baseline" component={BaselineScreen} options={{ title: 'Baseline Calibration' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
