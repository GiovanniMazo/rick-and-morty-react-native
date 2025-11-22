import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Button, StatusBar } from 'react-native';
import CharactersList from './components/CharactersList';

export default function App() {
  const [themeMode, setThemeMode] = useState('light'); // Example theme state
  const [refreshCounter, setRefreshCounter] = useState(0); // Example counter state

  useEffect(() => {
    console.log('Refresh counter changed:', refreshCounter);
  }, [refreshCounter]);

  return (
    <View style={[styles.container, themeMode === 'dark' ? styles.darkContainer : null]}>
      <Text style={styles.title}>Rick and Morty Characters</Text>
      <Button 
        title="Toggle Theme" 
        onPress={() => setThemeMode(themeMode === 'light' ? 'dark' : 'light')} 
      />
      <Button 
        title="Refresh Characters List" 
        onPress={() => setRefreshCounter(refreshCounter + 1)} 
      />
      <CharactersList refreshTrigger={refreshCounter} />
      <StatusBar barStyle={themeMode === 'dark' ? 'light-content' : 'dark-content'} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0d0d0d',
    paddingTop: 50,
    paddingHorizontal: 10,
  },
  darkContainer: {
    backgroundColor: '#1a1a1a',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#61dafb',
    marginBottom: 20,
    textAlign: 'center',
  },
});
