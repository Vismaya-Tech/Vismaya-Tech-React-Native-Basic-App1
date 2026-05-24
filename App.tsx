import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  useColorScheme,
} from 'react-native';

function App() {
  const theme = useColorScheme(); // 'light' or 'dark'

  const isDark = theme === 'dark';

  const colors = {
    background: isDark ? '#121212' : '#f2f2f2',
    text: isDark ? '#ffffff' : '#222222',
    box: isDark ? '#1e88e5' : '#4a90e2',
    border: isDark ? '#0d47a1' : '#1d5fa7',
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>

      <Text style={[styles.heading, { color: colors.text }]}>
        My First React Native App
      </Text>


    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  heading: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 30,
  },

  box: {
    width: 250,
    padding: 20,
    marginVertical: 10,
    borderRadius: 15,
    borderWidth: 2,
    alignItems: 'center',
  },

  boxText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export default App;