import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

// ============ HOME SCREEN ============
function HomeScreen({ navigation }) {
  const [city, setCity] = useState('');
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  const fetchSunTimes = async () => {
    setLoading(true);
    setError(null);

    try {
      // Here you would convert city to latitude/longitude
      const response = await fetch(
        `https://api.sunrise-sunset.org/json?lat=0&lng=0&formatted=0`
      );
      const result = await response.json();
      if(result.status !== 'OK') throw new Error('API Request Failed');

      setData(result.results);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFetch = () => {
    // Placeholder for geocoding city to lat/lng
    fetchSunTimes();
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}> 
        <Text style={styles.headerTitle}>🌅 Sunrise & Sunset</Text>
        <Text style={styles.headerSubtitle}>Enter a city name</Text>
      </View>

      <TextInput
        style={styles.input}
        placeholder="City"
        value={city}
        onChangeText={setCity}
      />

      <TouchableOpacity style={styles.button} onPress={handleFetch}>
        <Text style={styles.buttonText}>Get Times</Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator size="large" color="#6c5ce7" />}
      {error && <Text style={styles.error}>{error}</Text>}

      {data && (
        <View style={styles.resultsContainer}>
          <Text style={styles.result}>Sunrise: {data.sunrise}</Text>
          <Text style={styles.result}>Sunset: {data.sunset}</Text>
          <Text style={styles.result}>Day Length: {data.day_length}</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

// ============ APP COMPONENT ============
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: true }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// ============ STYLES ============
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  header: {
    padding: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  headerSubtitle: {
    color: '#666',
    fontSize: 16,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    margin: 20,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  button: {
    backgroundColor: '#6c5ce7',
    borderRadius: 8,
    padding: 16,
    margin: 20,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultsContainer: {
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 8,
    margin: 20,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  result: {
    fontSize: 16,
    color: '#333',
    marginVertical: 5,
  },
  error: {
    color: 'red',
    textAlign: 'center',
    margin: 10,
  },
});
