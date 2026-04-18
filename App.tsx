import React, { useState } from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { Text } from 'react-native';
import type { Note } from './src/types/music';

import ScaleExplorerScreen from './src/components/ScaleExplorerScreen';
import CircleOfFifthsScreen from './src/components/CircleOfFifthsScreen';
import ChordLibraryScreen from './src/components/ChordLibraryScreen';
import FretboardScreen from './src/components/FretboardScreen';
import MoreScreen from './src/components/MoreScreen';

const Tab = createBottomTabNavigator();

const DarkTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#0f172a',
    card: '#1e293b',
    text: '#e2e8f0',
    border: '#475569',
    primary: '#f59e0b',
  },
};

export default function App() {
  const [selectedKey, setSelectedKey] = useState<Note>('C');
  const [selectedScaleId, setSelectedScaleId] = useState('major');
  const [selectedTuningId, setSelectedTuningId] = useState('standard');

  return (
    <>
      <StatusBar style="light" />
      <NavigationContainer theme={DarkTheme}>
        <Tab.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: '#1e293b' },
            headerTintColor: '#e2e8f0',
            tabBarStyle: { backgroundColor: '#1e293b', borderTopColor: '#475569' },
            tabBarActiveTintColor: '#f59e0b',
            tabBarInactiveTintColor: '#64748b',
          }}
        >
          <Tab.Screen
            name="Scales"
            options={{ tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>🎵</Text> }}
          >
            {() => (
              <ScaleExplorerScreen
                selectedKey={selectedKey}
                selectedScaleId={selectedScaleId}
                onKeySelect={setSelectedKey}
                onScaleChange={setSelectedScaleId}
              />
            )}
          </Tab.Screen>
          <Tab.Screen
            name="Circle"
            options={{ tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>⭕</Text>, title: 'Circle of 5ths' }}
          >
            {() => (
              <CircleOfFifthsScreen
                selectedKey={selectedKey}
                selectedScaleId={selectedScaleId}
                onKeySelect={setSelectedKey}
              />
            )}
          </Tab.Screen>
          <Tab.Screen
            name="Chords"
            options={{ tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>🎸</Text> }}
          >
            {() => (
              <ChordLibraryScreen
                selectedKey={selectedKey}
                selectedScaleId={selectedScaleId}
              />
            )}
          </Tab.Screen>
          <Tab.Screen
            name="Fretboard"
            options={{ tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>🎹</Text> }}
          >
            {() => (
              <FretboardScreen
                selectedKey={selectedKey}
                selectedScaleId={selectedScaleId}
                selectedTuningId={selectedTuningId}
                onTuningChange={setSelectedTuningId}
              />
            )}
          </Tab.Screen>
          <Tab.Screen
            name="More"
            options={{ tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>⚙️</Text> }}
          >
            {() => (
              <MoreScreen
                selectedKey={selectedKey}
                selectedScaleId={selectedScaleId}
                selectedTuningId={selectedTuningId}
                onKeySelect={setSelectedKey}
                onScaleChange={setSelectedScaleId}
                onTuningChange={setSelectedTuningId}
              />
            )}
          </Tab.Screen>
        </Tab.Navigator>
      </NavigationContainer>
    </>
  );
}
